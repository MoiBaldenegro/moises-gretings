import { readdirSync } from 'node:fs';

// La fábrica puede bloquear los procesos secundarios del runner de Node.
const files = readdirSync(new URL('./', import.meta.url))
  .filter(name => name.endsWith('.test.mjs'))
  .sort();

if (!files.length) throw new Error('No se encontraron pruebas en tests/');
for (const file of files) await import(`./${file}`);
