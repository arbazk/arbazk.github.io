# arbazk.github.io

Portfolio of Arbaz Khan, senior full-stack engineer. Live at [arbazk.github.io](https://arbazk.github.io/).

Built with React 19, TypeScript and Vite. Each job on the page has a small demo with sample data: funds that sync between two screens, room lookups in a building, a loan calculator, a flight schedule to untangle and a trip search.

## Run it

```bash
npm install
npm run dev
```

`npm test` runs the tests, and `npm run build` makes the finished site in `dist`.

## How it is built

```
src/
  jobs.ts        the text and dates of every job
  components/    the sections of the page
  demos/         one demo per job
  freelance/     the freelance page
  lib/           the logic behind the demos, and its tests
  style.css      layout, type and colour
writing/         articles in Markdown
scripts/
  prerender.mjs  writes the page's HTML at build time
  writing.mjs    turns each article into a page
```

- **The text is in the HTML.** The build renders the page once, so search engines and visitors get it before any JavaScript runs. React then takes over the same markup.
- **The logic is apart from the screens.** The loan, pension and schedule sums are plain functions in `src/lib`, tested without a browser.
- **No animation or component library.** The movement is CSS, the browser's own animations and one small hook, and it stops for visitors who ask for less motion.

Every push to `main` runs the tests, builds the site and puts it online with GitHub Actions.

Font: Hanken Grotesk, under the SIL Open Font License (see `src/assets/fonts`).
