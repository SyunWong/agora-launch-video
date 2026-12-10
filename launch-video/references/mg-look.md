# MG look: the terminal-native style

A second style next to the house look in `brand.md`. Use it for brand and launch films that speak to developers in their own language; the house look stays the default for recipe and product videos.

**Pick one look per video. Never mix them.** `brand.md`'s banned list applies to house-look videos only; this file is the rulebook for MG videos.

## The idea

The film reads like a developer's terminal: it says `hi`, builds an agent, and ships it to the world. Code syntax is the visual language, so the frame needs no decoration: `["hi-:)"]`, `Human -- <TO> -- [Agent]`, `client = Agora(...)`, `BUILT, </> HERE.`, `TO THE WORLD. [IN (REAL TIME.)]`.

## Colour

| Role | Value |
|---|---|
| Background | `#000000`, nothing else; no dot grid |
| Text | cream `#F5F1E8` (not pure white) |
| Blue (keywords, highlight blocks, the selected item) | `#62B0E7` |
| Green (carets, "done", the agent side, small accents) | `#4DCB90` |
| Secondary text, faded list items | `#8A8D93`; very faint guides `#3E4045` / `#1E1F22` |
| Logo | its own file colour `#099DFD` |

- Two accents only, blue and green. No gradients, no glow.
- Highlight = a solid block behind the word with the text in black (`<TO>`, `agora` in the URL, `.with_stt`).
- Photos are black and white.

## Type

| Use | Font |
|---|---|
| Section headlines (`INTERACTIVE LIVE STREAMING`, `BUILD COMPLETED`) | Pixel caps: MiSans Bold rasterised at size/11 and scaled up without smoothing (`pixText()` in `effects/_mg.js`) |
| Everything else: lines, code, lists, labels | JetBrains Mono 400/700 (`effects/_mg/`), uppercase for slogans |

- Small caps-style labels with wide tracking under headlines (`REAL-TIME ENGAGEMENT`).
- Italic is allowed for code values (`[Agent]`, `WORLD.`).

## Motion rules

1. **No hard cuts.** Every scene change is a morph: the last element of one scene breaks apart and becomes the first element of the next (photos → pixels → dots → waveform → brackets → window → typed line).
2. **Typing is the main rhythm.** Lines type with a caret (green bar after pixel headlines, cream block in mono). Typing outside an input is fine in this look.
3. **Brackets `[ ]` are the shared frame.** Waveforms, icons and end lines sit inside brackets; the same shape returns throughout.
4. **One focus per frame**, lots of black around it.
5. **Recurring line.** A phrase can return with a new meaning each time (`Human <TO> Human` → `Human <TO> Agent` → the grid of both).
6. **A small joke** in a list or code is welcome (`Mars(Beta)`).
7. **Cut to the music.** Big morphs land on the music's breaths.

## Story shape that worked (90 s)

| Time | Beat |
|---|---|
| 0–6 s | `hi` opening, "A Platform, For…" |
| 6–13 s | Past: live streaming, meetings, voice rooms, with customer logos as proof |
| 13–29 s | Now: voice assistants, physical AI, AI calling → `BUILD WHAT TALKS.with_you()` |
| 29–47 s | You build: a prompt → skills → CLI → code → BUILD COMPLETED |
| 48–65 s | Recipes: card wall "NEED IDEAS? TRY RECIPES." → pick one → four demos |
| 65–72 s | Community and partners, written as code objects |
| 72–89 s | World: city roller, globe, `AT ANY SCALE.`, `LET'S BUILD.`, logo |

## Effects

The `mg-*` effects in `effects/` (index: `effects.md`, MG look section) are built for this look on `_mg.js`. House-look effects can be used in an MG video only if they're restyled to this palette and type.
