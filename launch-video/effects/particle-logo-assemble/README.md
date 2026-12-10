# Particle logo assemble

On the end card, dots drift in from a loose cloud and settle into a dot-matrix version of the Agora wordmark, left to right; then the solid logo wipes in over them, with a two-frame RGB split as it lands.

- **Suits:** the end card logo reveal, once per video.
- **Not for:** anywhere else. It's the only dot animation that survived review; background dots stay static.
- **Watch:** brand rules allow no shadows or effects on the logo. The RGB split lasts ~0.35 s.

## Breakdown

| Layer | Timing | Change | Easing |
|---|---|---|---|
| Particles fade in | 24.9–25.3 s | opacity 0→1 | out |
| Converge | each particle from 25.1 + 0.6·d to 25.65 + 0.6·d (d = x position + small random) | from a wide ellipse to its wordmark point; wobble shrinks to 0; radius 2.0→2.9 | in-out |
| Colour | with convergence | accent → blue | — |
| Solid logo wipe | 25.85–26.25 s | `clip-path: inset(0 X% 0 0)` 100→0; particles fade out | in-out |
| RGB split | 26.10–26.45 s | two `drop-shadow`s ±5 px, pink and cyan, then gone | linear |

## How the points are made

`LOGO_PTS` is a list of normalised (u, v) points sampled from the logo PNG on a grid (alpha > 0.5). Particles start on a seeded random ellipse around the logo centre so every render is identical:

```js
let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
PART=LOGO_PTS.map(([u,v])=>{const a=rnd()*6.283, r=120+rnd()*360;
  return {tx:LX+u*LW, ty:LY+v*LH, sx:960+Math.cos(a)*r*1.6, sy:LCY+Math.sin(a)*r*0.55, d:u*0.28+rnd()*0.08};});
```

Set `LH` from the logo file's real aspect (`LW*309/900` for the current file). Full code: block `/* H */` in the template.
