# Input typing

Text types into a real-looking input (chat box or URL bar) with a blinking caret; a key phrase turns blue as it is typed; the send button presses and turns blue.

- **Suits:** the opening prompt ("Build a customer support voice agent…") and the end-card URL. It shows the viewer what they would do.
- **Not for:** headlines. Typing happens only inside an input; a headline appears in one piece.

## Breakdown

| Layer | Timing | Change | Easing |
|---|---|---|---|
| Headline and box arrive | 0.05–0.75 s / 0.35–1.0 s | opacity, y +22 / +26 → 0 | out |
| Typing | 0.95 → 2.65 s | characters revealed linearly; chars 8–24 wrapped in blue | linear |
| Caret | while typing solid, then blinks at 2.4 Hz | 2.5 px bar, Agora blue | step |
| Send press | 2.8–3.1 s | scale 1→0.9→1 | linear |
| Send turns blue | 2.9–3.2 s | white → Agora blue, arrow black → white | out |

End-card URL types in three bursts (8 chars, then 6, then 2) so it reads like a person typing, not a machine.

## Code

```js
const str='Build a customer support voice agent I can talk to in my browser.';
const tp=seg(t,0.95,2.65), n=Math.round(str.length*tp), a=8, b=24;   // a..b = blue phrase
let html=str.slice(0,Math.min(n,a))+(n>a?`<span class="blue">${str.slice(a,Math.min(n,b))}</span>`:'')+(n>b?str.slice(b,n):'');
const blink=tp<1||Math.floor(t*2.4)%2===0;
el.innerHTML=html+(t<2.95&&blink?'<span class="caret"></span>':'');
const pr=seg(t,2.8,2.92)-seg(t,2.95,3.1); send.style.transform=`scale(${1-0.1*Math.max(0,pr)})`;
const sent=eo(seg(t,2.9,3.2));   // lerp send background white → #099DFD

// URL in bursts
const n2=Math.round(8*seg(t,25.25,25.9)+6*seg(t,26.1,26.5)+2*seg(t,26.7,27.0));
```
