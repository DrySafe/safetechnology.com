import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Render the same React tree once at build time, without loading WebGL.
const server = await createServer({
  configFile: false,
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
});
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const content = renderToString(createElement(App));
  const file = 'dist/index.html';
  const template = await readFile(file, 'utf8');
  const root = '<div id="root"></div>';
  if (!template.includes(root) || !content.includes('<h1')) throw new Error('Falha ao gerar o HTML inicial');
  await writeFile(file, template.replace(root, () => `<div id="root">${content}</div>`));
} finally {
  await server.close();
}
