# Checklist pop

Checklist items pop up one by one; as each lands, its tick circle fills, swells briefly and gives off a short soft glow, then settles.

- **Suits:** steps completing in order (project created → dependencies installed → credentials written → agent running), paced to a VO line about speed or setup.
- **Not for:** more than about 5 items; static feature lists (use plain text).

## Breakdown

| Layer | Timing (per item, `ct[i]`) | Change | Easing |
|---|---|---|---|
| Item arrives | ct−0.18 → ct+0.12 | opacity 0→1, y +14→0, scale 0.94→1 | out |
| Tick fills | ct → ct+0.25 | circle fill transparent→accent, border grey→accent | out |
| Flash | up over 0.08 s, down over 0.52 s | tick scale ×1.35 and a soft accent shadow, then back | linear up, linear down |
| Label | when fill passes 50% | grey → white | step |

Items 0.6 s apart. In V21 the accent is #A0FAFF and the tick stroke is black.

## Code

```js
const ct=[20.4,21.0,21.6,22.2];
checks.forEach((c,i)=>{
  const pin=eo(seg(t,ct[i]-0.18,ct[i]+0.12)), p=eo(seg(t,ct[i],ct[i]+0.25));
  const fl=seg(t,ct[i],ct[i]+0.08)*(1-seg(t,ct[i]+0.08,ct[i]+0.6));
  c.style.opacity=pin; c.style.transform=`translate3d(0,${(1-pin)*14}px,0) scale(${lerp(0.94,1,pin)})`;
  const bx=c.querySelector('.bx');
  bx.style.background=p>0?`rgba(160,250,255,${p})`:'transparent';
  bx.style.borderColor=p>0.3?'#A0FAFF':'#3D3D3D';
  bx.style.transform=`scale(${1+0.35*fl})`;
  bx.style.boxShadow=fl>0.01?`0 0 ${22*fl}px ${6*fl}px rgba(160,250,255,${0.55*fl})`:'none';
  c.style.color=p>0.5?'#EBEBEB':'#9E9E9E';
});
```

The glow is the only glow allowed in the house look: small, on a tick, gone in half a second.
