---
name: launch-video
description: Use when making, storyboarding or revising a short promo video for an Agora product, Recipe or developer-tool launch (20 to 60 seconds, for X, LinkedIn or YouTube), or when asked for frames, a storyboard, a restyle, BGM or voiceover for one. Holds the 2027 house look, the frames-first process and the render and audio notes.
---

# Launch video

Every Agora DevX launch gets a short promo video. This skill keeps the look and the process so the next one doesn't start from zero.

`templates/recipes-v21/` is the reference build for the house look; `templates/recipes-v23/` is a later cut with more motion.

The rules are layered and apply in this order. A later layer never overrides an earlier one.

| Read | When |
|---|---|
| `references/brand.md` | Before drawing any frame. Colours, type, texture, what's banned. This is the rulebook for our videos. |
| `references/mg-look.md` | When the brief calls for the MG look (terminal-native style) instead of the house look. One look per video; `brand.md`'s bans apply to house-look videos only. |
| `references/effects.md` | When planning motion, or when adding a new effect. Index of approved effects in `effects/`. |
| `references/process.md` | Before starting, and whenever feedback comes in. The order of work and how to run review rounds. |
| `references/render.md` | Before animating or rendering. |
| `references/audio.md` | Before choosing BGM or voice, and when attaching audio. |

## Layer 1: inputs

Collect these before drawing anything. Ask only for what is missing.

- What is launching, and the launch blog or release note. Video copy comes from that text, not from new claims.
- Where it runs and how long. Default: 1920x1080, landscape, 30 to 60 seconds, English, X and LinkedIn.
- The Agora logo file (`templates/recipes-v21/agora_logo.png` is the current one, 900x309, #099DFD). Never redraw it.
- For a revision or sibling video: the previous version's **source zip and its MP4**. The source zip holds the picture only; the voiceover and music live in the MP4. Ask for both up front.
- Screen recordings come last. Leave clearly sized slots for them.

## Layer 2: truth

- No internal test numbers on screen unless the method is public. A recording with a visible timer carries the claim better.
- No Recipe count on screen.
- Any Recipe or scenario named on screen must be live on publish day. Check `https://recipes.agora.io/api/v1/recipes`, not the homepage.
- Prefer broadly relatable scenarios. Leave medical and recruitment scenarios out.
- Commands on screen are real. For a Recipe, take the `cli` object from `https://recipes.agora.io/api/v1/recipes/<slug>`: `agora init <name> --recipe <slug>`. Show one line when the voiceover says "one command".
- Prices in US dollars. Use official product names. No "first" or "only".
- QR codes are supplied files, used as-is. Never regenerate one or change its UTM. Scan it in the rendered video.

## Layer 3: process (summary; details in `references/process.md`)

1. **Content per frame first.** Decide what each frame says and shows, frame by frame, against the voiceover. Review as designed still frames, not a shot table.
2. **Animate only after every frame is approved.**
3. **Audio last:** BGM and voice (see `references/audio.md`), then mix and attach.
4. **Deliver** the MP4, the source zip, the stills sheet, and a list of recording slots.

Change one thing per round. When a direction is open, show variants side by side and recommend one. When asked about motion, show a short motion clip, not stills.

## Layer 4: structure

Recording-led. Real screen recordings carry the proof; a rebuilt app UI reads as fake. Designed motion is limited to the opening, transitions, catalog walls, annotation cards and the end card.

Starting shapes that worked:
- **Catalog video:** prompt in a chat box → "Popular use cases" chip cloud → card wall lit in VO order → two scenario panels → one command with checklist and ~10 min ring → "Make it yours." → end card (logo, URL bar, QR).
- **Single-Recipe video:** opening headline → highlights page right after it → recorded demos, each with its own headline → one command → end card. Headlines sell the scenario, not Agora.

Burn in captions wherever speech carries meaning; most views are muted.

## Final check

- [ ] Every name, command, scenario and QR verified against a live source
- [ ] No internal numbers, no Recipe count
- [ ] Nothing from the banned list in `references/brand.md`; no gradient anywhere
- [ ] Background texture barely visible and static
- [ ] Stills reviewed before the full render; old vs new compared at the same timestamps on a revision
- [ ] Audio attached and level-checked; captions on every spoken part
- [ ] Recording slots sized and listed with durations
