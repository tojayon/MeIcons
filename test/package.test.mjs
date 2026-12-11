import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CheckIcon, PauseIcon, PlayIcon, PlusCircleIcon } from "@tojayon/meicons";

test("React icons render inline and accept standard SVG props", () => {
  for (const Icon of [CheckIcon, PauseIcon, PlayIcon, PlusCircleIcon]) {
    const markup = renderToStaticMarkup(createElement(Icon, { width: 20, height: 20 }));
    assert.match(markup, /<svg\b/);
    assert.match(markup, /width="20"/);
    assert.match(markup, /height="20"/);
    assert.match(markup, /viewBox="0 0 24 24"/);
    assert.match(markup, /aria-hidden="true"/);
    assert.match(markup, /currentColor/);
  }
});

test("raw SVGs resolve through the package exports", () => {
  const url = import.meta.resolve("@tojayon/meicons/icons/play.svg");
  assert.match(readFileSync(new URL(url), "utf8"), /<svg\b/);
});
