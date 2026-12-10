# keypad-amount (键盘输金额)

Keys light in turn as an amount builds, then it resets.

- **Status:** Recommended
- **Suits:** Entering a value.

## Breakdown

- Keys at 0.05, 0.3, 0.55 s
- Reset at 1.9 s; loop 2.39 s

## Code

`demo.html` (1920x1080, loop 2.39 s) loads `../_core.js`, `../_ui.js` and `../_fx3.js`, and defines `FX3['keypad-amount'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
