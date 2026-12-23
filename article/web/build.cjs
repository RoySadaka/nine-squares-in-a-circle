/* Run with Node, markdown-it 14.4.0 and KaTeX 0.16.47. See README.md. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {join, dirname, relative} = path.posix;
const assert = require('node:assert/strict');
const md = require('markdown-it')({html: false});
const katex = require('katex');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const save = (name, s) => fs.writeFileSync(path.join(root, name), s.trim() + '\n');
const escape = md.utils.escapeHtml;
const num = n => String(n).padStart(2, '0');
const slug = s => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s+/g, '-');

// Only the typefaces used by these pages. Data URLs work from a file origin.
function typesetting() {
  const dist = path.dirname(require.resolve('katex'));
  const fonts = ['Main-Regular', 'Math-Italic', 'Size1-Regular', 'Size2-Regular',
                 'Size3-Regular', 'Size4-Regular'];
  const css = fs.readFileSync(path.join(dist, 'katex.min.css'), 'utf8')
    .replace(/@font-face\{[^}]*\}/g, face => {
      const [,file, name] = face.match(/url\((fonts\/KaTeX_([-\w]+)\.woff2)\)/);
      if (!fonts.includes(name)) return '';
      const b64 = fs.readFileSync(path.join(dist, file)).toString('base64');
      return face.replace(/src:[^}]+/, `src:url(data:font/woff2;base64,${b64}) format("woff2")`) + '\n';
    });
  assert(!css.includes('url(fonts/'));
  save('web/math.css', `/*! KaTeX ${katex.version} | see katex-LICENSE.txt */\n${css}`);
  fs.copyFileSync(path.join(dist, '..', 'LICENSE'), path.join(__dirname, 'katex-LICENSE.txt'));
}

// Keep the 144-unit drawing frame of packing.svg. The two turning tiles
// from loose.svg have a 256-unit side and a different drawing origin.
function cover() {
  const packing = read('figures/packing.svg'), loose = read('figures/loose.svg');
  const [,cx,cy,r] = packing.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" [^>]*data-disk="unit"/);
  const tiles = svg => [...svg.matchAll(/<polygon points="([^"]+)" [^>]*data-tile="(\d+)"/g)]
    .map(([,points,id]) => ({points, id:Number(id)}));
  const points = tiles(packing).slice(0,7).map(t => t.points);
  for (const tile of tiles(loose).filter(t => t.id > 6)) {
    points[tile.id] = tile.points.split(' ').map(pair => pair.split(',').map((v,i) =>
      +(Number([cx,cy][i]) + (v - [360,560][i]) * 144/256).toFixed(6)).join(',')).join(' ');
  }
  const contacts = [...packing.matchAll(/<circle (cx="[\d.]+" cy="[\d.]+") r="7"/g)];
  assert.equal(points.length, 9);
  assert.equal(contacts.length, 4);
  const fill = ['#97cfc0','#aadace','#97cfc0','#21786d','#2d897e','#2d897e','#21786d','#ffc459','#ffc459'];
  const ticks = Array.from({length:120}, (_,i) => {
    const big = i % 10 === 0, mid = i % 5 === 0;
    return `<path transform="rotate(${3*i})" d="M0 -310v-${big?18:mid?11:6}" stroke-width="${big?1.65:1}" opacity="${big?1:.56}"/>`;
  });
  save('web/cover.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -20 720 696" role="img" aria-labelledby="name about">
<title id="name">Nine squares in one circle</title>
<desc id="about">Two tilted gold squares above four dark green squares and three pale green squares. Four red dots mark corners on the rim. A side is 16 millimeters.</desc>
<defs>
  <pattern id="cut" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
    <path d="M0 0V5" stroke="#003a37" stroke-width="1.25" opacity=".34"/>
  </pattern>
  <pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
    <circle cx="2.5" cy="2.5" r=".85" fill="#9b520c" opacity=".38"/>
  </pattern>
  <linearGradient id="wash" x2=".65" y2="1">
    <stop stop-color="#fffef8" stop-opacity=".22"/><stop offset=".6" stop-color="#fffffc" stop-opacity="0"/>
    <stop offset="1" stop-color="#02554e" stop-opacity=".13"/>
  </linearGradient>
</defs>
<g stroke="#123f41" fill="none" transform="translate(${cx} ${cy})">
  ${ticks.join('\n  ')}
  <circle r="${r}" fill="#fffcf3" stroke-width="3"/>
  <path d="M0 -334V334M-334 0H334" stroke-width=".9" stroke-dasharray="4 6" opacity=".55"/>
</g>
${points.map((p,i) => `<g><polygon points="${p}" fill="${fill[i]}"/><polygon points="${p}" fill="url(#${i>6?'grain':'cut'})"/><polygon points="${p}" fill="url(#wash)" stroke="#103837" stroke-width="2.25"/></g>`).join('\n')}
<path d="M347 328h26M360 315v26" stroke="#fff6de" stroke-width="2.7"/>
<g stroke="#fffcf3" stroke-width="3" fill="#cd4328">
${contacts.map(([,attrs]) => `  <circle ${attrs} r="8.5"/>`).join('\n')}
</g>
<g fill="none" stroke="#123c3e" stroke-width="1.5">
  <path d="M288 543v40M432 543v40M277 572h36M407 572h36"/>
  <path d="M282 578l12 -12M426 578l12 -12" stroke-width="2.7"/>
</g>
<text x="360" y="580" text-anchor="middle" fill="#123c3e" font-family="Georgia, 'Times New Roman', serif" font-size="27" font-style="italic">16 mm</text>
</svg>`);
  return `<svg class="closing-circle" viewBox="50 18 620 620" aria-hidden="true" stroke="#103837" stroke-width="4">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fffcf3"/>
    ${points.map((p,i) => `<polygon points="${p}" fill="${fill[i]}"/>`).join('\n')}
  </svg>`;
}

const play = read('play.html');
function tileBoard() {
  return `<details class="lab tile-board" id="match" hidden open>
  <summary><span class="label">Interactive</span><span>Can you beat Friedman?</span></summary>
  <div class="tile-layout">
    <svg id="tile-tray" viewBox="-48 -48 96 96" tabindex="0" role="group" aria-label="Nine movable squares" aria-describedby="tile-help">
      <defs>
        <pattern id="tile-dots" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".14" fill="#b1bfb5"/>
        </pattern>
      </defs>
      <rect x="-46" y="-46" width="92" height="92" fill="url(#tile-dots)" stroke="#839d92" stroke-width=".22" stroke-dasharray="1 .8"/>
      <circle id="tile-rim" fill="#fffdf5" fill-opacity=".63" stroke="currentColor" stroke-width=".5"/>
      <g id="tile-pieces"></g>
      <g id="tile-contacts" pointer-events="none" fill="var(--red)"></g>
      <g id="tile-turn" aria-hidden="true">
        <circle r="4.9" fill="transparent"/>
        <circle r="3.1" fill="var(--ink)" stroke="var(--paper)" stroke-width=".36"/>
        <path d="M1.55 0a1.6 1.6 0 1 0-.48 1.18M.22-.6 1.6.12l.41-1.5" fill="none" stroke="white" stroke-width=".42" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>
    <div class="tile-tools">
      <div class="tile-result">
        <span class="label">Circle diameter</span>
        <div><output id="tile-size" aria-live="off"></output> mm</div>
        <span id="tile-fit" role="status"></span>
      </div>
      <div class="tile-controls">
        <div class="reading"><label for="tile-angle">Turn square <b id="tile-number"></b></label><output id="tile-degrees" for="tile-angle" aria-live="off"></output></div>
        <input id="tile-angle" type="range" min="-180" max="180" step="0.1" value="0">
      </div>
      <div class="btns">
        <button id="match-best" type="button">Reset to best fit</button>
        <button id="tile-grid" type="button">Start with 3 × 3</button>
      </div>
      <p id="tile-help" class="fine">Drag a square to move it. Drag the round arrow to rotate it. <span>With the board in focus, press 1–9 to select a square and use the arrow keys to move it.</span></p>
    </div>
  </div>
</details>`;
}
const demos = {match: 'Match the corners', count: 'Count the centers'};
function lab(id, context) {
  if (context.main) return tileBoard();
  const section = id === 'match' ? 'balance' : 'slide';
  const body = play.match(/<figure>[\s\S]*?<\/figure>/)[0] + '\n' +
    play.match(new RegExp(`<section id="${section}"[^]*?</section>`))[0]
      .replace('id="slide" hidden', 'id="slide"').replace(/(<\/?)h2/g, '$1h3');
  const scoped = body.replace(/(id|for|aria-labelledby)="([^"]+)"/g,
    (_,key,str) => `${key}="${str.split(' ').map(s=>id+'-'+s).join(' ')}"`);
  const note = play.match(/<footer>(.*?)<\/footer>/)[1];
  return `<details class="lab" id="${id}" hidden${context.main?' open':''}>
  <summary><span class="label">Interactive</span><span>${demos[id]}</span></summary>
  <div class="experiment">${scoped}</div>
  <div class="lab-note"><p>${note}</p><a href="${context.link('play.html') + (id==='count'?'#count':'')}">Open standalone figure ↗</a></div>
</details>`;
}

// Extract the original drawing, computation and button handlers without
// depending on a frame, a file request or an independent copy of the math.
function labs() {
  const js = play.match(/<script>([\s\S]*?)<\/script>/)[1];
  const slice = (a,b) => {
    assert(js.indexOf(a) >= 0 && js.indexOf(b) > js.indexOf(a));
    return js.slice(js.indexOf(a),js.indexOf(b)).trim();
  };
  const start = 'for (const [id,value]';
  save('web/lab.js', `/* Drawing and controls from play.html, scoped to each example by build.cjs. */
'use strict';
document.querySelectorAll('.lab').forEach(lab => {
const get = id => document.getElementById(lab.id + '-' + id);
${slice('const show', 'function update()').replace('let counting = false;\n','')}
${slice('function press', "press('count'")}
if (lab.id === 'match') {
${slice("press('best'", start)}
  for (const id of ['height','loose','turnL','turnR']) get(id).addEventListener('input',balance);
  balance();
} else {
${slice(start, 'for(const id of')}
  get('altitude').addEventListener('input',slide);
  slide();
}
lab.hidden = false;
});`);
}

const edition = [
  ['README', 'The story'], ['geometry', 'How the proof works'], ['playground', 'Math playground'],
  ['rays', 'Counting rays'], ['close', 'The close pair'], ['windows', 'Three inner centers'],
  ['sectors', 'Two inner centers'], ['endings', 'The case ledger'],
  ['verification', 'Verification guide'], ['figures/README', 'Figure notes']
].map(([key,label], i) => ({
  src: key+'.md',
  out: !i ? '../index.html' : key==='verification' ? '../proof/index.html' : 'web/'+key.split('/')[0]+'.html',
  label, letter: 'ABCDE'[i-3], main: !i, i
}));
const [story, walkthrough, playground] = edition;
const [verification, figures] = edition.slice(-2);
const pageFor = new Map(edition.map(p=>[p.src,p.out]));
const route = (p,target) => relative(join('article',dirname(p.out)),join('article',target));
const plates = new Set();

function prepare(p) {
  p.link = href => {
    if (/^(?:https?:|#)/.test(href)) return href;
    const [file,id] = href.split('#');
    const target = join(dirname(p.src), file);
    return route(p, pageFor.get(target) || target) + (id?'#'+id:'');
  };
  const math = [];
  // Protect TeX (including backslashes and underscores) from Markdown.
  const source = read(p.src).replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_,block,inline) => {
    const html = katex.renderToString((block||inline).trim(), {
      displayMode: !!block, output:'htmlAndMathml', strict:'error', throwOnError:true, trust:false
    });
    return '¤' + math.push(html) + '¤';
  });
  assert(!source.includes('$'));
  if (p.src === 'verification.md') {
    const proof = read('../proof/Proof.lean');
    const declaration = proof.slice(proof.lastIndexOf('theorem tmind_verified_target :')).trim();
    assert(source.includes('```lean\n'+declaration+'\n```'), 'Check the quoted theorem');
  }
  p.mathCount = math.length;
  const tokens = md.parse(source, {});
  p.headings = [];
  p.blocks = [];
  for (let start=0,i=0; i<tokens.length; i++) {
    if (tokens[i].level || tokens[i].nesting > 0) continue;
    const group = tokens.slice(start,i+1);
    start = i+1;
    const [first,inline] = group;
    const tag = first.tag, title = inline?.content || '';
    const block = {tag,title};
    const img = inline?.children?.[0];
    if (tag === 'p' && img?.type === 'image') block.image = img;
    if (tag.startsWith('h')) {
      block.id = slug(title);
      if (tag === 'h1') p.title = title;
      if (tag === 'h2') p.headings.push(block);
    }
    for (const token of group) {
      if (token.type === 'th_open') token.attrSet('scope','col');
      for (const child of token.children||[]) {
        if (child.type !== 'link_open') continue;
        const href = child.attrGet('href');
        child.attrSet('href', p.link(href));
        if (tag === 'p' && ((p.main && href === '../index.html#match') || (p === playground && href.startsWith('play.html')))) {
          block.lab = href.endsWith('#count') ? 'count' : 'match';
          child.attrSet('data-demo',block.lab);
        }
      }
    }
    block.html = md.renderer.render(group, md.options, {}).trim().replace(/¤(\d+)¤/g, (_,j) => math[j-1]);
    if (/^¤\d+¤$/.test(title) && block.html.includes('katex-display')) {
      block.html = '<div class="equation">' + block.html.slice(3,-4) + '</div>';
    }
    if (tag === 'table') block.html = `<div class="tabular">${block.html}</div>`;
    if (!p.main && !p.crosslinks && p.blocks.length === 1) {
      p.crosslinks = block.html.replace('<p>', '<nav class="crosslinks" aria-label="Related reading">').replace('</p>', '</nav>');
    } else p.blocks.push(block);
  }
}

// BetaOne Playground: T-Mind's dashboard mark.
const emblem = `<span class="tm-orbits" aria-hidden="true">
      <svg class="tm-plate" viewBox="0 0 160 140" fill="none" aria-hidden="true">
        <g stroke="currentColor" stroke-width=".65"><circle cx="80" cy="70" r="54"/><path stroke-dasharray="2 4" d="M0 70h160M80 0v140"/>
        </g>
        <g transform="translate(80 70)" stroke-width="1.25">
          <ellipse class="tm-plate-pink" rx="11" ry="42"/>
          <ellipse class="tm-plate-blue" rx="42" ry="11"/>
          <g stroke="currentColor">
            <ellipse rx="12" ry="47" transform="rotate(45)"/>
            <ellipse rx="12" ry="47" transform="rotate(-45)"/>
          </g>
          <path d="m0-7 7 7-7 7-7-7Z" fill="var(--app-bg)" stroke="currentColor"/>
        </g>
        <g fill="var(--app-amber)"><circle cx="26" cy="70" r="3"/><circle cx="134" cy="70" r="3"/></g>
        <circle cx="80" cy="16" r="3.5" fill="#60b6ff"/></svg></span>`;
function bar(p) {
  const chapter = story;
  const link = (q,label) => `<a href="${route(p,q.out)}"${p.i === q.i?' aria-current="page"':''}>${label||q.label}</a>`;
  return `<a class="skip" href="#main">Skip to article</a>
<header class="mast">
  <div class="mast-inner">
    <a class="brand" href="${route(p,chapter.out)}" aria-label="T-Mind: Nine squares home">${emblem}T-Mind</a>
    <nav class="primary" aria-label="Main">
      ${link(chapter)}${link(walkthrough,'How it works')}${link(playground,'Playground')}${link(verification,'Lean proof')}
    </nav>
    <details class="contents">
      <summary>Contents <span aria-hidden="true"></span></summary>
      <nav aria-label="Contents">
        <div><div class="label">The story</div>
          <a href="${p.main?'':route(p,chapter.out)}#main">Nine squares in a circle</a>
          <ol>${chapter.headings.map(h =>
            `<li><a href="${p.main?'':route(p,chapter.out)}#${h.id}">${h.title}</a></li>`
          ).join('')}</ol>
        </div>
        <div><div class="label">Further reading</div>
          ${link(walkthrough)}${link(playground)}
          <ol type="A">${edition.filter(q=>q.letter).map(q => `<li>${link(q)}</li>`).join('')}</ol>
          ${link(verification)}${link(figures)}
        </div>
      </nav>
    </details>
  </div>
  <span class="progress" aria-hidden="true"></span>
</header>`;
}

function opening(p) {
  const [a,b,c] = p.title.split(', ');
  const film = p.link('Nine-Squares-Five-Families.mp4');
  return `<header class="spread">
  <div class="intro">
    <span class="label eyebrow">Nine unit squares in a circle</span>
    <h1 id="${p.blocks[0].id}"><span>${a},</span> <span>${b},</span> <em>${c}</em></h1>
    <div class="byline">${p.blocks[1].html}</div>
    <div class="author-note">${p.blocks[2].html}</div>
    <div class="question">${p.blocks[3].html}${p.blocks[4].html}</div>
    <nav class="shortcuts" aria-label="Explore the problem">
      <a href="${film}" id="watch"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M2 1v12L13 7z"/></svg>Watch <span>3:30</span></a>
      <a href="#match" data-demo="match">Move the tiles</a>
      <a href="${p.link('verification.md')}">Lean proof</a>
    </nav>
  </div>
  <div class="dial">
    ${read('web/cover.svg').trim()}
    <button type="button" class="turn" hidden><span aria-hidden="true">↻</span> Turn the gold tiles</button>
  </div>
  <div class="flow lead">${p.blocks.slice(5,p.blocks.indexOf(p.headings[0])).map(b=>b.html).join('\n')}</div>
</header>
<dialog id="film" aria-labelledby="film-title">
  <form method="dialog"><span id="film-title">Nine squares, five families</span><button>Close</button></form>
  <video controls playsinline preload="none" width="1920" height="1080" src="${film}">
    <track kind="subtitles" label="English" srclang="en" src="${p.link('web/narration.vtt')}">
  </video>
</dialog>`;
}
function front(p) {
  const symbol = Array.from({length:9},(_,i) =>
    `<rect x="-59" y="-59" width="118" height="118" transform="rotate(${(p.i%2?-1:1)*i*10})" stroke="${i===8?'#bc4126':'currentColor'}" fill="${i===0?'#ffda90':'none'}" />`);
  return `<header class="subhead">
    <div><div class="label eyebrow">${p.letter?'Technical appendix':p.label}${p.src==='figures/README.md'?'<span class="folder">article/figures/</span>':''}</div>
    <h1 id="${p.blocks[0].id}">${p.title.replace(/^([A-E]\.)/, '<em>$1</em>')}</h1></div>
    <svg viewBox="-96 -96 192 192" aria-hidden="true" stroke-width="1.3" fill="none">
      <circle r="84" stroke="currentColor"/>${symbol.join('')}
    </svg>
    ${p.crosslinks}
  </header>`;
}
function index(p) {
  if (!p.headings.length) return '';
  return `<aside class="contents-local">
    <details open>
      <summary class="label">On this page</summary>
      <nav aria-label="Sections">${p.headings.map(h => `<a href="#${h.id}">${h.title}</a>`).join('')}</nav>
      <button class="toggle-all" hidden>Collapse all sections</button>
    </details>
  </aside>`;
}

function figure(p,img,cap) {
  const file = join(dirname(p.src),img.attrGet('src'));
  const [,w,h] = read(file).match(/viewBox="0 0 (\d+) (\d+)"/);
  plates.add(file);
  const src = route(p,file), number = num([...plates].indexOf(file)+1);
  if (p.main && file === 'figures/trials.svg') {
    const examples = read(file).split('<circle cx="').filter(s => s.split('>')[0].includes('data-disk="trial"'));
    assert.equal(examples.length, 2);
    return `<figure class="trials" id="figure-${number}">${examples.map((s,i) => {
      const [cx,cy,r] = s.match(/[\d.]+/g).slice(0,3).map(Number);
      const tiles = s.match(/<polygon [^>]*data-tile="\d+"\/>/g);
      assert.equal(tiles.length, 9);
      return `<div>
        <svg viewBox="${cx-170} ${cy-170} 340 340" role="img" aria-label="${i?'Three squares on their tips':'A staggered middle row'}">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#96cabc" stroke-width="2"/>
          ${tiles.join('\n')}
        </svg>
        <span>≈ ${i?'0.37':'0.22'} mm wider</span>
        <a href="#match" data-demo="match" hidden>Try this layout ↑</a>
      </div>`;
    }).join('')}
      <figcaption class="sr">${cap.html}</figcaption>
    </figure>`;
  }
  if (p.main && file === 'figures/rays.svg') {
    const rays = read(file).split('<rect x="0" y="594"')[0].replace(/^.*?\n/,'').replace('0 0 720 655','0 0 720 590');
    return `<figure class="plate hands" id="figure-${number}">
      <div class="clock">${rays}<path class="sweep" fill="#e7a624" fill-opacity=".19" stroke="#b43b24" stroke-width="2"/></svg></div>
      <figcaption>
        <span class="degrees" aria-hidden="true">45.31°</span>
        ${cap.html}
        <button type="button" hidden>Compare angles</button>
        <a href="${src}">See both angles</a>
      </figcaption>
    </figure>`;
  }
  return `<figure class="plate" id="figure-${number}">
  <a class="art" href="${src}" title="Open the full-size drawing">
    <img src="${src}" alt="${escape(img.content)}" width="${w}" height="${h}"><span class="sr">Open full-size drawing</span>
  </a>
  <figcaption><span class="label">Fig. ${number}</span> ${cap.html}</figcaption>
</figure>`;
}

function text(p) {
  const blocks = p.blocks, sections = [];
  let n=0;
  const close = () => {if (n) sections.push('</div></section>')};
  for (let i=p.main?blocks.indexOf(p.headings[0]):1;i<blocks.length;i++) {
    let b = blocks[i];
    if (b.tag === 'h2') {
      close();
      n++;
      const number = p.main ? `<span class="chapter" aria-hidden="true">${num(n)}</span>` : '';
      sections.push(`<section class="${p.main?'chapter-body':'part'}" aria-labelledby="${b.id}">
<h2 id="${b.id}">${number}${b.title}</h2><div class="part-body">`);
      if (p.main && b.id==='friedman-got-it-exactly-right') sections.push(closingCircle);
    } else if (b.id) {
      sections.push(b.html.replace('<'+b.tag+'>', `<${b.tag} id="${b.id}">`));
    } else if (b.image) {
      const img = b.image;
      b = blocks[++i];
      assert(b.title.startsWith('*'));
      sections.push(figure(p,img,b));
    } else if (i===blocks.length-1 && b.title.includes('[Back to the story]')) {
      close(); n=0;
      sections.push(`<nav class="return" aria-label="Continue">${b.html}</nav>`);
    } else sections.push(b.html);
    if (b.lab) sections.push(lab(b.lab,p));
  }
  close();
  return sections.join('\n');
}

function page(p) {
  const asset = name => route(p, 'web/'+name), next = edition[(p.i+1)%edition.length];
  const title = p.title + (p.main?'':' · Nine squares');
  const description = p.main
    ? 'Two tiles can turn. The circle cannot shrink. Roy Sadaka and Astra explain how a fleet of laptops helped prove Erich Friedman’s 1997 packing is optimal.'
    : 'Explore the geometry and the Lean proof of the smallest circle that holds nine unit squares.';
  const body = p.main ? opening(p) + '<div class="flow">\n'+text(p)+'\n</div>' :
    front(p) + `<div class="reading${p.headings.length?'':' single'}">${index(p)}<div class="flow">\n${text(p)}\n</div></div>`;
  assert(!body.includes('¤') && !body.includes('katex-error'));
  assert.equal((body.match(/<annotation /g)||[]).length, p.mathCount);
  save(p.out, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#faf8f1">
<title>${escape(title)}</title>
<meta name="description" content="${description}">
<meta name="author" content="Roy Sadaka + Astra">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="article">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="${asset('math.css')}">
<link rel="stylesheet" href="${asset('edition.css')}">
${p.main?`<link rel="stylesheet" href="${asset('story.css')}">
<script defer src="${asset('story.js')}"></script>`:''}
${p.blocks.some(b=>b.lab)?`<script defer src="${asset(p.main?'tiles.js':'lab.js')}"></script>`:''}
<script defer src="${asset('reading.js')}"></script>
</head>
<body id="top" class="${p.main?'story':'companion'}">
${bar(p)}
<main id="main" tabindex="-1">
${body}
</main>
<footer class="end">
  <a class="next" href="${route(p,next.out)}"><span class="label">${next.main?'Return to':'Next'}</span>${next.letter?next.letter+'. ':''}${next.label} <span aria-hidden="true">→</span></a>
  <div><a href="${route(p,p.src)}">Markdown source</a><a href="#top">Back to top ↑</a></div>
</footer>
</body></html>`);
}

typesetting();
const closingCircle = cover();
labs();
edition.forEach(prepare);
edition.forEach(page);
console.log(edition.length,'pages,',edition.reduce((n,p) => n+p.mathCount,0),'expressions,',plates.size,'original diagrams.');
