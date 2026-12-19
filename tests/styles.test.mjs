import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cssPath = resolve(root, "styles.css");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = existsSync(cssPath) ? readFileSync(cssPath, "utf8") : "";

const declarations = (property) => [
  ...css.matchAll(new RegExp(`(^|[;{\\s])${property}\\s*:\\s*([^;}]+)`, "gi")),
].map((match) => match[2].trim());

test("styles.css existe en la raíz y index.html lo enlaza en relativo", () => {
  assert.ok(existsSync(cssPath), "falta styles.css en la raíz");
  assert.ok(css.trim().length > 0, "styles.css está vacío");
  assert.match(html, /<link\b[^>]*rel\s*=\s*["']stylesheet["'][^>]*href\s*=\s*["']\.\/styles\.css["']/i);
});

test("no usa recursos externos", () => {
  assert.ok(!/@import/i.test(css), "no debe usar @import");
  assert.ok(!/@font-face/i.test(css), "no debe declarar @font-face");
  assert.ok(!/url\(\s*["']?(?:https?:)?\/\//i.test(css), "no debe cargar URLs externas");
  assert.ok(!/fonts\.(googleapis|gstatic)/i.test(css), "no debe usar fuentes de Google");
});

test("aplica box-sizing border-box a todos los elementos", () => {
  assert.match(css, /\*[^{}]*\{[^}]*box-sizing\s*:\s*border-box/i);
  assert.ok(declarations("box-sizing").length > 0, "falta box-sizing");
});

test("tiene un contenedor centrado con max-width", () => {
  assert.ok(declarations("max-width").length > 0, "falta max-width");
  const centering = [
    ...declarations("margin"),
    ...declarations("margin-inline"),
    ...declarations("margin-left"),
    ...declarations("margin-right"),
  ].join(" ");
  assert.match(centering, /auto/i, "falta centrado horizontal (margin auto)");
});

test("el texto base es legible (>= 16px)", () => {
  assert.match(css, /html\s*\{[^}]*font-size\s*:\s*16px/i);
  for (const value of declarations("font-size")) {
    for (const [, size] of value.matchAll(/(\d*\.?\d+)px/g)) {
      assert.ok(Number(size) >= 16, `font-size: ${value} es menor que 16px`);
    }
  }
  const bodyRule = /(^|[},])\s*body\s*\{([^}]*)\}/i.exec(css)?.[2] ?? "";
  assert.match(bodyRule, /font-size\s*:\s*(?:clamp\(\s*1rem|1rem|16px|100%)/i);
});

test("es responsive sin scroll horizontal ni texto cortado", () => {
  assert.match(css, /clamp\(/i, "debe adaptar tamaños con clamp()");
  assert.ok(!/overflow-x\s*:\s*hidden/i.test(css), "no debe ocultar el desbordamiento horizontal");
  for (const value of declarations("width")) {
    for (const [, size] of value.matchAll(/(\d*\.?\d+)px/g)) {
      assert.ok(Number(size) <= 375, `width: ${value} no cabe en 375px`);
    }
  }
  assert.match(css, /overflow-wrap\s*:\s*(break-word|anywhere)/i);
});
