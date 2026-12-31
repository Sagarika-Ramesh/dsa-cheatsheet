# DSA Cheatsheet: how to add topics

Live site: https://sagarika-ramesh.github.io/dsa-cheatsheet/
Repo: https://github.com/Sagarika-Ramesh/dsa-cheatsheet (GitHub Pages, `main` branch, root folder)

This is a separate site from ML Interview Prep, SQL Cheat Sheets, SQL Gotchas and the Python cheat sheet.
Don't mix their styles. Sagarika supplies the content: don't add topics Sagarika hasn't sent.

## Files

- `content.js`: all content, in the `TOPICS` array. Adding a topic only touches this file.
- `index.html`: the design, home list, search and topic pages, all generated from `TOPICS`. Don't redesign.

## Topic format

```js
{
  id: 'kebab-case-id',            // the link: …/#kebab-case-id. Never change it once published.
  group: 'structures',            // or 'algorithms'
  title: 'Topic name',
  summary: 'One plain sentence, shown on the home page and under the title.',
  figure: `<svg viewBox="0 0 700 200" role="img" aria-label="…">…</svg>`,         // optional
  sections: [{ title: 'Heading', html: `<p>Text, lists, <code>inline code</code>.</p>` }],
  complexity: { columns: ['Operation', 'Average', 'Worst'], rows: [['Search', 'O(1)', 'O(n)']] }, // optional
  code: [{ title: 'Python', src: String.raw`…` }],                               // optional
}
```

- `figure` and `html` are inserted as HTML; every other field is plain text and is escaped.
- In figures use the classes `node` (shape), `hot` (highlighted shape), `edge` (line), and
  `class="onhot"` on text over a `hot` shape, so light and dark mode both work.
- Page order: figure, sections, complexity, code. Leave out any part that has no content.

## Steps

1. `git pull`, then add the topic to `TOPICS`.
2. Always fact-check before publishing: every claim, including Sagarika's own notes. Run every code sample and
   test language behavior by running it where possible; otherwise check the official docs. Check complexity claims.
   Correct mistakes and missing exceptions on the page, and tell Sagarika what changed and what couldn't be checked.
3. Check with `python3 -m http.server`: home list, search, topic page, 375px width, light and dark.
4. Commit, push to `main`, and check the live link once Pages rebuilds.
