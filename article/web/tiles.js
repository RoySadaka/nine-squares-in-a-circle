/* All coordinates and distances on the board are in millimeters. */
(() => {
  'use strict';
  const el = id => document.getElementById('tile-' + id);
  const board = el('tray'), dial = el('angle'), rim = el('rim');
  const rad = Math.PI / 180, best = 2 * Math.sqrt(1105);
  const pieces = Array.from({length: 9}, (_, i) => {
    const node = document.createElementNS(board.namespaceURI, 'g');
    node.dataset.piece = i;
    node.innerHTML = '<rect x="-8" y="-8" width="16" height="16"/>' +
      '<text y="1.35" text-anchor="middle">' + (i + 1) + '</text>';
    el('pieces').append(node);
    return {node};
  });
  let selected, gesture;

  // A minimum disk is supported by two opposite points or three rim points.
  // Only the 36 corners need to be inside: a disk contains their convex hull.
  function enclosingCircle(points) {
    let x, y, r2 = Infinity;
    function consider(cx, cy, a) {
      const rr = (cx - a.x) ** 2 + (cy - a.y) ** 2;
      if (rr >= r2) return;
      for (const p of points) {
        if ((cx - p.x) ** 2 + (cy - p.y) ** 2 > rr + 1e-8) return;
      }
      x = cx; y = cy; r2 = rr;
    }
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = 0; j < i; j++) {
        const b = points[j], u = b.x - a.x, v = b.y - a.y;
        consider((a.x + b.x) / 2, (a.y + b.y) / 2, a);
        const ab = u*u + v*v;
        for (let k = 0; k < j; k++) {
          const c = points[k], s = c.x - a.x, t = c.y - a.y;
          const det = 2 * (u*t - v*s);
          if (Math.abs(det) < 1e-10) continue;
          const ac = s*s + t*t;
          consider(a.x + (ab*t - ac*v) / det, a.y + (ac*u - ab*s) / det, a);
        }
      }
    }
    return {x, y, r: Math.sqrt(r2)};
  }

  // Test separation on both axes of both squares. Touching is allowed.
  function overlaps(a, b) {
    const x = b.x - a.x, y = b.y - a.y, d = (b.angle - a.angle) * rad;
    const span = 8 * (1 + Math.abs(Math.cos(d)) + Math.abs(Math.sin(d))) - 1e-9;
    return [a,b].every(p => Math.abs(x*p.c + y*p.s) < span && Math.abs(y*p.c - x*p.s) < span);
  }

  function select(p) {
    selected = p;
    el('pieces').append(p.node);
    el('number').textContent = Number(p.node.dataset.piece) + 1;
  }

  function render() {
    const points = [], conflicts = new Set();
    for (const p of pieces) {
      p.c = Math.cos(p.angle * rad); p.s = Math.sin(p.angle * rad);
      // Keep the outermost corner inside the dashed border, even during a turn.
      const edge = 46 - 8 * (Math.abs(p.c) + Math.abs(p.s));
      p.x = Math.max(-edge, Math.min(edge, p.x));
      p.y = Math.max(-edge, Math.min(edge, p.y));
      for (const dx of [-8,8]) for (const dy of [-8,8]) {
        points.push({x: p.x + dx*p.c - dy*p.s, y: p.y + dx*p.s + dy*p.c});
      }
      p.node.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ') rotate(' + p.angle + ')');
      p.node.classList.toggle('chosen', p === selected);
    }
    pieces.forEach((a,i) => {
      for (let j = 0; j < i; j++) if (overlaps(a,pieces[j])) {
        conflicts.add(a); conflicts.add(pieces[j]);
      }
    });
    for (const p of pieces) p.node.classList.toggle('collision', conflicts.has(p));
    const {x, y, r} = enclosingCircle(points);
    const half = Math.max(48, Math.max(Math.abs(x), Math.abs(y)) + r + 2);
    board.setAttribute('viewBox', [-half,-half,half*2,half*2].join(' '));
    rim.setAttribute('cx',x); rim.setAttribute('cy',y); rim.setAttribute('r',r);
    el('contacts').innerHTML = points.filter(p => Math.abs(Math.hypot(p.x-x,p.y-y)-r) < 1e-7)
      .map(p => '<circle cx="' + p.x + '" cy="' + p.y + '" r=".85"/>').join('');
    const p = selected;
    el('turn').setAttribute('transform', 'translate(' + (p.x+5*(p.c+p.s)) + ' ' + (p.y+5*(p.s-p.c)) + ')');
    dial.value = p.angle;
    el('degrees').textContent = Number(dial.value) + '°';
    el('size').textContent = (2*r).toFixed(5);
    const diff = 2*r - best;
    const status = conflicts.size ? 'Overlap! Separate the red squares.' :
      diff < 1e-8 ? 'Best fit. No overlaps.' :
      (diff < .001 ? 'Less than 0.001' : diff.toFixed(3)) + ' mm above the best fit';
    if (el('fit').textContent !== status) el('fit').textContent = status;
    document.getElementById('match').classList.toggle('invalid', conflicts.size > 0);
  }

  function reset(grid) {
    const fit = [[-16,15],[0,15],[16,15],[-24,-1],[-8,-1],[8,-1],[24,-1],[-9,-18,-6],[9,-18,6]];
    pieces.forEach((p,i) => {
      const [x,y,angle=0] = grid ? [16*(i%3-1),16*(1-Math.floor(i/3))] : fit[i];
      Object.assign(p, {x,y,angle});
    });
    select(pieces[8]);
    render();
  }

  function position(event) {
    return new DOMPoint(event.clientX,event.clientY).matrixTransform(gesture.inverse);
  }
  // Touch-action on inner SVG shapes can still let the browser cancel a drag.
  board.addEventListener('touchstart', event => {
    if (event.cancelable && event.target.closest('[data-piece], #tile-turn')) event.preventDefault();
  }, {passive:false});
  board.addEventListener('pointerdown', event => {
    if (event.button !== 0 || gesture) return;
    const tile = event.target.closest('[data-piece]');
    const turn = event.target.closest('#tile-turn');
    if (!tile && !turn) return;
    board.focus({preventScroll:true});
    board.setPointerCapture(event.pointerId);
    if (tile) select(pieces[tile.dataset.piece]);
    gesture = {id:event.pointerId, inverse:board.getScreenCTM().inverse(), turn, ...selected};
    const start = position(event);
    gesture.dx = start.x - selected.x;
    gesture.dy = start.y - selected.y;
    board.classList.add('held');
    render();
  });
  board.addEventListener('pointermove', event => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const p = position(event), g = gesture;
    if (g.turn) {
      const delta = Math.atan2(p.y-g.y,p.x-g.x) - Math.atan2(g.dy,g.dx);
      selected.angle = (g.angle + delta/rad + 540) % 360 - 180;
      selected.x = g.x; selected.y = g.y;
    } else {
      selected.x = p.x - g.dx; selected.y = p.y - g.dy;
    }
    render();
  });
  board.addEventListener('lostpointercapture', event => {
    if (event.pointerId !== gesture?.id) return;
    gesture = null;
    board.classList.remove('held');
  });
  board.addEventListener('keydown', event => {
    if (gesture || event.altKey || event.ctrlKey || event.metaKey) return;
    const directions = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]};
    if (/^[1-9]$/.test(event.key)) select(pieces[Number(event.key)-1]);
    else if (directions[event.key]) {
      const [dx,dy] = directions[event.key], step = event.shiftKey ? .1 : 1;
      selected.x += step*dx; selected.y += step*dy;
    } else return;
    event.preventDefault();
    render();
  });
  dial.addEventListener('input', () => { selected.angle = Number(dial.value); render(); });
  document.getElementById('match-best').addEventListener('click', () => reset(false));
  el('grid').addEventListener('click', () => reset(true));
  // The trial figures use 77 drawing units per 16 mm tile.
  for (const link of document.querySelectorAll('.trials a')) {
    const svg = link.parentElement.querySelector('svg');
    const disk = svg.querySelector('circle');
    const layout = Array.from(svg.querySelectorAll('polygon'), polygon => {
      const [a,b,c] = polygon.points;
      return {
        x: ((a.x+c.x)/2 - disk.cx.baseVal.value)*16/77,
        y: ((a.y+c.y)/2 - disk.cy.baseVal.value)*16/77,
        angle: Math.atan2(b.y-a.y,b.x-a.x)/rad
      };
    });
    link.hidden = false;
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      pieces.forEach((p,i) => Object.assign(p,layout[i]));
      select(pieces[0]);
      render();
    });
  }
  reset(false);
  document.getElementById('match').hidden = false;
})();
