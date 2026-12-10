# Count-up ring

A number counts from 0 to its value while a thin ring closes around it, finishing exactly when the last related step lands.

- **Suits:** a number tied to a spoken claim ("about 10 minutes"), paired with a process like `checklist-pop`.
- **Not for:** internal metrics without a public method (see Layer 2 in `SKILL.md`).

## Breakdown

| Layer | Timing | Change | Easing |
|---|---|---|---|
| Number | 19.9 → 22.6 s | `Math.round(10*p)` | in-out |
| Ring | same | SVG `stroke-dashoffset` from full circumference to 0 | in-out |

The ring ends on the same frame as the last checklist item (22.2 s pop, fill done by ~22.5 s).

Fix the number block's width (or use tabular figures) so it doesn't shift sideways when it goes from one digit to two.

## Code

```js
const rp=eio(seg(t,19.9,22.6));
$('fMin').textContent=Math.round(10*rp);
$('fRing').setAttribute('stroke-dashoffset',(157.08*(1-rp)).toFixed(2));  // 2πr for r=25
```
