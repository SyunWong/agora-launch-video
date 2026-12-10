// Shared core for effects learned on 2026-12-03 (fonts must be loaded before build). Every effect: FX[id] = {period, build(stage) -> state, set(state, t)}.
// Pure functions of time. Stage is 1920x1080. House look per references/brand.md.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eo=x=>1-Math.pow(1-x,4);
const ei=x=>x*x*x;
const lerp=(a,b,x)=>a+(b-a)*x;
const back=x=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);}; // overshoot arrival
const mod=(t,p)=>((t%p)+p)%p;
const C={bg:'#000',panel:'#0F0F0F',line:'#1F1F1F',line2:'#262626',w:'#FFFFFF',g1:'#B3B3B3',g2:'#8F8F8F',g3:'#5E5E5E',blue:'#099DFD',cyan:'#A0FAFF'};
const SANS='"MiSans"',MONO='"Mono"';

function el(tag,css,parent,html){const e=document.createElement(tag);if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;if(parent)parent.appendChild(e);return e;}
function abs(parent,css,html){return el('div','position:absolute;'+(css||''),parent,html);}
function tr(e,x,y,s=1,extra=''){e.style.transform=`translate3d(${x}px,${y}px,0) scale(${s})${extra}`;}
function txt(size,weight=700,color=C.w,font=SANS){return `font-family:${font};font-size:${size}px;font-weight:${weight};color:${color};white-space:pre;line-height:1;`;}
// measure text width once (fonts must be ready)
const _mc=document.createElement('canvas').getContext('2d');
function tw(s,size,weight=700,font=SANS){_mc.font=`${weight} ${size}px ${font}`;return _mc.measureText(s).width;}

// A centred line of words, positioned absolutely so gaps can animate without touching letter spacing.
function wordLine(stage,words,size,weight,cy){
  const items=words.map(w=>{const s=typeof w==='string'?{t:w}:w;const e=abs(stage,txt(size,weight,s.c||C.w)+'left:0;top:0;will-change:transform,opacity,filter',s.t);return {e,w:tw(s.t,size,weight),t:s.t,c:s.c};});
  const space=tw(' ',size,weight);
  return {items,space,size,cy,
    place(extra=0,cx=960,opts={}){ // extra: added gap in px between words (number or per-word fn)
      const gaps=items.map((_,i)=>i?space+(typeof extra==='function'?extra(i):extra):0);
      const total=items.reduce((a,it,i)=>a+it.w+gaps[i],0);let x=cx-total/2;
      items.forEach((it,i)=>{x+=gaps[i];it.x=x;x+=it.w;});
      return total;}};
}
// A row of single letters (for per-letter effects).
function letterLine(stage,word,size,weight,color,cy){
  const L=[...word].map(ch=>({ch,w:tw(ch,size,weight)}));const total=L.reduce((a,l)=>a+l.w,0);let x=960-total/2;
  L.forEach(l=>{l.x=x;x+=l.w;l.e=abs(stage,txt(size,weight,color)+`left:0;top:0;will-change:transform,opacity,filter`,l.ch===' '?'&nbsp;':l.ch);});
  return {L,total,size,cy:cy-size*0.55};
}
function dots(stage){const c=el('canvas','position:absolute;inset:0',stage);c.width=1920;c.height=1080;const x=c.getContext('2d');x.fillStyle='rgba(179,179,179,0.09)';for(let i=12;i<1920;i+=24)for(let j=12;j<1080;j+=24){x.beginPath();x.arc(i,j,1.2,0,7);x.fill();}return c;}
function show(e,o){e.style.opacity=o;e.style.visibility=o<=0.001?'hidden':'visible';}

// simple glyphs (stroke icons) for icon tiles
const GLYPH={
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  cam:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  wave:'<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 11v2"/>',
  bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  phone:'<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  play:'<path d="M8 5l11 7-11 7z"/>', pause:'<path d="M8 5v14M16 5v14"/>',
  prev:'<path d="M18 6l-8 6 8 6zM6 6v12"/>', next:'<path d="M6 6l8 6-8 6zM18 6v12"/>',
  vol:'<path d="M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 0 1 0 6"/>',
};
function glyph(name,size,color=C.blue,sw=2){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${GLYPH[name]}</svg>`;}
function tile(parent,size,g,css=''){return abs(parent,`width:${size}px;height:${size}px;border-radius:${size*0.24}px;background:${C.panel};border:1.5px solid ${C.line2};display:flex;align-items:center;justify-content:center;box-sizing:border-box;`+css,glyph(g,size*0.56));}
const CURSOR='<svg width="44" height="56" viewBox="0 0 22 28"><path d="M2 2v20l5.5-5 3.8 8.4 3.2-1.5-3.8-8.2H18z" fill="#fff" stroke="#000" stroke-width="1.6" stroke-linejoin="round"/></svg>';

const FX={};

function gatherBuild(s,phrases,size){return {P:phrases.map(ph=>wordLine(s,ph.map(w=>typeof w==='string'?w:{t:w[0],c:C.blue}),size,520,540))};}
function gatherPhrase(L,q,dur,opt={}){ // q: time since phrase start
  const n=L.items.length,step=opt.step||0.075,popEnd=(n-1)*step;
  const close=eio(seg(q,popEnd+0.02,popEnd+0.5));L.place(lerp(opt.gap||L.size*0.75,0,close));
  L.items.forEach((it,i)=>{const a=eo(seg(q,i*step,i*step+0.12));const dy=(opt.dy?opt.dy(i):10)*(1-a);
    const vis=q>=i*step&&q<dur;show(it.e,vis?a:0);tr(it.e,it.x,L.cy-L.size*0.55+dy);});}
