// MG look helpers (references/mg-look.md).
// Standalone: never load together with _core.js or _helpers.js (it defines the same timing functions).
// Every MG effect is FX[id] = {period, draw(ctx, t)} drawing onto one 1920x1080 canvas, a pure function of t.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eo=x=>1-Math.pow(1-x,4);
const ei=x=>x*x*x;
const lerp=(a,b,x)=>a+(b-a)*x;
const back=x=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const mod=(t,p)=>((t%p)+p)%p;
const FX={};

// Palette (cream ink, light Agora blue, terminal green).
const M={bg:'#000000',ink:'#F5F1E8',blue:'#62B0E7',green:'#4DCB90',grey:'#8A8D93',dim:'#3E4045',dim2:'#1E1F22'};
const MONO_F='"JBMono"',SANS_F='"MiSans"';
const ASSET=(window.MG_ASSET||'../');           // path to launch-video/effects/ from the page
const TPL=(window.MG_TPL||'../../templates/recipes-v21/');

function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

// ---------- type ----------
// Pixel headline: MiSans Bold rasterised at 1/px scale, then scaled up without smoothing, so edges step like the reference's bitmap caps.
const _pc={};
function pixImg(s,size,color,px){
  const key=s+'|'+size+'|'+color+'|'+px;if(_pc[key])return _pc[key];
  const fs=size/px;const c=document.createElement('canvas');const x=c.getContext('2d');x.font=`700 ${fs}px ${SANS_F}`;
  const w=Math.ceil(x.measureText(s).width*0.94)+4,h=Math.ceil(fs*1.25)+2;c.width=Math.max(1,w);c.height=h;
  const y=c.getContext('2d');y.font=`700 ${fs}px ${SANS_F}`;y.textBaseline='top';y.fillStyle=color;y.save();y.scale(0.94,1);y.fillText(s,1/0.94,1);y.restore();
  const d=y.getImageData(0,0,w,h);for(let i=3;i<d.data.length;i+=4)d.data[i]=d.data[i]>110?255:0;y.putImageData(d,0,0);
  return _pc[key]={c,w:w*px,h:h*px};
}
function pixText(ctx,s,x,y,size,color=M.ink,opt={}){
  if(!s)return 0;const px=opt.px||Math.max(2,Math.round(size/11));const im=pixImg(s,size,color,px);
  let dx=x;if(opt.align==='center')dx=x-im.w/2;else if(opt.align==='right')dx=x-im.w;
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha*=(opt.alpha??1);ctx.drawImage(im.c,Math.round(dx),Math.round(y-size*0.12),im.w,im.h);ctx.restore();return im.w;
}
function pixW(s,size,opt={}){const px=opt.px||Math.max(2,Math.round(size/11));return s?pixImg(s,size,'#fff',px).w:0;}

function monoFont(size,weight=400,italic=false){return `${italic?'italic ':''}${weight} ${size}px ${MONO_F}`;}
function mono(ctx,s,x,y,size,color=M.ink,opt={}){
  ctx.save();ctx.font=monoFont(size,opt.weight||400,opt.italic);ctx.textBaseline='top';ctx.fillStyle=color;ctx.globalAlpha*=(opt.alpha??1);
  if(opt.spacing)ctx.letterSpacing=opt.spacing+'px';
  let dx=x;const w=ctx.measureText(s).width;if(opt.align==='center')dx=x-w/2;else if(opt.align==='right')dx=x-w;
  ctx.fillText(s,dx,y);ctx.restore();return w;
}
function monoW(s,size,weight=400,italic=false){const c=monoW._c||(monoW._c=document.createElement('canvas').getContext('2d'));c.font=monoFont(size,weight,italic);return c.measureText(s).width;}

// A run of coloured mono segments typed up to n characters. seg: {t, c, hl (highlight block colour), italic}.
// Highlighted segments draw a solid block and their text in black. Returns {x: end x, done}.
function monoRuns(ctx,runs,x,y,size,n=1e9,opt={}){
  let k=0,cx=x;const weight=opt.weight||400;
  if(opt.align==='center'){const tot=runs.reduce((a,r)=>a+monoW(r.t,size,weight,r.italic),0);cx=x-tot/2;}
  for(const r of runs){
    const vis=r.t.slice(0,Math.max(0,n-k));k+=r.t.length;
    const fullW=monoW(r.t,size,weight,r.italic),w=monoW(vis,size,weight,r.italic);
    if(r.hl&&(vis.length||r.hlFirst)){ctx.save();ctx.fillStyle=r.hl;ctx.globalAlpha*=(opt.alpha??1);ctx.fillRect(cx-4,y-size*0.12,(r.hlFirst?fullW:w)+8,size*1.22);ctx.restore();}
    if(vis)mono(ctx,vis,cx,y,size,r.hl?'#000':(r.c||M.ink),{weight,italic:r.italic,alpha:opt.alpha});
    cx+=vis.length<r.t.length?w:fullW;if(vis.length<r.t.length)return {x:cx,done:false,caretX:cx};
  }
  return {x:cx,done:true,caretX:cx};
}
function caret(ctx,x,y,w,h,color=M.green,t=0,blink=true){if(blink&&Math.floor(t*2.4)%2)return;ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
const typed=(t,start,cps)=>Math.max(0,Math.floor((t-start)*cps));

// ---------- marks ----------
function brackets(ctx,cx,cy,w,h,color=M.ink,lw=4,arm=18,alpha=1){
  ctx.save();ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.globalAlpha*=alpha;ctx.lineCap='square';
  const l=cx-w/2,r=cx+w/2,t=cy-h/2,b=cy+h/2;
  ctx.beginPath();ctx.moveTo(l+arm,t);ctx.lineTo(l,t);ctx.lineTo(l,b);ctx.lineTo(l+arm,b);
  ctx.moveTo(r-arm,t);ctx.lineTo(r,t);ctx.lineTo(r,b);ctx.lineTo(r-arm,b);ctx.stroke();ctx.restore();
}
function cornerTicks(ctx,x,y,w,h,color=M.blue,len=10,lw=2,alpha=1){
  ctx.save();ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.globalAlpha*=alpha;ctx.beginPath();
  [[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]].forEach(([a,b,sx,sy])=>{ctx.moveTo(a+sx*len,b);ctx.lineTo(a,b);ctx.lineTo(a,b+sy*len);});
  ctx.stroke();ctx.restore();
}
// Selection frame: two horizontal rules with green dots at the corners (city roller).
function selFrame(ctx,cx,cy,w,h,alpha=1){
  ctx.save();ctx.globalAlpha*=alpha;ctx.strokeStyle='rgba(98,176,231,0.55)';ctx.lineWidth=2;ctx.beginPath();
  ctx.moveTo(cx-w/2,cy-h/2);ctx.lineTo(cx+w/2,cy-h/2);ctx.moveTo(cx-w/2,cy+h/2);ctx.lineTo(cx+w/2,cy+h/2);ctx.stroke();
  ctx.fillStyle=M.green;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>ctx.fillRect(cx+a*w/2-3,cy+b*h/2-3,6,6));ctx.restore();
}
function hatch(ctx,x,y,w,h,color=M.blue,phase=0,alpha=1){
  ctx.save();ctx.globalAlpha*=alpha;ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.strokeStyle=color;ctx.lineWidth=2.2;ctx.beginPath();
  for(let i=-h;i<w+h;i+=7){const o=i+phase%7;ctx.moveTo(x+o,y+h);ctx.lineTo(x+o+h,y);}ctx.stroke();ctx.restore();
}
function cursorArrow(ctx,x,y,s=1,alpha=1){
  ctx.save();ctx.globalAlpha*=alpha;ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();
  ctx.moveTo(0,0);ctx.lineTo(0,30);ctx.lineTo(8,23);ctx.lineTo(13,34);ctx.lineTo(18,32);ctx.lineTo(13,21);ctx.lineTo(23,21);ctx.closePath();
  ctx.fillStyle='#000';ctx.fill();ctx.strokeStyle=M.ink;ctx.lineWidth=2;ctx.stroke();ctx.restore();
}
function termWindow(ctx,x,y,w,h,alpha=1,prompt=true,lw=2.5){
  ctx.save();ctx.globalAlpha*=alpha;ctx.strokeStyle=M.ink;ctx.lineWidth=lw;ctx.strokeRect(x,y,w,h);
  if(prompt){mono(ctx,'>_',x+16,y+h/2-14,26,M.green,{weight:700});}ctx.restore();
}
function dottedRect(ctx,x,y,w,h,step=9,color=M.grey,alpha=1){
  ctx.save();ctx.globalAlpha*=alpha;ctx.fillStyle=color;
  for(let i=0;i<=w;i+=step){ctx.fillRect(x+i-1,y-1,2.4,2.4);ctx.fillRect(x+i-1,y+h-1,2.4,2.4);}
  for(let j=step;j<h;j+=step){ctx.fillRect(x-1,y+j-1,2.4,2.4);ctx.fillRect(x+w-1,y+j-1,2.4,2.4);}ctx.restore();
}

// ---------- voice ----------
// Dotted waveform: columns of small dots, gaussian envelope, blue with a green core. width = full span.
function waveDots(ctx,cx,cy,width,amp,t,alpha=1,col=14){
  if(width<2)return;ctx.save();ctx.globalAlpha*=alpha;const n=Math.max(1,Math.floor(width/col));
  for(let i=0;i<=n;i++){const x=cx-width/2+i*(width/n);const u=(x-cx)/(Math.max(width,60)/2);
    const env=Math.exp(-u*u*2.6);const h=amp*env*(0.55+0.45*Math.abs(Math.sin(t*5.1+i*1.7)))+6;
    const core=Math.abs(x-cx)<col*1.6;ctx.fillStyle=core?M.green:(Math.abs(u)<0.45?'#8FC6F0':M.blue);
    for(let y=-h/2;y<=h/2;y+=8)ctx.fillRect(x-1.4,cy+y-1.4,2.8,2.8);}
  ctx.restore();
}

// ---------- points ----------
const _tp={};
function textPoints(s,font,step=6){const key=s+font+step;if(_tp[key])return _tp[key];
  const c=document.createElement('canvas');const x=c.getContext('2d');x.font=font;const w=Math.ceil(x.measureText(s).width)+8,h=Math.ceil(parseFloat(font.match(/(\d+)px/)[1])*1.4);
  c.width=w;c.height=h;const y=c.getContext('2d');y.font=font;y.textBaseline='top';y.fillStyle='#fff';y.fillText(s,4,4);
  const d=y.getImageData(0,0,w,h).data,P=[];for(let j=0;j<h;j+=step)for(let i=0;i<w;i+=step)if(d[(j*w+i)*4+3]>128)P.push([i-w/2,j-h/2]);
  return _tp[key]=P;}
function imagePoints(img,width,step=6){const key=img.src+width+step;if(_tp[key])return _tp[key];
  const h=Math.round(img.naturalHeight*width/img.naturalWidth);const c=document.createElement('canvas');c.width=width;c.height=h;const x=c.getContext('2d');x.drawImage(img,0,0,width,h);
  const d=x.getImageData(0,0,width,h).data,P=[];for(let j=0;j<h;j+=step)for(let i=0;i<width;i+=step)if(d[(j*width+i)*4+3]>128)P.push([i-width/2,j-h/2]);return _tp[key]=P;}
function spherePoints(n){const P=[];const g=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-2*(i+0.5)/n,r=Math.sqrt(1-y*y),a=g*i;P.push([Math.cos(a)*r,y,Math.sin(a)*r]);}return P;}

// ---------- image slots ----------
// Placeholder portrait (greyscale, cream-tinted) for slots that will hold real photos. block > 1 pixelates it.
const _slot={};
function portrait(seed,w,h){const k=seed+'|'+w+'|'+h;if(_slot[k])return _slot[k];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const R=rng(seed*97+3);
  const bg=60+R()*50;x.fillStyle=`rgb(${bg},${bg},${bg-4})`;x.fillRect(0,0,w,h);
  for(let i=0;i<5;i++){const v=40+R()*90;x.fillStyle=`rgba(${v},${v},${v},0.5)`;x.beginPath();x.arc(R()*w,R()*h*0.5,20+R()*60,0,7);x.fill();}
  const sk=150+R()*70,hc=R()<0.5?40:90+R()*80;x.fillStyle=`rgb(${hc},${hc},${hc})`;x.beginPath();x.ellipse(w/2,h*0.40,w*0.25,h*0.24,0,0,7);x.fill();
  x.fillStyle=`rgb(${sk},${sk},${sk-6})`;x.beginPath();x.ellipse(w/2,h*0.46,w*0.2,h*0.2,0,0,7);x.fill();
  const sh=50+R()*120;x.fillStyle=`rgb(${sh},${sh},${sh})`;x.beginPath();x.ellipse(w/2,h*1.02,w*0.46,h*0.32,0,0,7);x.fill();
  x.fillStyle='rgba(20,20,20,0.6)';x.fillRect(w/2-w*0.09,h*0.44,w*0.05,h*0.025);x.fillRect(w/2+w*0.04,h*0.44,w*0.05,h*0.025);
  return _slot[k]=c;}
function slot(ctx,seed,x,y,w,h,block=1,alpha=1){
  const src=portrait(seed,w,h);ctx.save();ctx.globalAlpha*=alpha;
  if(block<=1.5)ctx.drawImage(src,x,y);else{const b=Math.round(block);const sw=Math.max(1,Math.round(w/b)),sh=Math.max(1,Math.round(h/b));
    const t=slot._t||(slot._t=document.createElement('canvas'));t.width=sw;t.height=sh;const tx=t.getContext('2d');tx.imageSmoothingEnabled=true;tx.drawImage(src,0,0,sw,sh);
    ctx.imageSmoothingEnabled=false;ctx.drawImage(t,0,0,sw,sh,x,y,w,h);}
  ctx.restore();}

// ---------- page shell ----------
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});}
function mgFontsCSS(){return `@font-face{font-family:"MiSans";src:url(${TPL}misans-vf.ttf) format("truetype");font-weight:150 700;}
@font-face{font-family:"JBMono";src:url(${ASSET}_mg/jetbrains-mono-latin-400-normal.woff2) format("woff2");font-weight:400;}
@font-face{font-family:"JBMono";src:url(${ASSET}_mg/jetbrains-mono-latin-700-normal.woff2) format("woff2");font-weight:700;}`;}
// Boot a single-effect demo: one canvas, setT(t) draws FX[id] at t mod period.
function mgDemo(id,pre){
  const st=document.createElement('style');st.textContent=mgFontsCSS()+'html,body{margin:0;background:#000;width:1920px;height:1080px;overflow:hidden}canvas{position:absolute;left:0;top:0}';document.head.appendChild(st);
  const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;document.body.appendChild(cv);const ctx=cv.getContext('2d');
  Promise.all([document.fonts.load('700 40px MiSans').catch(()=>{}),document.fonts.load('400 40px JBMono').catch(()=>{}),document.fonts.load('700 40px JBMono').catch(()=>{})]).then(()=>document.fonts.ready).then(()=>pre?pre():null).then(()=>{
    window.setT=t=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.fillStyle=M.bg;ctx.fillRect(0,0,1920,1080);FX[id].draw(ctx,mod(t,FX[id].period));};
    setT(0);window.__ready=true;});
}
