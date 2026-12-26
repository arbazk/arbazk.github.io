// Writes the page's HTML into dist/index.html, so visitors and search engines get
// the text before any JavaScript runs. React then takes over the same markup.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../dist-server/entry-server.js';
import { writeArticles } from './writing.mjs';

const page = new URL('../dist/index.html', import.meta.url);
const html = await readFile(page, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('No place for the app in index.html');
await writeFile(page, html.replace('<!--app-->', () => render()));

const today = new Date().toISOString().slice(0, 10);
const pages = [{ url: 'https://arbazk.github.io/', date: today }, ...(await writeArticles(html))];
await writeFile(new URL('../dist/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ url, date }) => `  <url><loc>${url}</loc><lastmod>${date}</lastmod></url>`).join('\n')}
</urlset>
`);
await rm(new URL('../dist-server', import.meta.url), { recursive: true });
