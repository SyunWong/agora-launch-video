# word-to-image (词里的图展开)

Inline image chip grows into a wide image card, 0.35 s ease-out, straightening from a turn.

- **Status:** Recommended
- **Suits:** A line whose key word is an image: the image opens out of the sentence.

## Breakdown

- Inline image chip grows into a wide image card, 0.35 s ease-out, straightening from a turn
- Words land around the card one by one
- The card tips away and folds back into the chip
- Loop 3.2 s

## Code

`demo.html` (1920x1080, loop 3.2 s) loads `../_core.js`, `../_ui.js`, `../_fx3.js` and `../_fx4.js`, and defines `FX4['word-to-image'] = {period, build(stage), set(state, t)}`. Copy the block and the helpers it uses into the video's `index.html`. Demo copy is placeholder.
