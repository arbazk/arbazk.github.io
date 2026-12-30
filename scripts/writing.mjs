// Turns each file in writing/ into a page of its own in dist/writing/. The pages are
// plain HTML with the site's stylesheet, and the code in them is coloured at build time.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { Marked } from 'marked';
import { createHighlighter } from 'shiki';

const SITE = 'https://arbazk.github.io';
const source = new URL('../writing/', import.meta.url);
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function parse(file) {
  const [, head, body] = file.match(/^---\n(.*?)\n---\n(.*)$/s) ?? [];
  if (!head) throw new Error('An article needs a title, a description and a date');
  return { ...Object.fromEntries(head.split('\n').map((line) => line.split(/: (.*)/s))), body };
}

function page({ title, description, published, url, html, assets }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description,
    datePublished: published,
    url,
    mainEntityOfPage: url,
    image: `${SITE}/share.jpg`,
    inLanguage: 'en',
    author: { '@type': 'Person', '@id': `${SITE}/#arbaz`, name: 'Arbaz Khan', url: `${SITE}/` },
  };
  const date = new Date(published).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} | Arbaz Khan</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="${url}">
<meta name="author" content="Arbaz Khan">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="article">
<meta property="article:published_time" content="${published}">
<meta property="og:site_name" content="Arbaz Khan">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${SITE}/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Arbaz Khan, senior full-stack engineer">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${assets}
<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#article">Skip to the article</a>
<nav class="nav" aria-label="Main">
<a class="nav-name" href="/">Arbaz Khan</a>
<a href="/#work">Work</a>
<a class="wide-only" href="/#projects">Projects</a>
<a href="/#skills">Skills</a>
<a href="/#contact">Contact</a>
</nav>
<main>
<article class="writing" id="article">
<h1>${escape(title)}</h1>
<p class="byline">Arbaz Khan, <time datetime="${published}">${date}</time></p>
${html}</article>
</main>
<footer>
<p>Arbaz Khan</p>
<p><a href="/freelance/">See my freelance page</a></p>
<p><a href="/">Back to my portfolio</a></p>
</footer>
</body>
</html>
`;
}

// Writes every article and returns their addresses and dates, for the sitemap.
export async function writeArticles(home) {
  // The stylesheet and font of the home page, whose names change with each build.
  const assets = [...home.matchAll(/<link rel="(?:stylesheet|preload)"[^>]*>/g)].map(([tag]) => tag).join('\n');
  if (!assets.includes('stylesheet')) throw new Error('No stylesheet on the home page');

  const highlighter = await createHighlighter({ themes: ['github-light-high-contrast'], langs: ['ts', 'tsx', 'css', 'json', 'text'] });
  const marked = new Marked({
    renderer: {
      // Long lines scroll inside their own box, so the box takes keyboard focus.
      code: ({ text, lang }) => highlighter.codeToHtml(text, { lang, theme: 'github-light-high-contrast' }),
    },
  });

  const written = [];
  for (const name of (await readdir(source)).filter((file) => file.endsWith('.md'))) {
    const { body, ...about } = parse(await readFile(new URL(name, source), 'utf8'));
    const slug = name.slice(0, -3);
    const url = `${SITE}/writing/${slug}/`;
    const folder = new URL(`../dist/writing/${slug}/`, import.meta.url);
    await mkdir(folder, { recursive: true });
    await writeFile(new URL('index.html', folder), page({ ...about, url, html: marked.parse(body), assets }));
    written.push({ url, date: about.published });
  }
  highlighter.dispose();
  return written;
}
