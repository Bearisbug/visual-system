#!/usr/bin/env node
// Eleven-step color scale, light and dark, from one solid color per mode. The same step has the same job in both
// modes (libraries/themes/default/BRAND.md), so a component writes one step and both modes follow. The 600 and 700
// steps are solved for contrast instead of read off a curve.
import { pathToFileURL } from 'node:url';
import { parseColor, ratio, linearRGB, oklab } from './lib/color.mjs';

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
export const ON_LIGHT = '#FFFFFF', ON_DARK = '#161618';   // text on a 600 fill
const FILL = 4.6, TEXT = 4.9;                               // 4.5:1 with room for 8-bit rounding, and for a pressed layer under text

const toHex = rgb => '#' + rgb.map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const gamma = x => x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
function fromLab(L, a, b) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
}
// Lightness and hue stay; chroma gives way until the color fits sRGB.
function hex(L, C, H) {
  const at = c => fromLab(L, c * Math.cos(H), c * Math.sin(H)), fits = rgb => rgb.every(x => x >= -0.0005 && x <= 1.0005);
  let c = C;
  if (!fits(at(C))) { let lo = 0, hi = C; for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (fits(at(mid))) lo = mid; else hi = mid; } c = lo; }
  return toHex(at(c).map(x => gamma(Math.min(1, Math.max(0, x)))));
}
const lch = value => {
  const c = parseColor(value);
  if (!c || c.a !== 1) throw new Error(`Expected an opaque hex or rgb() color, got ${value}`);
  const [L, a, b] = oklab(linearRGB(c));
  return { L, C: Math.hypot(a, b), H: Math.atan2(b, a) };
};
const contrast = (a, b) => ratio(parseColor(a), parseColor(b));

const CHROMA = {
  light: [0.10, 0.20, 0.36, 0.58, 0.80, 1, 0.98, 0.90, 0.75, 0.60, 0.45],
  dark: [0.14, 0.22, 0.36, 0.52, 0.76, 1, 0.90, 0.70, 0.50, 0.30, 0.15]
};
export function scale(mode, solid) {
  const { L, C, H } = lch(solid), light = mode === 'light', dir = light ? -1 : 1, out = {};
  const put = (i, l) => { out[STEPS[i]] = i === 5 ? parseColor(solid) && toHex(['r', 'g', 'b'].map(k => parseColor(solid)[k] / 255)) : hex(l, C * CHROMA[mode][i], H); return l; };
  const soft = light ? [0.985, 0.962, 0.925, 0.875] : [0.262, 0.297, 0.352, 0.430];
  soft.forEach((l, i) => put(i, l));
  put(4, (soft[3] + L) / 2);
  put(5, L);
  // Walk away from the surface until the text on (600) or of (700) the step reads.
  const walk = (i, from, ok) => { let l = from; put(i, l); while (!ok(out[STEPS[i]]) && l > 0 && l < 1) { l += dir * 0.002; put(i, l); } return l; };
  const fill = walk(6, L + dir * 0.03, v => contrast(v, light ? ON_LIGHT : ON_DARK) >= FILL);
  const text = walk(7, fill + dir * 0.03, v => contrast(v, out[200]) >= TEXT);
  const end = light ? 0.24 : 0.975;
  [8, 9, 10].forEach((i, k) => put(i, text + (end - text) * (k + 1) / 3.2));
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [light, dark] = process.argv.slice(2);
  if (!light || light === '--help') {
    console.log(`Usage: node <visual-system>/scripts/scale.mjs LIGHT_SOLID [DARK_SOLID]
Prints the 50-950 scale for light and dark as JSON, with step 500 equal to the given solid color. Without DARK_SOLID
the dark solid is the light one raised to OKLCH lightness 0.72. Writes no file: copy the values into tokens.json.`);
    process.exit(light ? 0 : 2);
  }
  try {
    const p = lch(light), darkSolid = dark ?? hex(Math.max(p.L, 0.72), p.C * 0.9, p.H);
    const sets = { light: scale('light', light), dark: scale('dark', darkSolid) };
    const check = { light: { 'white on 600': contrast(ON_LIGHT, sets.light[600]), '700 on 200': contrast(sets.light[700], sets.light[200]) },
      dark: { 'ink on 600': contrast(ON_DARK, sets.dark[600]), '700 on 200': contrast(sets.dark[700], sets.dark[200]) } };
    console.log(JSON.stringify({ ...sets, contrast: Object.fromEntries(Object.entries(check).map(([m, o]) => [m, Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.floor(v * 100) / 100]))])) }, null, 2));
  } catch (e) { console.error(`scale: ${e.message}`); process.exit(1); }
}
