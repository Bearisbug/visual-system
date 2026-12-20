// Shared by the token audit, both specimen views and the browser check.
import { leafAt } from './tokens.mjs';
import { parseColor } from './color.mjs';
import { requireValue as assert } from './validation.mjs';

export function bindings(tree, components = {}) {
  const roles = tree.meta?.roles ?? {};
  const first = (...paths) => paths.find(p => leafAt(tree, p)?.$value !== undefined);
  const pair = components.primaryButton ?? (first('semantic.color.action.prominent') && first('semantic.color.text.onProminent')
    ? { fill: 'semantic.color.action.prominent', text: 'semantic.color.text.onProminent' }
    : { fill: roles.accent, text: roles.onAccent });
  const link = components.link ?? first('semantic.color.text.link', 'semantic.color.action.link') ?? roles.accent;
  const dims = {
    height: components.controlHeight ?? first('semantic.layout.control.height', 'semantic.layout.controlHeight'),
    padding: components.controlInline ?? first('semantic.space.controlInline'),
    field: components.fieldInline ?? first('semantic.space.fieldInline'),
    radius: components.radius?.control ?? first('semantic.radius.control', 'semantic.radius.md')
  };
  for (const [key, p] of Object.entries({ link: components.link, ...components.primaryButton, ...dims })) {
    if (p !== undefined) assert(typeof p === 'string' && first(p), 'COMPONENT_PATH', 'Unknown component binding ' + key + ': ' + p);
  }
  if (components.primaryButton) assert(typeof pair.fill === 'string' && typeof pair.text === 'string', 'COMPONENT_PATH', 'primaryButton needs fill and text');
  return { pair, link, ...dims };
}

// Only explicitly identified semantic ramps participate. Named palettes and chart series are separate.
export function ramps(tree, aliases = {}) {
  const groups = Object.fromEntries(Object.keys(tree.semantic?.color?.scale ?? {}).filter(k => !k.startsWith('$')).map(k => [k, 'semantic.color.scale.' + k]));
  for (const [name, path] of Object.entries(aliases)) {
    assert(typeof path === 'string' && path.startsWith('semantic.color.') && !Object.hasOwn(groups, name), 'SCALE_PATH', 'Invalid or duplicate scale ' + name);
    groups[name] = path;
  }
  return Object.entries(groups).map(([name, path]) => {
    const steps = Object.keys(leafAt(tree, path) ?? {}).filter(k => !k.startsWith('$')).sort((a, b) => Number(a) - Number(b));
    assert(steps.length && steps.every(k => /^\d+$/.test(k)), 'SCALE_STEPS', 'Expected numeric steps at ' + path);
    return { name, path, steps };
  });
}

export function checkRamp(group, resolved, override) {
  const same = new Set(override?.$coverage?.confirmedSame);
  return group.steps.map(step => {
    const path = group.path + '.' + step;
    assert(!override || leafAt(override, path)?.$value !== undefined || same.has(path), 'SCALE_COVERAGE', 'Missing mode binding or confirmedSame for ' + path);
    const color = parseColor(leafAt(resolved, path)?.$value);
    assert(color && [color.r, color.g, color.b].every(n => n >= 0 && n <= 255) && color.a >= 0 && color.a <= 1,
      'SCALE_COLOR', 'Expected hex or RGB at ' + path);
    return color;
  });
}
