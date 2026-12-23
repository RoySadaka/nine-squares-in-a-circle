/* Progressive enhancements. All text, diagrams and math are in the HTML. */
(() => {
  'use strict';
  const find = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  // The same orbit geometry, sampling and timing as the Playground header.
  const plate = find('.tm-orbits');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function lightOrbits(){
    if(!plate || !Element.prototype.animate) return;
    if(reducedMotion.matches || document.hidden){
      plate.querySelectorAll('.tm-track').forEach(track=>track.remove());
      return;
    }
    if(plate.querySelector('.tm-track'))return;
    const delays=[0,2100,3600,4900];
    // Keep the 28 moving dots light enough for WebKit during the entrance.
    const segments=48;
    plate.querySelectorAll('ellipse').forEach((ellipse,i)=>{
      const length=ellipse.getTotalLength();
      const frames=Array.from({length:segments+1},(_,k)=>{
        const {x,y}=ellipse.getPointAtLength(length*k/segments);
        return {transform:`translate(${x/1.6}%,${y/1.4}%)`};
      });
      const track=document.createElement('span');
      track.className='tm-track';
      track.style.transform=ellipse.getAttribute('transform')?.replace(')','deg)')||'';
      track.style.color=['var(--app-magenta)','#98d6ff','var(--orbit)','var(--orbit)'][i];
      plate.append(track);
      // A five-percent arc, with rounded ends even at the tight turns.
      for(let j=0;j<=6;j++){
        const dot=document.createElement('i');
        track.append(dot);
        dot.animate(frames,{duration:6000,iterations:Infinity,delay:-delays[i]-50*j});
      }
    });
  }
  reducedMotion.addEventListener('change',lightOrbits);
  document.addEventListener('visibilitychange',lightOrbits);
  lightOrbits();
  const film = find('#film');
  if (film && film.showModal) {
    const video = film.querySelector('video');
    find('#watch').addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      film.showModal();
      video.play().catch(() => {}); // The native controls remain available.
    });
    film.addEventListener('close', () => video.pause());
  }

  const menu = find('.contents');
  document.addEventListener('keydown', e => {
    if (menu.open && e.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  menu.addEventListener('focusout', e => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });

  const sections = all('.part');
  const toggle = find('.toggle-all');
  const local = find('.contents-local details');
  if (local && matchMedia('(max-width: 68rem)').matches) local.open = false;
  function change(section, expanded) {
    section.classList.toggle('collapsed', !expanded);
    section.querySelector('h2 button').setAttribute('aria-expanded',String(expanded));
    toggle.textContent = sections.some(s => s.classList.contains('collapsed')) ?
      'Expand all sections' : 'Collapse all sections';
  }
  for (const section of sections) {
    const title = section.querySelector('h2');
    const body = section.querySelector('.part-body');
    const button = document.createElement('button');
    body.id = title.id + '-text';
    button.setAttribute('aria-controls',body.id);
    button.setAttribute('aria-expanded','true');
    button.append(...title.childNodes);
    title.append(button);
    button.addEventListener('click', () => {
      change(section, section.classList.contains('collapsed'));
      resize();
    });
  }
  // Project Pages has a known release location. Offline, keep the filename as text.
  const owner = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  const project = location.pathname.split('/')[1];
  const archive = find('#replay-the-certified-expressions-text strong');
  if (archive && owner && /^[\w.-]+$/.test(project)) {
    const link = document.createElement('a');
    link.href = 'https://github.com/' + owner[1] + '/' + project + '/releases';
    archive.replaceWith(link);
    link.append(archive);
  }
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const open = sections.some(s => s.classList.contains('collapsed'));
      sections.forEach(s => change(s,open));
      resize();
    });
  }

  // Keep a readable minimum. Unusually long derivations or data rows
  // can scroll in their own width and are keyboard focusable.
  const blocks = all('.equation, .tabular, pre');
  for (const box of blocks) {
    const note = document.createElement('span');
    note.className = 'scroll-note';
    note.textContent = 'Scroll sideways for the rest ↔';
    note.setAttribute('aria-hidden','true');
    box.after(note);
  }
  function resize() {
    for (const box of blocks) {
      if (!box.clientWidth) continue;
      box.classList.remove('scrollable');
      if (box.classList.contains('equation')) {
        const formula = box.querySelector('.katex');
        formula.style.fontSize = '';
        // Font hinting can change line widths by a few pixels after a resize.
        for (let pass=0; pass<3; pass++) {
          const full = formula.getBoundingClientRect().width;
          if (full <= box.clientWidth) break;
          const size = parseFloat(getComputedStyle(formula).fontSize);
          const smaller = Math.max(14.5, size*(box.clientWidth-5)/full);
          if (size <= smaller) break;
          formula.style.fontSize = smaller + 'px';
        }
      }
      if (box.scrollWidth > box.clientWidth + 1) {
        box.classList.add('scrollable');
        box.tabIndex = 0;
        box.setAttribute('role','region');
        box.setAttribute('aria-label','Scroll horizontally to read in full');
      } else {
        box.removeAttribute('tabindex');
        box.removeAttribute('role');
        box.removeAttribute('aria-label');
      }
    }
    progress();
  }

  // Preserve the original standalone targets for no-script and new tabs.
  for (const link of all('[data-demo]')) {
    const lab = document.getElementById(link.dataset.demo);
    if (!lab || lab.hidden) continue;
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      lab.open = true;
      location.hash = lab.id;
      lab.querySelector('summary').focus({preventScroll:true});
      lab.scrollIntoView();
    });
  }
  function reveal(hash) {
    const item = document.getElementById(hash.slice(1));
    if (!item) return;
    const section = item.closest('.part');
    if (section) change(section,true);
    const lab = item.closest('.lab');
    if (lab) lab.open = true;
    resize();
    item.scrollIntoView();
  }
  for (const link of all('a[href^="#"]')) {
    link.addEventListener('click', () => reveal(link.hash));
  }
  window.addEventListener('hashchange', () => reveal(location.hash));

  const indicator = find('.progress');
  const nav = all('.contents-local nav a');
  const headings = all('.part h2');
  function progress() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    const fraction = distance > 0 ? Math.min(1,Math.max(0,scrollY / distance)) : 0;
    indicator.style.transform = 'scaleX(' + fraction + ')';
    const here = headings.filter(h => h.getBoundingClientRect().top < innerHeight*.32).pop();
    for (const link of nav) {
      if (here && link.hash === '#'+here.id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  let queued = false;
  window.addEventListener('scroll', () => {
    if (!queued) requestAnimationFrame(() => { progress(); queued=false; });
    queued = true;
  }, {passive:true});
  let timer;
  window.addEventListener('resize', () => {clearTimeout(timer); timer=setTimeout(resize,120)});
  document.fonts.ready.then(() => {
    resize();
    if (location.hash) reveal(location.hash);
  });
  window.addEventListener('pageshow', progress);
})();
