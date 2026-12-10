// Helpers for effects learned on 2026-12-03 (batch 3). Load after _core.js and _ui.js.
const FX3={};
const LOGO=()=>window.LOGO_SRC||'../../templates/recipes-v21/agora_logo.png';
const sq=(e,x,y,w,h,bg,r=0,css='')=>abs(e,`left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};border-radius:${r}px;`+css);
const ALERT=c=>`<svg width="100%" height="100%" viewBox="0 0 24 24"><path d="M12 3L2 20h20z" fill="${c}"/><path d="M12 9v5M12 16.5v.5" stroke="#000" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const PAL=[C.blue,C.cyan,'#8F8F8F','#B3B3B3','#5E5E5E'];
function scene(p,n,i){const s=abs(p,'inset:0');const bgc=['#0F0F0F','#14283A','#1A1A1A','#0A1A26'][i%4];sq(s,0,0,1920,1080,bgc);
  label(s,0,500,n,96,700,i%2?C.cyan:C.w,SANS,'width:1920px;text-align:center');return s;}

