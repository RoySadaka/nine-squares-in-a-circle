// The drawings start as the same SVGs used in the static edition.
(() => {
  const find = s => document.querySelector(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 52rem)');
  const clip = x => Math.max(0,Math.min(x,1));
  const ease = x => {const t=clip(x);return t*t*(3-2*t)};
  const mix = (a,b,t) => a+(b-a)*t;
  const rad = Math.PI/180;
  const spread = find('.spread');
  const dial = find('.dial');
  const closing = find('.closing-circle');
  const tiles = Array.from(dial.querySelectorAll('svg > g')).filter(g=>g.querySelector('polygon'));
  const limit = 2*Math.atan(1/19)/rad;
  const gold = tiles.slice(-2);
  const ticks = dial.querySelector('svg > g');
  const contacts = dial.querySelectorAll('circle[r="8.5"]');

  tiles.forEach((tile,i) => {
    tile.classList.add('tile');
    tile.style.setProperty('--i',i);
  });

  // Interpolate only inside each tile's own 18 mm box.
  let manual = null, lastTurn;
  function turn(t) {
    if (t===lastTurn) return;
    lastTurn=t;
    gold.forEach((tile,i) => {
      tile.style.transform='rotate('+((i?-1:1)*2*limit*t)+'deg)';
    });
  }
  const turnButton = dial.querySelector('button');
  function flip() {
    manual = lastTurn < .5 ? 1 : 0;
    gold.forEach(g=>g.style.transition=reduced.matches?'':'transform .65s ease-in-out');
    turn(manual);
  }
  turnButton.hidden=false;
  turnButton.addEventListener('click',flip);
  gold.forEach(g=>{
    g.classList.add('gold');
    g.addEventListener('click',flip);
  });

  // Rotate the red rays about O. Compute the readout from the two drawings'
  // actual endpoints, not rounded labels.
  const hands=find('.hands');
  const rays=hands.querySelectorAll('line[stroke="#b43b24"]');
  const center=hands.querySelector('line[stroke-dasharray]');
  const bearing=line=>Math.atan2(line.y2.baseVal.value-318,line.x2.baseVal.value-78);
  const start=bearing(center), end=bearing(rays[0]);
  const degrees=hands.querySelector('.degrees');
  const compare=hands.querySelector('button');
  const sweep=hands.querySelector('.sweep');
  let chosen=null, lastRay, swing;
  function drawHands(t) {
    if (t===lastRay) return;
    lastRay=t;
    const angle=mix(start,end,t);
    rays.forEach((line,i)=>line.setAttribute('transform','rotate('+((i?-1:1)*(angle-end)/rad)+' 78 318)'));
    const x=78+146*Math.cos(angle), y=146*Math.sin(angle);
    sweep.setAttribute('d','M78 318L'+x+' '+(318-y)+' A146 146 0 0 1 '+x+' '+(318+y)+'Z');
    degrees.textContent=(2*angle/rad).toFixed(2)+'°';
    compare.textContent=t>.5?'Aim at the centers':'Aim past the centers';
  }
  compare.hidden=false;
  compare.addEventListener('click',()=>{
    const from=lastRay, begin=performance.now();
    chosen=from>.5?0:1;
    cancelAnimationFrame(swing);
    function tick(now) {
      const t=reduced.matches?1:ease((now-begin)/600);
      drawHands(mix(from,chosen,t));
      if(t<1) swing=requestAnimationFrame(tick);
    }
    tick(begin);
  });

  const radius=Math.hypot(24,23);
  const shapes=tiles.map(g=>({
    color:g.firstElementChild.getAttribute('fill'),
    points:Array.from(g.firstElementChild.points,p=>[(p.x-360)/9,(p.y-328)/9])
  }));

  // A reader can launch a miniature fleet. Use the actual cover positions.
  const word=find('[aria-labelledby="it-started-in-fun-mode"] strong');
  const fun=document.createElement('button');
  fun.className='fun';
  fun.textContent=word.textContent;
  fun.title='Launch the miniature fleet';
  fun.type='button';
  word.replaceWith(fun);
  function allowFleet() {
    fun.disabled=reduced.matches;
    if(fun.disabled) find('.fleet')?.remove();
  }
  allowFleet();
  reduced.addEventListener('change',allowFleet);
  fun.addEventListener('click',()=>{
    if(find('.fleet')) return;
    const box=fun.getBoundingClientRect();
    const width=Math.min(198,innerWidth*.52),half=width/2;
    const left=Math.min(innerWidth-half-12,Math.max(half+12,box.left+box.width/2));
    const top=box.top>width+90 ? box.top-half-8 : Math.min(innerHeight-half-8,box.bottom+half+8);
    const disk=document.createElement('div');
    disk.className='fleet';
    disk.setAttribute('aria-hidden','true');
    disk.style.cssText='left:'+(left-half)+'px;top:'+(top-half)+'px;width:'+width+'px';
    document.body.append(disk);
    const origin='translate('+(box.left+box.width/2-left)+'px,'+(box.top+box.height/2-top)+'px)';
    const unit=width/(2*radius);
    shapes.forEach(({color,points},i)=>{
      const laptop=document.createElement('i');
      const [x,y]=points[0].map((n,j)=>(n+points[2][j])/2*unit);
      const angle=(i-4)*Math.PI/5;
      const rotation=i===7?-limit:i===8?limit:0;
      laptop.style.background=color;
      disk.append(laptop);
      laptop.animate([
        {transform:origin+' scale(.02)',opacity:0},
        {transform:'translate('+half*.85*Math.sin(angle)+'px,'+(-half*.85*Math.cos(angle))+'px) scale(.77,.51)',opacity:1,offset:.32},
        {transform:'translate('+half*.85*Math.sin(angle+.45)+'px,'+(-half*.85*Math.cos(angle+.45))+'px) scale(.77,.51)',offset:.6},
        {transform:'translate('+x+'px,'+y+'px) rotate('+rotation+'deg)',opacity:1}
      ],{duration:1520,delay:i*38,easing:'ease-in-out',fill:'both'});
    });
    disk.animate([{opacity:1},{opacity:0,transform:'translateY(-12px)'}],
      {delay:2950,duration:350,fill:'forwards'}).onfinish=()=>disk.remove();
  });
  // Sample only on movement. No timer, scroll interception or idle loop.
  let frame=0;
  function schedule() {
    if(!frame) frame=requestAnimationFrame(render);
  }
  function render() {
    frame=0;
    const still=reduced.matches, height=innerHeight;
    const opening=spread.getBoundingClientRect(), plate=dial.getBoundingClientRect();
    const raysBox=hands.getBoundingClientRect();
    const circle=closing.getBoundingClientRect();
    if(circle.top<height && circle.bottom>0) {
      const center=circle.top+circle.height/2;
      const t=still?0:ease((height*.8-center)/(height*.46));
      closing.style.setProperty('--tilt', 2*limit*t+'deg');
    }
    if(plate.top<height && plate.bottom>0) {
      const amount=small.matches ? (height*.68-plate.top)/(.75*height) :
        (72-opening.top)/Math.max(opening.height-plate.height,1);
      const t=still?0:ease(amount);
      if(manual===null) turn(Math.sin(t*Math.PI)**2);
      ticks.setAttribute('transform','translate(360 328) rotate('+t*90+')');
      contacts.forEach((dot,i)=>dot.setAttribute('r',8.5+5*Math.sin(Math.PI*clip(t*4-i))));
    }
    if(raysBox.top<height && raysBox.bottom>0 && chosen===null) {
      drawHands(still?1:ease((height*.74-raysBox.top)/(height*.52)));
    }
  }
  if('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries) if(e.isIntersecting) {
        e.target.classList.add('in-view');
        observer.unobserve(e.target);
      }
    });
    document.querySelectorAll('.chapter-body').forEach(e=>observer.observe(e));
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('pageshow',schedule);
  reduced.addEventListener('change',schedule);
  document.addEventListener('toggle',schedule,true);
  render();
})();
