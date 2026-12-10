// UI helpers for effects learned on 2026-12-03 (batch 2). Load after _core.js.
// App screens are placeholder panels; in a real video they hold your screen recordings.
function rnd(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function card(p,x,y,w,h,r=28,bg=C.panel,css=''){return abs(p,`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;background:${bg};border:1.5px solid ${C.line2};box-sizing:border-box;overflow:hidden;`+css);}
function bar(p,x,y,w,h=14,c='#262626',css=''){return abs(p,`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${h/2}px;background:${c};`+css);}
function label(p,x,y,s,size=28,w=520,c=C.w,font=SANS,css=''){return abs(p,txt(size,w,c,font)+`left:${x}px;top:${y}px;`+css,s);}
function phone(p,w=520,h=1060){const f=abs(p,`left:0;top:0;width:${w}px;height:${h}px;border-radius:${w*0.15}px;background:#000;border:10px solid #262626;box-sizing:border-box;overflow:hidden`);
  const sc=abs(f,`left:0;top:0;width:100%;height:100%;background:${C.panel}`);abs(f,`left:${w/2-70}px;top:22px;width:140px;height:40px;border-radius:20px;background:#000`);
  label(sc,48,30,'9:41',26,700);return {f,sc,w,h};}
function cursorEl(p){return abs(p,'left:0;top:0;z-index:50',CURSOR);}
function path(t,P){let x=P[0][1],y=P[0][2];for(let i=0;i<P.length-1;i++){const [a,x1,y1]=P[i],[b,x2,y2]=P[i+1];if(t>=a&&t<=b){const k=eio(seg(t,a,b));x=lerp(x1,x2,k);y=lerp(y1,y2,k);return [x,y];}}if(t>P[P.length-1][0])return [P[P.length-1][1],P[P.length-1][2]];return [x,y];}
function svgBox(p,css,w,h,inner){const d=abs(p,css);d.innerHTML=`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${inner}</svg>`;return d.firstChild;}
function typed(e,s,n){e.textContent=s.slice(0,clamp(Math.floor(n),0,s.length));}
function appWindow(p,w=1600,h=900){const win=card(p,0,0,w,h,32);const side=abs(win,`left:0;top:0;width:${w*0.2}px;height:100%;border-right:1.5px solid ${C.line2}`);
  tile(side,56,'mic','left:28px;top:28px');['Agents','Calls','Recipes','Logs'].forEach((s,i)=>label(side,32,120+i*64,s,26,520,i?C.g2:C.w));
  const main=abs(win,`left:${w*0.2}px;top:0;right:0;bottom:0`);label(main,48,40,'Support agent',40,700);
  for(let i=0;i<4;i++){const r=card(main,48,130+i*150,w*0.8-96,120,20,'#141414');bar(r,32,34,260,16,'#333');bar(r,32,70,420,12);}
  return {win,main,w,h};}

const FX2=FX;
