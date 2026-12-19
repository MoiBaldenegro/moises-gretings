import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const readmePath = resolve(root, "README.md");
const readme = existsSync(readmePath) ? readFileSync(readmePath, "utf8") : "";

test("existe README.md en la raíz y es breve", () => {
  assert.ok(existsSync(readmePath), "falta README.md");
  assert.ok(readme.trim().length > 0, "README.md está vacío");
  assert.ok(readme.split(/\r?\n/).length <= 60, "README.md debería ser breve (<= 60 líneas)");
});

test("explica qué es la página", () => {
  assert.match(readme, /qu[ée] es/i);
  assert.match(readme, /saludo/i);
  assert.match(readme, /Moises/);
  assert.match(readme, /GitHub Pages/i);
});

test("incluye la URL pública", () => {
  assert.ok(
    readme.includes("https://moibaldenegro.github.io/moises-gretings/"),
    "falta la URL pública https://moibaldenegro.github.io/moises-gretings/",
  );
});

test("indica cómo verla en local", () => {
  assert.match(readme, /local/i);
  assert.match(readme, /index\.html/);
  assert.match(readme, /python -m http\.server/);
});

test("indica cómo se publica", () => {
  assert.match(readme, /push a `?main`?/i);
  assert.match(readme, /Settings\s*→\s*Pages\s*→\s*.*Source:\s*GitHub Actions/im);
});

test("indica cómo correr los tests", () => {
  assert.match(readme, /##\s*Tests/i);
  assert.match(readme, /\.\/init\.sh/);
  assert.match(readme, /node --test tests\//);
  assert.match(readme, /Node 20\+?/i);
  assert.match(readme, /no hace falta `?npm install`?/i);
});
