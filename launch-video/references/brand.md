# Brand: the 2027 house look

This is the default look; `mg-look.md` is the second one. The banned list below applies to house-look videos only. Reference: `templates/recipes-v21/`.

The target: a current Silicon Valley developer company that is still clearly Agora. Calm, flat, confident.

## Colour

| Role | Value |
|---|---|
| Background | `#000000` |
| Panels, cards, chips | flat `#0F0F0F`, 1–1.5 px border `#1F1F1F`–`#262626` |
| Text | `#FFFFFF` headlines, neutral greys for secondary (`#B3B3B3`, `#8F8F8F`, `#5E5E5E`) |
| Agora blue (emphasis, active states, links) | `#099DFD`, the logo's blue. Keep it one variable. |
| Accent (ticks, the recipe part of a command, progress) | `#A0FAFF`, sparingly |

- **No gradients.** Not on text, panels, icon tiles or buttons.
- Emphasis is a solid colour change on one word or element.
- Greys are neutral, not teal-tinted.
- macOS window dots in a terminal are grey, not red/yellow/green.

## Type

| Use | Font | Weight |
|---|---|---|
| Headlines, panel titles, card names | MiSans Latin | Bold (700 on the variable font) |
| Body, chips, captions | MiSans Latin | Demibold (520) |
| Code, terminal commands, URLs, small caps labels (BUDGET, SETUP) | JetBrains Mono (or SF Mono) | Regular |

- Medium is too thin for promo video; use Bold headlines.
- Mono text is wider than MiSans. Check that commands and URLs still fit; shrink by a few px rather than move anything.
- After any font change, search the whole file for leftover font-family declarations.

## Texture

One even, static grey dot grid over the whole frame:

```
24 px grid, dot radius 1.2 px, rgba(179,179,179,0.09), never moves
```

It is there so pure black doesn't feel thin. It should be barely noticeable.

- No bright patches, no waves, no blue or white highlights in the background. Obvious texture is tiring and makes the frame busy.
- Dots are never used for guidance or emphasis (no trails, outlines, underlines, ripples made of dots).
- No flow fields, no particle sphere, no sound-wave dots in the background.

## Guidance and emphasis

The element itself changes state: a card's border and icon tile turn blue as the voiceover names it, a send button turns blue when pressed, checklist items pop in and tick in order, a number counts up with its ring. Design each interaction from what the shot is saying (the card wall lights in VO order because the VO is a roll call). Never a big expanding circle.

**Highlight blocks** (a solid block behind a word, text in black): centre the ink, not the line box. Measure the glyphs' real top and bottom (ascenders and descenders included, e.g. the g in "agent", the y in "yours.") and give equal space above and below. A block sized by line-height leaves MiSans text sitting on the bottom edge with empty space on top. In V23 the block is an absolutely positioned `<i>` behind the text with measured top/bottom offsets, so the text stays on the line's baseline.

## Layout

- The Agora logo sits fixed top-left (left 74 px, top 52 px, 100 px wide) and never moves. It fades out on the end card, which carries the large logo.
- One Agora logo per frame. App panels use a rounded icon tile in their title bar.
- Headlines don't fill the frame; type has room around it.
- Opening that worked: headline in one piece above a chat box; the prompt types inside the box; attach, Agora Skills and Agora CLI chips; send button turns blue. Typing only happens inside an input.
- Chip clouds cluster around the headline in two rings within about 70% of the frame.
- Captions sit in a rounded pill at y 934. Drop the caption when the on-screen headline is the spoken line.
- Subtitle wording: "from Agora Recipes", not "by".

## Banned (tried and rejected)

- Gradients of any kind; aura, northern-lights or glow backgrounds
- Particle spheres; flow-field or wave dot backgrounds; bright or blue dot patches
- Dot-based guidance; big expanding circles or ripples
- Thin headlines (MiSans Medium or lighter); very large headlines that fill the frame
- Pure white-and-blue (older internet company look); rainbow or multi-hue colour; saturated colour blocks
- Film grain, glossy 3D orbs, glowing "cinematic" terminals
- Serif headlines, italic emphasis
- Pixel-art styling; thin vertical waveform bars; planet-arc end card
- "Title on top, small box in the middle" slides
- Corner labels, page numbers, small info text in frame corners
- A light sweep or wipe across the frame at scene changes
- Headlines revealed word by word; typing outside an input
- Chips spread to the frame edges
