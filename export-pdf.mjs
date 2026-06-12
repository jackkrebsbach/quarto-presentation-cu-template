#!/usr/bin/env node
// Export the rendered reveal.js deck to PDF.
//
//   quarto render cu-boulder-template.qmd
//   node export-pdf.mjs [deck.html] [out.pdf]
//
// Serves this directory over localhost (the quarto-live runtime can't load
// from file:// URLs), opens the deck in headless Chromium with ?print-pdf,
// and prints it honoring the slide size and backgrounds. Requires
// Playwright: `npm install playwright` (or have the npx cache populated
// from a previous `npx playwright` run).

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const deck = process.argv[2] || 'cu-boulder-template.html';
const out = process.argv[3] || deck.replace(/\.html?$/, '') + '.pdf';

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    const cache = join(homedir(), '.npm', '_npx');
    if (existsSync(cache)) {
      for (const dir of readdirSync(cache)) {
        const mod = join(cache, dir, 'node_modules', 'playwright', 'index.mjs');
        if (existsSync(mod)) return await import(pathToFileURL(mod));
      }
    }
    console.error('Playwright not found. Run: npm install playwright && npx playwright install chromium');
    process.exit(1);
  }
}

const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff': 'font/woff', '.woff2': 'font/woff2', '.wasm': 'application/wasm' };
const server = createServer(async (req, res) => {
  try {
    const path = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    const body = await readFile(path);
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const { chromium } = await loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
console.log(`Opening ${deck} in print layout...`);
await page.goto(`http://127.0.0.1:${port}/${deck}?print-pdf`, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.waitForTimeout(8000);   // let reveal paginate and live cells settle
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
await browser.close();
server.close();
console.log(`Wrote ${out}`);
