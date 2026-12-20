#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { report, capture, finish } from './lib/validation.mjs';
import { generate, GENERATED_RE } from './lib/tokens.mjs';

const args = process.argv.slice(2);
if (!args.length || args.includes('--help')) {
  console.log(`Usage: node <visual-system>/scripts/build-tokens.mjs DESIGN_SYSTEM_DIR
Writes tokens.css, tokens.tailwind.css, tokens.shadcn.css and every tokens.resolved*.json from
tokens.json and modes/ with the vendored generator, and deletes generated files the current tokens
no longer produce. Touches no other file. Requires uv. No network.`);
  process.exit(args.length ? 0 : 2);
}
const dir = path.resolve(args[0]);
const result = report('design-system tokens: generate consumables');
capture(result, 'generator', () => {
  const { scratch, stderr } = generate(dir);
  try {
    for (const line of stderr.split('\n')) if (line.startsWith('WARN')) result.warnings.push(line);
    const produced = fs.readdirSync(scratch).filter(name => GENERATED_RE.test(name));
    for (const name of produced) fs.copyFileSync(path.join(scratch, name), path.join(dir, name));
    const removed = fs.readdirSync(dir).filter(name => GENERATED_RE.test(name) && !produced.includes(name));
    for (const name of removed) fs.unlinkSync(path.join(dir, name));
    result.written = produced;
    result.removed = removed;
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
});
finish(result);
