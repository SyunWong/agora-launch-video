# Panel rise

A UI panel rises a short distance into place while scaling up slightly; its contents (messages, code lines, list items) then arrive in a quick stagger.

- **Suits:** any app panel, terminal or card coming on screen. The default entrance.
- **Not for:** headlines (they fade up in one piece, smaller move).

## Breakdown

| Layer | Timing | Change | Easing |
|---|---|---|---|
| Panel | 0.6–0.8 s | y +30→0, scale 0.985→1 | out |
| Messages | start 0.45 s after the panel, 0.8 s apart, 0.5 s each | opacity 0→1, y +14→0 | out |
| Code lines | 0.12 s apart, 0.4 s each | opacity 0→1 | out |
| Line highlight | 0.3 s in, held, 0.3 s out | background bar opacity | out |
| List items | 0.15 s apart | opacity, x −16→0 | out |

Small distances (14–30 px) and a scale no larger than 1.5% keep it calm. Nothing bounces.

## Code

```js
const pp=eo(seg(t,12.1,12.9));
panel.style.transform=`translate3d(0,${(1-pp)*30}px,0) scale(${lerp(0.985,1,pp)})`;
[['dm1',12.55],['dm2',13.35],['dm3',14.2]].forEach(([id,st])=>{
  const p=eo(seg(t,st,st+0.5)); $(id).style.opacity=p; $(id).style.transform=`translate3d(0,${(1-p)*14}px,0)`;});
lines.forEach((l,i)=>{l.style.opacity=eo(seg(t,12.7+i*0.12,13.1+i*0.12));});
```
