# Offline HTML edition

Open [the story](../../index.html) or [the Lean proof](../../proof/index.html) in a browser. Keep the repository together. The pages, interactive diagrams and video work offline. The release archive and external references require an internet connection.

**Contents** links to the story, proof walkthrough, playground, appendices A–E, verification guide and figure notes. Select a diagram to open its SVG. In the two experiments, use the arrow keys on a focused slider. Technical section titles toggle the text below them. A link to a section opens it. Print each page separately. Print styles expand the technical text and keep the static drawings in the story.

## Rebuild

Use Node.js 20 with `markdown-it` 14.4.0 and `katex` 0.16.47 on the CommonJS search path. From the repository root, run

```sh
node article/web/build.cjs
```

The build reads ten Markdown files, the SVG figures and `play.html`. It checks the quoted theorem against `proof/Proof.lean`. It writes `index.html` and `proof/index.html` and regenerates the eight companion HTML files, `cover.svg`, `lab.js`, `math.css` and `katex-LICENSE.txt` here. Edit `edition.css` and `reading.js` directly. The builder derives the cover from `packing.svg` and `loose.svg` and scopes the two sets of controls from `play.html` to separate drawings.

KaTeX emits HTML and accessible MathML at build time. The [KaTeX license](katex-LICENSE.txt) accompanies its stylesheet and the six WOFF2 faces embedded there. The body and headings use system typefaces. No JavaScript library, font service or server is needed to read the pages.
