#!/usr/bin/env node
/**
 * Metro UI — shadcn-style copy-paste component CLI
 * Usage:
 *   node scripts/add.mjs list
 *   node scripts/add.mjs button card tile [targetDir]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const registryPath = path.join(rootDir, 'registry', 'index.json');
const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));

const args = process.argv.slice(2);
if (args.length === 0 || args[0] === 'list') {
  console.log('\nMetro UI Registry Components:\n');
  for (const c of registry.components) {
    console.log(`  ${c.name.padEnd(16)} ${c.type.padEnd(7)} ${c.title}`);
  }
  console.log('\nUsage: node scripts/add.mjs <component-name> [--out ./components/ui]\n');
  process.exit(0);
}

const outIdx = args.indexOf('--out');
const outDir = outIdx !== -1 && args[outIdx + 1] ? path.resolve(args[outIdx + 1]) : path.resolve('./components/metro');
const names = args.filter((a, i) => a !== '--out' && i !== outIdx + 1);

fs.mkdirSync(outDir, { recursive: true });

for (const name of names) {
  const entry = registry.components.find((c) => c.name === name);
  if (!entry) {
    console.error(`Unknown component "${name}". Run "node scripts/add.mjs list" to see available components.`);
    continue;
  }
  for (const rel of entry.files) {
    const src = path.join(rootDir, rel);
    const dest = path.join(outDir, path.basename(rel));
    fs.copyFileSync(src, dest);
    console.log(`✓ Added ${entry.name} -> ${path.relative(process.cwd(), dest)}`);
  }
}
