import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "index.html"), "utf8");

const attrValues = (name) => [
  ...html.matchAll(new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, "gi")),
].map((match) => match[1]);

test("index.html existe en la raíz y declara HTML5 en español", () => {
  assert.match(html, /^\s*<!DOCTYPE html>/i);
  assert.match(html, /<html[^>]*\blang\s*=\s*["']es["']/i);
});

test("declara charset UTF-8 y viewport", () => {
  assert.match(html, /<meta[^>]*charset\s*=\s*["']?utf-8["']?/i);
  assert.match(
    html,
    /<meta[^>]*name\s*=\s*["']viewport["'][^>]*content\s*=\s*["']width=device-width,\s*initial-scale=1["']/i,
  );
});

test("tiene title y un saludo legible con Moises", () => {
  assert.match(html, /<title>\s*[^<]*Moises[^<]*<\/title>/i);
  assert.match(html, /<h1[^>]*>[^<]*Moises[^<]*<\/h1>/i);
  assert.match(html, /<main[\s>]/i);
});

test("enlaza styles.css con ruta relativa", () => {
  const stylesheet = [
    ...html.matchAll(/<link\b[^>]*>/gi),
  ].map((match) => match[0]).find((tag) => /rel\s*=\s*["']stylesheet["']/i.test(tag));

  assert.ok(stylesheet, "falta el <link rel=\"stylesheet\">");
  const href = /href\s*=\s*["']([^"']*)["']/i.exec(stylesheet)?.[1];
  assert.ok(href, "el <link rel=\"stylesheet\"> no tiene href");
  assert.equal(href, "./styles.css");
  assert.ok(!href.startsWith("/"), "href no debe empezar por '/'");
});

test("no hay rutas absolutas ni recursos externos", () => {
  for (const name of ["href", "src"]) {
    for (const value of attrValues(name)) {
      assert.ok(!value.startsWith("/"), `${name}="${value}" empieza por '/'`);
      assert.ok(
        !/^(https?:)?\/\//i.test(value),
        `${name}="${value}" apunta a un recurso externo`,
      );
    }
  }
  assert.ok(!/<script\b[^>]*\bsrc\s*=/i.test(html), "no debe cargar scripts remotos");
  assert.ok(!/@import|url\(\s*["']?https?:/i.test(html), "no debe importar recursos externos");
});
