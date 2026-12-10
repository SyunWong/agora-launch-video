# card-fan (卡片扇开收拢)

Fanned three cards collapse into one, 0.5 s.

- **Status:** Recommended
- **Suits:** Options or plans as a hand of cards.

## Breakdown

- Fanned three cards collapse into one, 0.5 s
- The front card turns slightly in 3D
- They fan out again with overshoot
- Loop 4.8 s

## Code

`demo.html` (1920x1080, loop 4.8 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['card-fan'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
