import fs from 'node:fs';
import path from 'node:path';

// Both the renderer and the browser audit must resolve the same inputs.
export function readConfig(root, requested) {
  const file = path.resolve(root, requested ?? 'specimen.json');
  if (requested && !fs.existsSync(file)) throw new Error('Missing specimen config: ' + file);
  const local = p => fs.existsSync(path.join(root, p)) ? p : undefined;
  return {
    fonts: local('fonts/fonts.css'),
    stateLayer: local('state-layer.css'),
    icons: local('assets/icons'),
    ...(fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {})
  };
}
