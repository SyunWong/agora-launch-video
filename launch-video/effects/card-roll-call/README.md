# Card roll call

Cards in a wall light up one at a time, exactly when the voiceover names them; on "and more" the rest light together.

- **Suits:** a VO that lists items from a set ("Customer support, voice shopping, food ordering, travel booking, and more").
- **Not for:** items that aren't spoken; more than about 5 named hits (it turns into a light show).

## Breakdown

| Layer | Timing | Change | Easing |
|---|---|---|---|
| Whole wall | 6.8→8.6 s, then 11.2→12.4 s | scale 1.06→1.0, then 1.0→0.965 | in-out |
| Each card arrives | staggered 0.06 s along the diagonal, 0.6 s each | opacity 0→base, y +20→0 | out |
| Named card hit | at the VO word (`hits[i]`), 0.35 s | opacity 0.42→1, lifts 6 px, blue highlight border on | out |
| "and more" | at `more`, 0.6 s, rest staggered 0.05 s | all cards to full opacity; named cards' highlight fades to 15% | out |

Unlit cards sit at 42% opacity so the lit one reads without any glow.

## Code

```js
const hits=[7.15,8.6,9.6,10.5]; const more=11.35;   // VO word times (from Whisper)
cards.forEach((c,i)=>{
  const st=6.85+((i%4)+Math.floor(i/4))*0.06; const p=eo(seg(t,st,st+0.6));
  const lit=i<4?eo(seg(t,hits[i],hits[i]+0.35)):0;
  const allP=eo(seg(t,more,more+0.6));
  const base=i<4?lerp(0.42,1,Math.max(lit,allP))
                :lerp(0.42,1,eo(seg(t,more+(i-4)*0.05,more+(i-4)*0.05+0.5)));
  c.style.opacity=p*base;
  c.style.transform=`translate3d(0,${(1-p)*20-lit*(1-allP)*6}px,0)`;
  c.querySelector('.hl').style.opacity=i<4?lit*(1-allP*0.85):0;   // .hl = blue border overlay
});
```

Get `hits` from the voiceover with Whisper word times (see `render.md`), never by ear.
