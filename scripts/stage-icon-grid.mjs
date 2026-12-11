import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { iconName, renderIconGrid } from "./icon-grid.mjs";

const gridPath = "docs/icon-grid.svg";

function git(args, input) {
  return execFileSync("git", args, { input, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

const entries = git(["ls-files", "--stage", "-z", "--", "icons/", gridPath]).split("\0").filter(Boolean);
const iconEntries = [];
let stagedGrid = null;
for (const entry of entries) {
  const separator = entry.indexOf("\t");
  const [mode, hash, stage] = entry.slice(0, separator).split(" ");
  const path = entry.slice(separator + 1);
  if (stage !== "0") throw new Error(`Resolve the conflict in ${path} before generating the icon grid.`);
  if (path === gridPath) {
    stagedGrid = git(["cat-file", "blob", hash]);
  } else if (mode.startsWith("100") && /^icons\/[^/]+\.svg$/.test(path)) {
    iconEntries.push({ name: iconName(path.slice("icons/".length)), hash });
  }
}

// Use Git's active index, including the temporary index used for path-limited commits.
const icons = iconEntries.map(({ name, hash }) => ({ name, svg: git(["cat-file", "blob", hash]) }));
const grid = renderIconGrid(icons);
if (grid !== stagedGrid) {
  let workingGrid = null;
  try {
    workingGrid = await readFile(gridPath, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  // Keep a separate unstaged preview intact if it differs from the staged version.
  if (workingGrid === stagedGrid || workingGrid === null) {
    await mkdir("docs", { recursive: true });
    await writeFile(gridPath, grid);
  }
  const hash = git(["hash-object", "-w", "--stdin"], grid).trim();
  git(["update-index", "--add", "--cacheinfo", `100644,${hash},${gridPath}`]);
}
