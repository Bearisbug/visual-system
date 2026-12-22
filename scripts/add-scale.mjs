#!/usr/bin/env node
// 给品牌目录加一组亮暗配对的色阶（默认主题的「换品牌色」）。只写 tokens.json、modes/dark.json 与 theme.css，写完要重建。
import fs from 'node:fs';
import path from 'node:path';
import { STEPS, scale } from './scale.mjs';
import { parseColor, over, ratio } from './lib/color.mjs';

const USAGE = `Usage: node <visual-system>/scripts/add-scale.mjs BRAND_DIR NAME LIGHT_SOLID [DARK_SOLID] [--primary]
Adds or updates semantic.color.scale.NAME (steps 50-950, light and dark). --primary also points action.primary at the first of
steps 600, 700, 800 that keeps 4.5:1 as a pressed button and as text on every surface.
Values equal to an existing primitive reuse it. Run build-tokens.mjs afterwards. Exit code 0 written, 1 input error, 2 usage.`;
const flags = process.argv.slice(2).filter(arg => arg.startsWith('--'));
const [dir, name, light, dark = light] = process.argv.slice(2).filter(arg => !arg.startsWith('--'));
if (!light || flags.some(flag => flag !== '--primary')) { console.log(USAGE); process.exit(flags.includes('--help') ? 0 : 2); }
const fail = message => { console.error(message); process.exit(1); };
if (!/^[a-z][a-z\d]*$/.test(name)) fail(`NAME must be lowercase letters and digits: ${name}`);
for (const hex of [light, dark]) if (!/^#[\da-f]{6}$/i.test(hex)) fail(`Expected #RRGGBB: ${hex}`);

const files = { tokens: path.join(dir, 'tokens.json'), dark: path.join(dir, 'modes/dark.json') };
for (const file of Object.values(files)) if (!fs.existsSync(file)) fail(`Missing ${file}`);
const tokens = JSON.parse(fs.readFileSync(files.tokens, 'utf8'));
const mode = JSON.parse(fs.readFileSync(files.dark, 'utf8'));
const color = tokens.primitive.color;
if (!color.light || !color.dark || !tokens.semantic.color.scale) fail('tokens.json needs primitive.color.light / dark and semantic.color.scale (the default theme layout)');

for (const side of ['light', 'dark']) delete color[side][name];
const seen = new Map();
(function collect(node, at) {
  if (typeof node.$value === 'string' && !seen.has(node.$value.toUpperCase())) seen.set(node.$value.toUpperCase(), at);
  for (const [key, child] of Object.entries(node)) if (!key.startsWith('$') && child && typeof child === 'object') collect(child, `${at}.${key}`);
})(color, 'primitive.color');

function bind(side, solid) {
  const values = scale(side, solid), group = {}, own = {};
  for (const step of STEPS) {
    const value = values[step].toUpperCase();
    if (!seen.has(value)) { own[step] = { $value: value }; seen.set(value, `primitive.color.${side}.${name}.${step}`); }
    group[step] = { $value: `{${seen.get(value)}}` };
  }
  if (Object.keys(own).length) color[side][name] = own;
  return group;
}
const groups = { light: bind('light', light), dark: bind('dark', dark) };
tokens.semantic.color.scale[name] = groups.light;
((mode.semantic.color.scale ??= {}))[name] = groups.dark;
// Buttons and links get a currentColor layer when pressed, so 4.5:1 has to survive that layer, not just the resting color.
const read = ref => { let value = ref; while (/^\{/.test(value)) value = value.slice(1, -1).split('.').reduce((node, key) => node?.[key], tokens)?.$value; return value; };
function primaryStep(side) {
  const role = at => read(((side === 'dark' && at.reduce((node, key) => node?.[key], mode.semantic.color)) || at.reduce((node, key) => node?.[key], tokens.semantic.color)).$value);
  const text = parseColor(role(['text', 'onAction'])), pressed = Number(read(tokens.semantic.state.pressed.opacity.$value));
  const [sunken, ...rest] = ['sunken', 'background', 'raised', 'overlay'].map(key => parseColor(role(['surface', key])));
  const step = [600, 700, 800].find(key => {
    const fill = parseColor(read(groups[side][key].$value));
    return ratio(text, over({ ...text, a: pressed }, fill)) >= 4.5 && ratio(fill, sunken) >= 4.5 && rest.every(base => ratio(fill, over({ ...fill, a: pressed }, base)) >= 4.5);
  });
  return step ?? fail(`No ${side} step from 600 to 800 keeps 4.5:1; pass a different solid color`);
}
const primary = flags.includes('--primary') && { light: primaryStep('light'), dark: primaryStep('dark') };
if (primary) {
  tokens.semantic.color.action.primary.$value = groups.light[primary.light].$value;
  mode.semantic.color.action.primary.$value = groups.dark[primary.dark].$value;
}
for (const [key, data] of [['tokens', tokens], ['dark', mode]]) fs.writeFileSync(files[key], `${JSON.stringify(data, null, 2)}\n`);

const theme = path.join(dir, 'theme.css');
if (fs.existsSync(theme)) {
  const source = fs.readFileSync(theme, 'utf8');
  if (!source.includes(`--color-${name}-50:`)) {
    const end = source.lastIndexOf('}');
    fs.writeFileSync(theme, source.slice(0, end) + STEPS.map(step => `  --color-${name}-${step}: var(--semantic-color-scale-${name}-${step});\n`).join('') + source.slice(end));
  }
}
console.log(`${name}: 11 steps written${primary ? `, action.primary → light ${primary.light}, dark ${primary.dark}` : ''}`);
