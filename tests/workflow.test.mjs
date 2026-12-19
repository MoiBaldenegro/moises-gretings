import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const workflowPath = resolve(root, ".github", "workflows", "pages.yml");
const yml = existsSync(workflowPath) ? readFileSync(workflowPath, "utf8") : "";

const lines = yml.split(/\r?\n/);

const block = (key) => {
  const start = lines.findIndex((line) => new RegExp(`^${key}:\\s*$`).test(line));
  if (start === -1) return "";
  const collected = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^\S/.test(lines[i]) && lines[i].trim() !== "") break;
    collected.push(lines[i]);
  }
  return collected.join("\n");
};

const steps = () => {
  const jobs = block("jobs");
  const jobLines = jobs.split("\n");
  const stepsIndex = jobLines.findIndex((line) => /^\s+steps:\s*$/.test(line));
  assert.notEqual(stepsIndex, -1, "falta la lista de steps del job");
  const stepsIndent = jobLines[stepsIndex].match(/^(\s*)/)[1].length;
  const itemIndent = stepsIndent + 2;
  const result = [];
  let current = null;
  for (const line of jobLines.slice(stepsIndex + 1)) {
    if (line.trim() === "") continue;
    const indent = line.match(/^(\s*)/)[1].length;
    if (indent <= stepsIndent) break;
    const item = /^(\s*)-\s+(.*)$/.exec(line);
    if (item && item[1].length === itemIndent) {
      if (current) result.push(current);
      current = { head: item[2], body: [] };
    } else if (current) {
      current.body.push(line);
    }
  }
  if (current) result.push(current);
  return result;
};

test("existe .github/workflows/pages.yml con YAML sin tabulaciones ni claves duplicadas en raíz", () => {
  assert.ok(existsSync(workflowPath), "falta .github/workflows/pages.yml");
  assert.ok(yml.trim().length > 0, "pages.yml está vacío");
  assert.ok(!/\t/.test(yml), "YAML no debe usar tabulaciones");
  assert.match(yml, /^name:\s*\S+/m, "falta la clave name");
  const rootKeys = lines.filter((line) => /^[A-Za-z0-9_-]+:/.test(line)).map((line) => line.split(":")[0]);
  assert.equal(new Set(rootKeys).size, rootKeys.length, "hay claves duplicadas en la raíz");
});

test("se dispara en push a main y admite workflow_dispatch", () => {
  const on = block("on");
  assert.match(on, /^\s+push:\s*$/m, "falta el trigger push");
  const push = on.split(/\n(?=\s{2}\S)/).find((part) => /^\s+push:/.test(part)) ?? "";
  assert.match(push, /^\s+branches:\s*$/m, "push debe filtrar por ramas");
  assert.match(push, /^\s+-\s+["']?main["']?\s*$/m, "push debe apuntar a la rama main");
  assert.match(yml, /^  workflow_dispatch:\s*$/m, "falta workflow_dispatch");
});

test("declara los permisos contents: read, pages: write e id-token: write", () => {
  const permissions = block("permissions");
  assert.match(permissions, /^\s+contents:\s*read\s*$/m, "falta contents: read");
  assert.match(permissions, /^\s+pages:\s*write\s*$/m, "falta pages: write");
  assert.match(permissions, /^\s+id-token:\s*write\s*$/m, "falta id-token: write");
});

test("declara concurrency group pages con cancel-in-progress: false", () => {
  const concurrency = block("concurrency");
  assert.match(concurrency, /^\s+group:\s*["']?pages["']?\s*$/m, "falta group: pages");
  assert.match(concurrency, /^\s+cancel-in-progress:\s*false\s*$/m, "falta cancel-in-progress: false");
});

test("el job deploy corre en ubuntu-latest con environment github-pages y url del step", () => {
  const jobs = block("jobs");
  assert.match(jobs, /^  deploy:\s*$/m, "falta el job deploy");
  const deploy = jobs.slice(jobs.indexOf("  deploy:"));
  assert.match(deploy, /^\s+runs-on:\s*ubuntu-latest\s*$/m, "deploy debe correr en ubuntu-latest");
  assert.match(deploy, /^\s+environment:\s*$/m, "falta environment");
  assert.match(deploy, /^\s+name:\s*["']?github-pages["']?\s*$/m, "environment debe llamarse github-pages");
  assert.match(
    deploy,
    /url:\s*\$\{\{\s*steps\.deployment\.outputs\.page_url\s*\}\}/,
    "environment.url debe usar steps.deployment.outputs.page_url",
  );
});

test("usa las acciones oficiales de Pages con path '.' y en el orden correcto", () => {
  const list = steps().map((step) => ({
    ...step,
    text: [step.head, ...step.body].join("\n"),
  }));
  const uses = list
    .map((step) => (step.text.match(/^\s+uses:\s*(\S+)\s*$/m) ?? [])[1])
    .filter(Boolean);
  assert.deepEqual(uses, [
    "actions/checkout@v4",
    "actions/configure-pages@v5",
    "actions/upload-pages-artifact@v3",
    "actions/deploy-pages@v4",
  ]);

  const upload = list.find((step) => step.text.includes("actions/upload-pages-artifact@v3"));
  assert.match(upload.text, /^\s+path:\s*["']?\.\s*["']?\s*$/m, "upload-pages-artifact debe usar path: '.'");

  const deploy = list.find((step) => step.text.includes("actions/deploy-pages@v4"));
  assert.match(deploy.text, /^\s+id:\s*deployment\s*$/m, "el step deploy debe tener id: deployment");
});

const testsWorkflowPath = resolve(root, ".github", "workflows", "tests.yml");
const testsYml = existsSync(testsWorkflowPath) ? readFileSync(testsWorkflowPath, "utf8") : "";
const testsLines = testsYml.split(/\r?\n/);

const testsBlock = (key) => {
  const start = testsLines.findIndex((line) => new RegExp(`^${key}:\\s*$`).test(line));
  if (start === -1) return "";
  const collected = [];
  for (let i = start + 1; i < testsLines.length; i += 1) {
    if (/^\S/.test(testsLines[i]) && testsLines[i].trim() !== "") break;
    collected.push(testsLines[i]);
  }
  return collected.join("\n");
};

test("existe .github/workflows/tests.yml con YAML básico válido", () => {
  assert.ok(existsSync(testsWorkflowPath), "falta .github/workflows/tests.yml");
  assert.ok(testsYml.trim().length > 0, "tests.yml está vacío");
  assert.ok(!/\t/.test(testsYml), "YAML no debe usar tabulaciones");
  assert.match(testsYml, /^name:\s*\S+/m, "falta la clave name");
  const rootKeys = testsLines
    .filter((line) => /^[A-Za-z0-9_-]+:/.test(line))
    .map((line) => line.split(":")[0]);
  assert.equal(new Set(rootKeys).size, rootKeys.length, "hay claves duplicadas en la raíz");
});

test("tests.yml se dispara en push y en pull_request", () => {
  const on = testsBlock("on");
  assert.match(on, /^\s+push:\s*$/m, "falta el trigger push");
  assert.match(on, /^\s+pull_request:\s*$/m, "falta el trigger pull_request");
});

test("tests.yml declara permissions: contents: read", () => {
  const permissions = testsBlock("permissions");
  assert.match(permissions, /^\s+contents:\s*read\s*$/m, "falta contents: read");
});

test("tests.yml usa actions/setup-node con Node 20+ y corre node --test tests/ sin npm install", () => {
  const jobs = testsBlock("jobs");
  assert.match(jobs, /^\s+runs-on:\s*ubuntu-latest\s*$/m, "el job debe correr en ubuntu-latest");
  assert.match(jobs, /^\s+uses:\s*actions\/setup-node@v\d+\s*$/m, "falta actions/setup-node");
  const version = jobs.match(/^\s+node-version:\s*["']?([^"'\s#]+)["']?/m);
  assert.ok(version, "falta node-version en el setup de Node");
  const major = Number(String(version[1]).replace(/^v/, "").split(".")[0]);
  assert.ok(Number.isFinite(major) && major >= 20, `node-version debe ser 20+, fue ${version[1]}`);
  assert.match(jobs, /^\s+run:\s*["']?node --test tests\/["']?\s*$/m, "debe ejecutar node --test tests/");
  assert.doesNotMatch(testsYml, /\bnpm\s+(install|ci)\b/, "no debe ejecutar npm install");
});
