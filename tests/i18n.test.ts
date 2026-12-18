import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

test("three i18n dicts with identical keys", () => {
  const m = PAGE.match(/\/\*I18N\*\/(.*)\/\*\/I18N\*\//s);
  assert.ok(m, "i18n block");
  const dicts = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(dicts).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(dicts.pt).sort(), Object.keys(dicts.en).sort());
  assert.deepEqual(Object.keys(dicts.es).sort(), Object.keys(dicts.en).sort());
  assert.ok(Object.keys(dicts.en).length >= 20);
});
test("selector, saved preference, english default", () => {
  for (const token of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
                       "localStorage", "ara1481-lang", 'lang="en"']) {
    assert.ok(PAGE.includes(token), token);
  }
});
test("readmes exist and link each other", () => {
  for (const fn of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${fn}`, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) {
      assert.ok(text.includes(other), `${fn} -> ${other}`);
    }
  }
});
