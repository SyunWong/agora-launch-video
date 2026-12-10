// Helpers for effects learned on 2026-12-03 (batch 4). Load after _core.js, _ui.js and _fx3.js.
// Batch 4 came from an illustration-heavy gallery: characters, posters, 3D props. Here they become
// flat panels, icon tiles and image slots in the house look. Image slots hold your real images or recordings.
const FX4={};
// A placeholder agent avatar: blue rounded tile with two eyes. Stands in for the reference's mascots.
function avatar(p,size,color=C.blue,css=''){const e=abs(p,`width:${size}px;height:${size}px;border-radius:${size*0.3}px;background:${color};`+css);
  const eyes=[0,1].map(i=>abs(e,`left:${size*(i?0.58:0.3)}px;top:${size*0.36}px;width:${size*0.12}px;height:${size*0.2}px;border-radius:${size*0.06}px;background:#000`));
  return {e,eyes,size};}
function blink(av,k,dx=0){av.eyes.forEach(y=>{y.style.transform=`translateX(${dx}px) scaleY(${Math.max(0.1,1-k)})`;});}
// An image slot: a flat panel with a quiet horizon composition. In a video it holds a real image.
function pic(p,x,y,w,h,seed=1,r=24,css=''){const R=rnd(seed);const c=card(p,x,y,w,h,r,'#141414',css);
  const hy=h*(0.55+R()*0.15);sq(c,0,hy,w,h-hy,'#1F1F1F');
  svgBox(c,'left:0;top:0',w,h,`<path d="M0 ${hy} L${w*0.25} ${hy-h*0.18} L${w*0.45} ${hy-h*0.05} L${w*0.7} ${hy-h*0.25} L${w} ${hy-h*0.08} L${w} ${hy} Z" fill="#262626"/>`);
  const sr=Math.min(w,h)*0.09;abs(c,`left:${w*(0.62+R()*0.2)}px;top:${hy-h*0.42}px;width:${sr*2}px;height:${sr*2}px;border-radius:50%;background:${R()>0.5?C.blue:C.cyan}`);
  return c;}
// Smooth closed blob path (Catmull-Rom through n wobbling points).
function blobD(cx,cy,r,seed,t=0,amp=0.18,n=9){const R=rnd(seed);const ph=[...Array(n)].map(()=>R()*6.28),fr=[...Array(n)].map(()=>0.6+R()*0.8);
  const P=[...Array(n)].map((_,i)=>{const a=i/n*Math.PI*2;const rr=r*(1+amp*Math.sin(t*fr[i]*2+ph[i]));return [cx+Math.cos(a)*rr,cy+Math.sin(a)*rr];});
  let d=`M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];
    d+=` C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;}
  return d+'Z';}
// Text that types over time: n characters at cps from t0.
function typeAt(e,s,t,t0,cps=22){typed(e,s,(t-t0)*cps);}
function caretEl(p,h,c=C.blue){return abs(p,`width:4px;height:${h}px;background:${c};border-radius:2px`);}
// Flat stage walls (replace the reference's lit corner beams): two dark trapezoids that frame the centre.
function walls(p){return svgBox(p,'left:0;top:0',1920,1080,`<path d="M0 0 L520 0 L760 1080 L0 1080Z" fill="#0A0A0A" stroke="#1F1F1F" stroke-width="2"/><path d="M1920 0 L1400 0 L1160 1080 L1920 1080Z" fill="#0A0A0A" stroke="#1F1F1F" stroke-width="2"/>`);}
// A list row like an app library row: icon tile, title, meta, count.
function libRow(p,x,y,w,title,meta,count,h=110){const r=card(p,x,y,w,h,18,'#121212');tile(r,64,'chat',`left:22px;top:${(h-64)/2}px`);
  label(r,110,h/2-30,title,30,700);label(r,110,h/2+12,meta,22,520,C.g3);label(r,w-200,h/2-14,count,26,520,C.cyan,MONO);return r;}
const ICONS=['mic','cam','chat','wave','bolt','phone','check','play','vol','next'];
