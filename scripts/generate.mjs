import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { transform } from "@svgr/core";
import jsx from "@svgr/plugin-jsx";
import { iconName, renderIconGrid } from "./icon-grid.mjs";

const icons = new URL("../icons/", import.meta.url);
const generated = new URL("../.generated/", import.meta.url);
const dist = new URL("../dist/", import.meta.url);
const docs = new URL("../docs/", import.meta.url);
const files = (await readdir(icons, { withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith(".svg"))
  .map(entry => entry.name)
  .sort();

if (!files.length) throw new Error("Add an SVG file to icons/.");

const components = new Map();
const previews = [];
for (const file of files) {
  const name = iconName(file);
  const componentName = name.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join("") + "Icon";
  if (components.has(componentName)) throw new Error(`Duplicate component name: ${componentName}`);
  const svg = await readFile(new URL(file, icons), "utf8");
  previews.push({ name, svg });
  const component = await transform(svg, {
    plugins: [jsx],
    icon: true,
    typescript: true,
    jsxRuntime: "automatic",
    svgProps: { "aria-hidden": "true" },
  }, { componentName });
  components.set(componentName, component);
}

await rm(generated, { recursive: true, force: true });
await rm(dist, { recursive: true, force: true });
await mkdir(generated, { recursive: true });
for (const [name, component] of components) {
  await writeFile(new URL(`${name}.tsx`, generated), component + "\n");
}
const exports = [...components.keys()].map(name => `export { default as ${name} } from "./${name}.js";`);
await writeFile(new URL("index.ts", generated), exports.join("\n") + "\n");

await mkdir(docs, { recursive: true });
await writeFile(new URL("icon-grid.svg", docs), renderIconGrid(previews));
