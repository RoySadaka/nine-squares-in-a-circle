/* Drawing and controls from play.html, scoped to each example by build.cjs. */
'use strict';
document.querySelectorAll('.lab').forEach(lab => {
const get = id => document.getElementById(lab.id + '-' + id);
const show = (id, text) => { get(id).textContent = text; };
const ink = '#13333e', red = '#b43b24', teal = '#07574f';
const pale = '#c9e7df', ice = '#e9f4f1', gold = '#f9d58c';
const root = get('drawing');
const unit = 99;  // pixels per tile side in the viewBox
const toX = x => 230+unit*x;
const toY = y => 230-unit*y;
function add(tag, props) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(props)) el.setAttribute(k, v);
  root.appendChild(el);
  return el;
}
function circle(x, y, r, fill, stroke, sw, dash='none') {
  return add('circle', {cx:toX(x), cy:toY(y), r, fill, stroke, 'stroke-width':sw, 'stroke-dasharray':dash});
}
function segment(x, y, u, v, color, sw) {
  add('line', {x1:toX(x), y1:toY(y), x2:toX(u), y2:toY(v), stroke:color, 'stroke-width':sw});
}
function tile(x,y,fill,t=0) {
  // t is the tangent of half the angle. Rotate all four corners about the center.
  const c=(1-t*t)/(1+t*t), s=2*t/(1+t*t);
  const corners=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>[x+(c*i-s*j)/2,y+(s*i+c*j)/2]);
  return {x,y,c,s,fill,corners,far:Math.max(...corners.map(p=>Math.hypot(...p)))};
}
function draw(tiles) {
  root.replaceChildren();
  const radius=Math.max(...tiles.map(z=>z.far));
  circle(0,0,unit*radius,'white',ink,2.4);
  for(const z of tiles) {
    const points=z.corners.map(([x,y])=>toX(x)+','+toY(y)).join(' ');
    add('polygon',{points, fill:z.fill, stroke:'#186459','stroke-width':1.65});
  }
  segment(-.055,0,.055,0,ink,2.1);
  segment(0,-.055,0,.055,ink,2.1);
  return radius;
}
function setControl(id, dest, value) {
  show(dest,value);
  get(id).setAttribute('aria-valuetext',value);
}
function balanceState(d,loose,l,r) {
  const rows=[[-16,-16],[0,-16],[16,-16],[-24,0],[-8,0],[8,0],[24,0]];
  const tiles=rows.map(([x,y],i)=>tile(x/16,(y+d)/16,i<3?ice:pale));
  const w=loose?9:8;
  const h=(16+d+(loose?1:0))/16;
  tiles.push(tile(-w/16,h,gold,loose?l/1900:0),tile(w/16,h,gold,loose?r/1900:0));
  return tiles;
}
function angle(value) {
  const deg=2*Math.atan(value/1900)*180/Math.PI;
  return (deg>0?'+':'')+deg.toFixed(2)+'°';
}
function balance() {
  const d=Number(get('height').value), loose=get('loose').checked;
  const l=Number(get('turnL').value), r=Number(get('turnR').value);
  const tiles=balanceState(d,loose,l,r);
  const radius=draw(tiles);
  if(loose) {
    for(const x of [-18,0]) {
      add('rect',{x:toX(x/16),y:toY((d+26)/16),width:unit*18/16,height:unit*18/16,
                  fill:'none',stroke:'#884d05','stroke-width':1.4,'stroke-dasharray':'5 4'});
    }
  }
  let n=0;
  for(const z of tiles) {
    for(const [x,y] of z.corners) {
      if(Math.abs(Math.hypot(x,y)-radius)<1e-11) {
        circle(x,y,5.4,red,'white',1.6);
        n++;
      }
    }
  }
  const diam=radius*32;
  setControl('height','heightValue',d.toFixed(2)+' mm');
  setControl('turnL','leftValue',angle(l));
  setControl('turnR','rightValue',angle(r));
  get('turns').hidden=!loose;
  get('heightNote').hidden=loose;
  show('dist4',(16*tiles[3].far).toFixed(5)+' mm');
  show('dist3',(16*tiles[0].far).toFixed(5)+' mm');
  show('diameter',diam.toFixed(6)+' mm');
  show('verdict',n===4 ? 'Four corners touch. The circle is as small as it can be.' :
    d<1 ? 'Move the rows up to bring the bottom corners closer to the center.' :
          'Move the rows down to bring the corners of the long row closer to the center.');
  get('verdict').className='fine '+(n===4?'ok':'');
  const active=n===4?'Both rows touch the rim.':(d<1?'The row of three touches the rim.':'The row of four touches the rim.');
  show('caption',diam.toFixed(6)+' mm across. '+n+' red dots mark the farthest corners. '+active);
  show('description','Tile rows of three, four and two from bottom to top. '+active+
       (loose?' The upper tiles turn in separate dashed boxes.':' All sides are parallel to the axes.')+
       ' The full diameter is '+diam.toFixed(6)+' mm.');
}
function slidingState(w) {
  const data=[[-1.5,-1/16],[-.5,-.31],[.5,-.31],[1.5,-1/16],[1,15/16],[0,w],[-1,15/16],[-.5,-1.31],[.5,-1.31]];
  const tiles=data.map(([x,y],i)=>tile(x,y,i===5?gold:ice));
  const order=tiles.slice().sort((a,b)=>Math.atan2(a.y,a.x)-Math.atan2(b.y,b.x));
  const indices=[];
  order.forEach((z,i)=>{
    z.inner=z.x*z.x+z.y*z.y<.75*.75;
    if(z.inner) indices.push(i);
  });
  const gaps=indices.map((k,i)=>(indices[i+1]??(indices[0]+order.length))-k-1).sort((a,b)=>a-b);
  return {tiles,gaps};
}
function slide() {
  const w=Number(get('altitude').value)/1000;
  const {tiles,gaps}=slidingState(w);
  draw(tiles);
  circle(0,0,.75*unit,'none',ink,2.2,'6 5');
  for(const z of tiles) circle(z.x,z.y,z.inner?6.1:4.8,z.inner?red:teal,'white',1.3);
  const n=gaps.length;
  const change=w===.75?'On the circle. The center counts as outer.':
               w<.75?'The gold center counts as inner.':'The gold center counts as outer.';
  setControl('altitude','altitudeValue',w.toFixed(3)+' sides');
  show('inside',n+' inner');
  show('outside',(tiles.length-n)+' outer');
  show('word',gaps.join(' – '));
  show('change',change);
  show('caption','The dashed circle has radius 0.75. Red dots are inner, green dots are outer.');
  show('description',n+' inner centers. The outer counts between them are '+gaps.join(', ')+'. '+change);
}
function press(id,act) { get(id).addEventListener('click',act); }
if (lab.id === 'match') {
press('best',()=>{get('height').value='1';balance();});
press('reset',()=>{
  get('height').value='0';
  get('loose').checked=false;
  get('turnL').value='100';
  get('turnR').value='-100';
  balance();
});
  for (const id of ['height','loose','turnL','turnR']) get(id).addEventListener('input',balance);
  balance();
} else {
for (const [id,value] of [['justIn',749],['on',750],['lift',1400],['down',690]]) {
  press(id,()=>{get('altitude').value=String(value);slide();});
}
  get('altitude').addEventListener('input',slide);
  slide();
}
lab.hidden = false;
});
