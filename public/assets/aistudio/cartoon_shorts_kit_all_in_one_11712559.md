# Cartoon Shorts Kit — Complete All-in-One Skill & Codebase (AI Studio Edition)

<ai_studio_instructions>
This single file contains the ENTIRE `cartoon-shorts-kit` skill, all reference manuals, the complete `kit/` Three.js + Remotion codebase, audio pipeline, quality checkers, and the full `examples/pirate_ship/` reference project.

**How to use this file in Google AI Studio:**
1. Every file from the original repository is embedded below inside `<file path="...">...</file>` tags.
2. Whenever `SKILL.md` or another guide refers to reading a file (e.g., `references/script.md`, `kit/character/build.ts`, `examples/pirate_ship/acting.ts`), look up the corresponding `<file path="...">` block directly inside this document.
3. Follow all creative, technical, camera, lighting, acting, and audio rules defined in `SKILL.md` and `references/`.
4. Note: `package-lock.json` and the binary preview image `docs/example_still.jpg` were omitted to keep this file clean and token-efficient.
</ai_studio_instructions>

## Table of Contents
- **CORE SKILL & PROJECT CONFIG**
  - `SKILL.md`
  - `README.md`
  - `package.json`
  - `tsconfig.json`
- **REFERENCE GUIDES (Rules, Acting, Camera, Look, Script, Sound, Known Errors)**
  - `references/acting_and_poses.md`
  - `references/camera_and_cuts.md`
  - `references/character_sheet.md`
  - `references/character_techniques.md`
  - `references/known_errors.md`
  - `references/look_and_light.md`
  - `references/production_sheet.md`
  - `references/script.md`
  - `references/sound_and_subtitles.md`
- **CORE KIT LIBRARY (Three.js + Remotion Character, World, Lighting, Cloth, Ink, Sea)**
  - `kit/builder.ts`
  - `kit/character/Character3.tsx`
  - `kit/character/build.ts`
  - `kit/character/debug.ts`
  - `kit/character/hats.ts`
  - `kit/character/loose_eyes.ts`
  - `kit/character/motion.ts`
  - `kit/character/paint.ts`
  - `kit/character/props3.ts`
  - `kit/character/skeleton.ts`
  - `kit/cloth.ts`
  - `kit/ink.ts`
  - `kit/light.ts`
  - `kit/materials.ts`
  - `kit/painted_wood.ts`
  - `kit/rope.ts`
  - `kit/sea.ts`
- **QUALITY CHECKERS (Camera, Contacts, Flaw Scan, Hit Scan)**
  - `checkers/cam_dump.cjs`
  - `checkers/camera_check.ts`
  - `checkers/contacts.ts`
  - `checkers/flaw_scan.py`
  - `checkers/hit_scan.py`
- **AUDIO PIPELINE (Loudness, SFX, Sound Mix, Voice Prep)**
  - `audio/loudness.py`
  - `audio/sfxlib.py`
  - `audio/sound.py`
  - `audio/voice_prep.py`
- **UTILITY SCRIPTS**
  - `scripts/fetch_assets.mjs`
- **COMPLETE REFERENCE EXAMPLE (Pirate Ship)**
  - `examples/pirate_ship/PirateShip.tsx`
  - `examples/pirate_ship/README.md`
  - `examples/pirate_ship/Root.tsx`
  - `examples/pirate_ship/acting.ts`
  - `examples/pirate_ship/cast.ts`
  - `examples/pirate_ship/checks.ts`
  - `examples/pirate_ship/flaw_meta.json`
  - `examples/pirate_ship/index.ts`
  - `examples/pirate_ship/layout.ts`
  - `examples/pirate_ship/lights.ts`
  - `examples/pirate_ship/props.ts`
  - `examples/pirate_ship/ship.ts`
  - `examples/pirate_ship/world.ts`
- **METADATA & LICENSES**
  - `CHANGELOG.md`
  - `LICENSE`
  - `LICENSE-mr-omi`
  - `NOTICE.md`


================================================================================
# SECTION: CORE SKILL & PROJECT CONFIG
================================================================================

<file path="SKILL.md">
```markdown
---
name: cartoon-shorts-kit
description: Make vertical 55-70 s story shorts (1080x1920, 30 fps) of flat 2D "card" characters inside a detailed painted 3D world, with narration, word-by-word subtitles, very quiet music and sound effects on the frame, rendered with three.js inside Remotion. Use it when the user asks for a cartoon short or vertical video with 2D characters in a 3D world, a history or science fable told as a short, an idea or a script for one, or says "use the cartoon shorts kit".
---

# Cartoon shorts: 2D card characters in a painted 3D world

The short is a small fable about something real: a hook that tells what someone did, one big exaggeration, an ending that
loops into the first frame. The characters are flat cards (the face always looks at the camera) with a 3D skeleton under them;
the world is built in code with three.js and turned into video by Remotion, frame by frame.

**Be honest with the user.** This is not a magic button. The first short made with this kit will look like the example scene,
not like a channel's thirtieth video. The checkers only WARN: they measure and say PASS or FAIL, they never fix anything.
If something fails, show the failing line and the number; never invent a fix you have not tested.

## Working rules (they save usage and rounds)
1. Read only the reference for the step you are in. Never read the whole kit or the same file twice.
2. Files over ~300 lines: `grep -n` and line ranges, never the whole file.
3. Do not rewrite `kit/`. Copy `examples/pirate_ship/` to `shorts/<name>/` inside the working copy (same depth, so the
   `../../kit/` imports keep working) and change only your video's files. If the character system itself needs a change,
   explain it and ask first.
4. Never open a frame at full resolution: make a contact sheet ~800 px wide and look at it once; crop only the detail you judge.
5. Measure before looking: run the checkers first; look at the image when a number fails or for the final review.
6. Logs go to a file; show only `tail -5` plus `grep -iE "error|warn"`. Nothing that prints more than ~40 lines.
7. Tests at 540x960 (`--scale=0.5`). One final render per language.
8. One review pass at the end, no QA loops. Fix what is serious, re-render only if needed, deliver.
9. The only plan document is the production sheet (`references/production_sheet.md`).

## One builds, one judges · notes become tests
- **Never judge your own work.** After each piece (the set still, each block of shots, the final cut), a separate reviewer
  looks at it: a subagent with a fresh context in Claude Code, or a second model if the user has one. It compares the
  picture with the spec, the production sheet and the measured targets in `references/`, and sends back ONE list of fixes.
  The builder fixes that list; at most two rounds per piece.
- **Every note from the user becomes a test.** Write it as a numbered rule in `shorts/<name>/RULES.md` and, wherever it can
  be measured, as a check in that short's `checks.ts` that prints PASS or FAIL. Run every check before you call anything
  finished, and never say "done" on a FAIL.

## The four stops with the user (and no more)
1. **Idea** (end of step 1). 2. **Script + voice** (end of step 1): the user approves the script and records the voice.
3. **The set still** (end of step 3): one still of the set, approved before anything is animated.
4. **The final video** (step 8).
Between stops, decide with the references and keep going.

## What is in the folder
| Path | What for |
|---|---|
| `references/script.md` | idea recipe, script formula, the G checklist |
| `references/production_sheet.md` | one row per sentence: action, face, camera, transition |
| `references/look_and_light.md` | measured look targets, light per place, ink, set detail |
| `references/character_sheet.md` | the measured character: proportions in head widths, line, colour, shading, movement |
| `references/character_techniques.md` | face shade that follows the light, clothes on a cylinder, skeleton with planted feet |
| `references/acting_and_poses.md` | poses, faces, emotions, chain reactions, the big exaggeration |
| `references/camera_and_cuts.md` | lens, movement, hook, transitions, loop |
| `references/sound_and_subtitles.md` | voice, word timings, sound, subtitles, languages, delivery |
| `references/known_errors.md` | symptom → cause → fix |
| `kit/character/` | the character system (`build.ts`, `skeleton.ts`, `motion.ts`, `paint.ts`, `hats.ts`, `props3.ts`, `debug.ts`) |
| `kit/` | set toolkit: `light.ts`, `sea.ts`, `ink.ts`, `painted_wood.ts`, `materials.ts`, `builder.ts`, `rope.ts`, `cloth.ts` |
| `examples/pirate_ship/` | a complete 10 s shot to copy: set, lights, cast, acting, camera, checks |
| `checkers/` | `camera_check.ts`, `contacts.ts` (no render needed); `flaw_scan.py`, `hit_scan.py`, `cam_dump.cjs` (on renders) |
| `audio/` | `voice_prep.py`, `sound.py`, `sfxlib.py`, `loudness.py` |

## The flow

### Step 0. Environment (always first)
- **Work in the user's working copy, never inside the skills folder.** The working copy is a folder with this kit's
  `package.json`, `kit/` and `examples/` (the README calls it `my-shorts`). If the current folder is not one, ask the user
  where to make it, copy this skill folder there (without `node_modules/`, `public/` and `out/`) and run the setup in it.
- Setup, once per working copy: `npm install`, `npm run fetch-assets` (free CC0 skies and one texture), `npm run typecheck`
  (must say nothing) and `npm run check` (must end in `RESULT: PASS`). On Windows PowerShell type `npm.cmd` / `npx.cmd`
  if `npm` is blocked ("running scripts is disabled").
- Each short lives in `shorts/<name>/` (a copy of `examples/pirate_ship/`). Its commands:
  `npx remotion studio shorts/<name>/index.ts`, and for its checks
  `npx esbuild shorts/<name>/checks.ts --bundle --platform=node --outfile=out/checks.cjs --log-level=error && node out/checks.cjs`.
- The first render downloads Remotion's browser (Chrome Headless Shell, ~125 MB) once. If it cannot: `npx remotion browser ensure`.
- Sound and video checks need Python 3 with `numpy scipy pillow` and `ffmpeg` on the PATH.
- If this environment cannot render (no Node, no browser), say so plainly: idea, script, production sheet and code can still be done here; the render runs on the user's computer.

### Step 1. Script → `references/script.md`
- Idea: a real mechanism with a spectacular or ridiculous side. Check every fact of "the truth" with a search; if a fact does not hold, drop it or change idea.
- Script: hook "He + past-tense verb", ~205-235 words, one big exaggeration, an ending that loops into the first frame. Count the G list with numbers before showing it.
- Mostly narrator: 0-4 short lines from characters, never a conversation.
- **Stops 1 and 2.** The user records or generates the voice; the kit does not make voices.
- `python audio/voice_prep.py take.mp3 --out voice_en.wav --lang en --text script.txt` gives the clean voice and `words.json`. The word times are the clock of everything: beats, mouths, sound effects, subtitles.

### Step 2. Production sheet → `references/production_sheet.md`
- One row per sentence: what the character does (one complete action), a face to camera in every beat, something happening every second, the camera move, the transition.

### Step 3. The set, with an approved still → `references/look_and_light.md`
- Write the set's level spec first: every part with its detail, materials, lights and living elements. Then build it complete, once. Never build a basic version to improve later.
- Build it from functions you can reuse (see `examples/pirate_ship/ship.ts`, `world.ts`, `props.ts`): `Builder`, `paintedWood`, `Ropes`, `cloth`, `inkOutline`, `Sea`.
- Light: one preset per time of day (`examples/pirate_ship/lights.ts`): a strong warm key with a crisp shadow, a blue fill, a painted sky over a free HDRI. Neutral tone mapping. Night is blue and bright, never black. Light comes from sources you can see.
- Put everything in `layout.ts` as numbers (marks, sizes, timing, camera): the scene and the checkers read the same numbers.
- Render ONE still at 540x960, look at it, then one at 1080. **Stop 3:** the user approves the still before anything moves.

### Step 4. The characters → `references/character_sheet.md`, `references/character_techniques.md`
- `cast.ts` is data only: a `Style3` (clothes in layers, hat or hair, at most one mark on the face) and a resting `Face`. 2-4 big saturated shapes per character; invented designs, never another series' characters.
- Unit: D = one head width. The characters hang from the set in a group scaled to `D_SCALE` (0.5 m per D in the example).
- Built in: face shade that follows the site light (`applySiteLight`), clothes painted on an invisible cylinder, a skeleton with two-bone IK and planted feet, staged face changes (`faceChange`).
- To see the skeleton: the `PirateShipSkeleton` composition, the `skeleton` prop, or `setSkeletonDebug(true)` from `kit/character/debug.ts`.

### Step 5. Animation → `references/acting_and_poses.md`
- A pose is a pure function of the frame (`examples/pirate_ship/acting.ts`): same frame in, same pose out.
- Tools: `stance()` (weight on one leg), `stepWalk()` (planted feet, 10.6 f per step), `talk()` (one mouth shape per syllable from the word times), `blinkAt()`, `faceChange()`, `ramp()`/`mix3()` for gestures.
- Every action: anticipation, strike, settle. Chain reactions: body, then head, then arm, then the object. Breathing and a blink every few seconds: nobody freezes.
- Hands on things: compute the contact point from the object's real shape (a function in `layout.ts`), never by eye.
- The big gag: silence, charge, hit, a wave, and the world reacting. The hero faces the camera; the people it hits are framed at their own height.

### Step 6. Camera → `references/camera_and_cuts.md`
- The camera is also a pure function of the frame (`shipCam` in `layout.ts`). On a moving object, define it in that object's local space.
- At most 10-12 cuts per short. Inside one place, travel instead of cutting. Moving in almost every frame, but slowly; slow pushes towards a face.
- Fisheye only on purpose (vertical field ≤ 112°); roll ≤ 18°.

### Step 7. Checkers, before any long render → `references/known_errors.md`
- `npm run check` measures the camera (cuts, still frames, roll, field, pace) and every contact (hand ≤ 1 cm from its object and never 3 mm inside, planted feet that do not slide, ≥ 3 cm of air between bodies and props). Fix the numbers and run it again until every line says PASS.
- Every character is placed in every section where its place is on screen. Nothing vanishes: it leaves, falls or flies out of frame. Anything laid over a surface sits ≥ 4 cm above it (or it flickers). Marks on faces are checked on 1080 crops.
- After a test render WITHOUT captions (they change on every word and would count as pops; see the `PirateShipNoCaptions`
  composition): `python checkers/flaw_scan.py video.mp4 outdir --meta flaw_meta.json` (flicker and pops). Look at every
  sheet; intended events (a blink, a step) go in the meta file as `planned`, like `examples/pirate_ship/flaw_meta.json`. If your scene logs collisions, `checkers/hit_scan.py` with `cam_dump.cjs` lists the ones the lens sees.

### Step 8. Render, sound and delivery → `references/sound_and_subtitles.md`
- First measure the cost: render 10 frames at 540x960, multiply, and tell the user the total before the full render.
- `npx remotion render <entry> <Composition> out/<name>_en.mp4 --crf=16 --gl=angle --concurrency=2 --timeout=120000 > logs/render.log 2>&1`
  (`--gl=angle` renders on the graphics card; without it the browser draws in software and a 3D scene can time out. On a
  computer without a graphics card use `--gl=swangle` and `--concurrency=1`.) Rendering in batches: start each batch 5 frames early and drop them (the first frames of each browser tab may come out with a different light).
- Keep one render without subtitles: another language is a new subtitle track over the same frames, never a new render.
- Sound: cue times come from the animation code (frame / 30), never typed by hand. `audio/sound.py` mixes the voice untouched, effects on their frames, music about 20 LU under the voice. Effects come from the user's own CC0 library (`audio/sfxlib.py`); no effect that sounds like a voice.
- One review pass: a contact sheet of the whole video, `flaw_scan.py`, the loop strip (last 12 frames + first 6), the loudness. Fix what is serious, once.
- **Stop 4:** hand over the files with a three-line summary: what passes and what does not, with numbers. Never publish or upload anything.

## Rules that are never broken
- Characters are 2D cards: the face always to camera, the body turns only around the vertical axis. Never a 3D volume puppet.
- Everything sharp (blur only towards the edges, and only sometimes). Varied colour, no sepia cast; no purple or dirty-pink cast on walls and skies.
- Word-by-word subtitles always on. No on-screen text except signs that belong to the world. No call to action.
- Music very low; no sound effect that sounds like a voice.
- What the user approved is not touched again. At most two rounds per piece, and only for serious faults.
- Study a style by measuring it; never copy another channel's scripts, characters, shots, frames, voices or sounds.
```
</file>

<file path="README.md">
````markdown
# cartoon-shorts-kit

A free kit for making vertical animated story shorts with Claude: flat 2D "card" characters inside a painted 3D world,
built in code with **three.js** and turned into video by **Remotion**.

It has four parts:
- **a skill** (`SKILL.md` + `references/`) that walks Claude through the whole short: script, production sheet, set, characters, animation, camera, review, checkers, render;
- **a character system** (`kit/character/`): a 3D skeleton with planted feet under a flat drawing, clothes that turn on an invisible cylinder, a face shade that follows the light, staged face changes, mouths from word timings;
- **an example scene** (`examples/pirate_ship/`): 10 seconds on the deck of a sloop at sea, two characters, one continuous camera;
- **checkers** (`checkers/`) that measure the camera and every contact and say PASS or FAIL, plus tools for sound (`audio/`).

![The example scene, frame 120 at 540x960](docs/example_still.jpg)

## What you need
- **Claude Code** on a paid Claude plan. A whole short uses a lot of usage: on smaller plans expect fewer shorts per week.
- **Node.js 18 or newer** (the kit was tested with Node 26) from https://nodejs.org. To check, open a terminal and type `node -v`.
- **About 1 GB of free disk** (dependencies ~300 MB, Remotion's browser ~300 MB once unpacked, assets 20 MB) and an internet connection for the setup.
- **A computer with 8 GB of RAM or more** (rendering the example used ~3 GB). A graphics card makes renders much faster;
  Remotion renders every frame in a headless browser. Tested on Windows 11; macOS and Linux should work but were not tested.
- **The voice is yours**: record it or use a voice tool you have the rights to. The kit has no voices, music or sound effects.
- Only for sound and the video checker: **Python 3.10+** with `pip install numpy scipy pillow` (optional: `soundfile`, `faster-whisper`) and **ffmpeg** on the PATH.

## Get it working in 3 steps (Claude Code)

### 1. Put the folder in your skills folder
Download the kit as a ZIP (on GitHub: the green **Code** button → **Download ZIP**) and unzip it.
GitHub names the folder `cartoon-shorts-kit-main`: **rename it to `cartoon-shorts-kit`**. Then move it into your skills folder
(create the `skills` folder if it does not exist):
- Windows: `%USERPROFILE%\.claude\skills\cartoon-shorts-kit\` (type it like that in the File Explorer address bar)
- macOS and Linux: `~/.claude/skills/cartoon-shorts-kit/`

Check: the file `SKILL.md` must be directly inside `cartoon-shorts-kit`, not one folder deeper.
(The `.claude` folder is hidden: on Windows type the path above in the File Explorer address bar; on a Mac press Cmd+Shift+. in Finder.)

Or do step 1 in a terminal, with the ZIP in your Downloads folder:
- Windows (PowerShell):
  ```
  Expand-Archive "$HOME\Downloads\cartoon-shorts-kit-main.zip" "$HOME\Downloads"
  New-Item -ItemType Directory -Force "$HOME\.claude\skills"
  Move-Item "$HOME\Downloads\cartoon-shorts-kit-main" "$HOME\.claude\skills\cartoon-shorts-kit"
  ```
- macOS and Linux (if Safari already unzipped it, skip the first line):
  ```
  unzip ~/Downloads/cartoon-shorts-kit-main.zip -d ~/Downloads
  mkdir -p ~/.claude/skills
  mv ~/Downloads/cartoon-shorts-kit-main ~/.claude/skills/cartoon-shorts-kit
  ```

### 2. Run the setup steps (once, about 2 minutes plus downloads)
The skills folder holds the instructions. You make your shorts in a **working copy** of the kit, here called `my-shorts`.
Open a terminal (Windows: **PowerShell**; Mac: **Terminal**) and paste these lines one by one.

**Windows (PowerShell).** Type `npm.cmd`, not `npm`: on a new PC PowerShell blocks `npm` ("running scripts is disabled").
```
Copy-Item -Recurse "$HOME\.claude\skills\cartoon-shorts-kit" "$HOME\my-shorts"
cd "$HOME\my-shorts"
npm.cmd install
npm.cmd run fetch-assets
npm.cmd run typecheck
npm.cmd run check
npm.cmd run still
```

**macOS and Linux (Terminal).**
```
cp -R ~/.claude/skills/cartoon-shorts-kit ~/my-shorts
cd ~/my-shorts
npm install
npm run fetch-assets
npm run typecheck
npm run check
npm run still
```

What each line does and what you should see:
| Command | What it does | What you see when it works |
|---|---|---|
| `install` | downloads the software the kit uses (~80 MB download, ~300 MB on disk, under a minute) | `added 278 packages`. Warnings about "vulnerabilities" or "install scripts" are normal: **do not** run `npm audit fix --force`, it changes the versions the kit was tested with. |
| `run fetch-assets` | downloads 6 free CC0 files from Poly Haven (~20 MB) into `public/` | six lines starting with `downloaded` |
| `run typecheck` | checks the code | two lines with the command and nothing else (= 0 errors) |
| `run check` | measures the example's camera and contacts | a list of checks and, last, `RESULT: PASS` |
| `run still` | renders one test frame. **The first time it also downloads Remotion's browser (~125 MB)**: let it finish | `out/test.png`: two cartoon sailors on a ship's deck at sea, with a caption |

Optional: `run render:test` renders the whole 10 s example at 540x960 to `out/test.mp4` (under a minute with a graphics
card), and `run studio` opens the example in your web browser, where you can scrub through it. The flicker checker for
videos is explained in `examples/pirate_ship/README.md`.

### 3. Ask for a short
Start Claude Code **in the `my-shorts` folder** (in the same terminal: `claude`) and ask:
*"Use the cartoon shorts kit to make a 60-second short about …"*.
Claude stops four times for your okay: the idea, the script (then you record the voice), one still of the set, and the
final video. Each short is built in its own folder, `shorts/<name>/`, and renders on your computer.

## If something goes wrong
| You see | Do this |
|---|---|
| `npm.ps1 cannot be loaded because running scripts is disabled` | Windows PowerShell: type `npm.cmd` instead of `npm` (and `npx.cmd` instead of `npx`). |
| `'node' is not recognized` / `command not found: npm` | Node.js is not installed, or the terminal was open before you installed it: install it and open a new terminal. |
| `ENOENT ... package.json` | You are not in `my-shorts`: run the `cd` line again. |
| `FAILED ... (download it by hand from ...)` in fetch-assets | Download that file by hand (table below) and run `fetch-assets` again: it skips the files you already have. |
| `npm run check` ends in `RESULT: FAIL` | Read the line marked FAIL: it names the frame and the number. In your own short, ask Claude to fix that number. |
| The first `still` seems stuck | It is downloading the browser (~125 MB). If it fails: `npx remotion browser ensure` (Windows: `npx.cmd remotion browser ensure`). |
| Yellow lines `THREE.WebGLRenderer: Texture marked for update but no image data found` | Harmless: a texture was asked for before its file finished loading. Ignore them. |
| `A delayRender() "skies and textures" was called but not cleared` or a WebGL / GPU error | The 3D scene could not use your graphics card. In `package.json`, change `--gl=angle` to `--gl=swangle` and `--concurrency=2` to `--concurrency=1` (it then draws with the processor, much slower: 30 test frames took ~65 s instead of a few seconds). |
| Claude does not use the kit | Check that `SKILL.md` is at `.claude/skills/cartoon-shorts-kit/SKILL.md` and say "use the cartoon shorts kit". |

## claude.ai (no Claude Code)
Make a ZIP of the skill folder **without** `node_modules/`, `public/` and `out/`, so that `SKILL.md` sits in the folder at the
top of the ZIP. In claude.ai open **Settings → Capabilities**, turn on code execution, and under **Skills** choose
**Upload skill** (menu names can change; look for "Skills"). There Claude can write the idea, the script, the production
sheet and the code, and run the checkers; the video itself still renders on your computer with the steps above.

## Folder structure
```
cartoon-shorts-kit/
├── SKILL.md                  the skill Claude follows, step by step
├── references/               measured rules per step (script, look, characters, acting, camera, sound, known errors)
├── kit/
│   ├── character/            skeleton.ts, build.ts, paint.ts, motion.ts, hats.ts, props3.ts, debug.ts, Character3.tsx
│   └── *.ts                  set toolkit: light, sea, ink, painted wood, materials, builder, rope, cloth
├── examples/pirate_ship/     layout.ts (numbers), cast.ts, acting.ts, ship.ts, props.ts, lights.ts, world.ts,
│                             PirateShip.tsx, Root.tsx, index.ts, checks.ts
├── checkers/                 camera_check.ts, contacts.ts, flaw_scan.py, hit_scan.py, cam_dump.cjs
├── audio/                    voice_prep.py, sound.py, sfxlib.py, loudness.py
├── scripts/fetch_assets.mjs  downloads the CC0 assets
├── docs/example_still.jpg    what `npm run still` should give you
├── package.json, package-lock.json, tsconfig.json
└── LICENSE, LICENSE-mr-omi, NOTICE.md
```
Your own shorts go in `shorts/<name>/` inside the working copy.

## Free assets (CC0, downloaded, not included)
`npm run fetch-assets` downloads them from Poly Haven (https://polyhaven.com, CC0). To get them by hand, open each page,
download the size shown and save it with the name in the last column:

| Asset | Page | Size | Save as |
|---|---|---|---|
| Rough Linen (diffuse, normal GL, roughness) | https://polyhaven.com/a/rough_linen | 1k JPG | `public/tex/rough_linen_col_1k.jpg`, `rough_linen_nor_1k.jpg`, `rough_linen_rough_1k.jpg` |
| Kloppenheim 06 (Pure Sky) | https://polyhaven.com/a/kloppenheim_06_puresky | 2k HDR | `public/sky/kloppenheim_06_puresky_2k.hdr` |
| Rogland Moonlit Night | https://polyhaven.com/a/rogland_moonlit_night | 2k HDR | `public/sky/rogland_moonlit_night_2k.hdr` |
| Spruit Sunrise | https://polyhaven.com/a/spruit_sunrise | 2k HDR | `public/sky/spruit_sunrise_2k.hdr` |

## Honest limits
- **It is not a one-click video maker.** Your first short will look like the example scene, not like a channel's thirtieth video. Quality comes from rounds: measure, fix, check.
- **The checkers warn, they do not fix.** They measure and print PASS or FAIL with a number; you (or Claude) change the numbers and run them again.
- The example is one 10 s shot, not a whole short. A short is many shots like it, cut to the voice.
- No voices, music or sound effects are included. Build your own CC0 sound library (`audio/sfxlib.py` indexes it).
- **No production layer yet:** there is no system for a whole short's shot list, transitions, beats or captions. The example has one shot; the cut-to-the-voice part is up to you (the references describe how, the code does not do it).
- **Outdoor, nautical sets only.** The example world is a ship at sea. There is no kit for interiors, city streets or crowds; you build those yourself.
- **Shadows are blobs.** Characters get soft contact shadows (a blob under the body, pushed away from the light, and one under each planted foot), not true silhouette shadows.
- Rendering uses your computer. Measured on a PC with an RTX 3060 Ti (8 GB), an i5-12400F and 16 GB of RAM: one test frame
  in ~25 s (most of it is preparing the code) and the 10 s example at 540x960 in ~25-30 s, using ~3 GB of RAM. Without the
  graphics card (`--gl=swangle --concurrency=1`) 30 frames took ~65 s, so the example takes several minutes. A full 60 s short at 1080x1920 with your own,
  bigger sets takes much longer: the skill renders 10 frames first and tells you the total before the full render.
- Characters, stories and designs must be your own. Study a style by measuring it; do not copy anyone's frames, characters or scripts.

## Credits
Started from Mr omi's free MIT skill **Claude Animated Shorts**; his licence is in `LICENSE-mr-omi`. Thank you!
Details, asset credits and the licences of the software it uses are in `NOTICE.md`. This kit is MIT (`LICENSE`).
````
</file>

<file path="package.json">
```json
{
  "name": "cartoon-shorts-kit",
  "version": "1.0.0",
  "private": true,
  "description": "2D card characters in a painted 3D world, rendered with three.js inside Remotion. A skill, a character kit, an example scene and checkers.",
  "license": "MIT",
  "type": "module",
  "scripts": {
    "fetch-assets": "node scripts/fetch_assets.mjs",
    "studio": "remotion studio examples/pirate_ship/index.ts",
    "still": "remotion still examples/pirate_ship/index.ts PirateShip out/test.png --frame=120 --scale=0.5 --gl=angle --timeout=120000",
    "render:test": "remotion render examples/pirate_ship/index.ts PirateShip out/test.mp4 --scale=0.5 --gl=angle --concurrency=2 --timeout=120000",
    "render:clean": "remotion render examples/pirate_ship/index.ts PirateShipNoCaptions out/clean.mp4 --scale=0.5 --gl=angle --concurrency=2 --timeout=120000",
    "render": "remotion render examples/pirate_ship/index.ts PirateShip out/pirate_ship.mp4 --gl=angle --concurrency=2 --timeout=120000",
    "check": "esbuild examples/pirate_ship/checks.ts --bundle --platform=node --outfile=out/checks.cjs --log-level=error && node out/checks.cjs",
    "typecheck": "tsc --noEmit -p tsconfig.json"
  },
  "dependencies": {
    "@react-three/fiber": "8.17.10",
    "@remotion/bundler": "4.0.539",
    "@remotion/cli": "4.0.539",
    "@remotion/renderer": "4.0.539",
    "@remotion/three": "4.0.539",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "remotion": "4.0.539",
    "three": "0.169.0"
  },
  "devDependencies": {
    "@types/node": "26.6.6",
    "@types/react": "19.3.0",
    "@types/three": "0.169.0",
    "esbuild": "0.28.1",
    "typescript": "7.0.2"
  }
}
```
</file>

<file path="tsconfig.json">
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["kit", "examples", "checkers", "shorts"]
}
```
</file>

================================================================================
# SECTION: REFERENCE GUIDES (Rules, Acting, Camera, Look, Script, Sound, Known Errors)
================================================================================

<file path="references/acting_and_poses.md">
```markdown
# Acting and poses

Purpose: the measured timing rules for poses, faces, emotions and contact with the world. f = frame at 30 fps; D = head width. If an older rule disagrees, this one wins.

## 1. The character
- A 2D card inside the 3D world; **never a volumetric 3D puppet**. Shapes and proportions: `character_sheet.md`.
- White bean head with plum ink; small black eyes with lids; thick brows that act; minimal mouth; no nose, iris or ears. Who is who comes from hat, hair, moustache or colour.
- **Face always to camera** with both eyes. Back view only for an instant while turning.
- Scale: character 1.5 m tall; door 1.1-1.2 × the character; table 0.45 ×; seat 0.30 ×.
- In wide shots the figure fills 25-50 % of the frame height; head centre at 45 % of the height (40 % in close-up); head width ~21 % of the frame width.

## 2. Poses (the rule that shows most)
- **In over 2-6 f, hold 7-14 f, back over 5-12 f.** No bounce, no overshoot on poses, no squash or stretch, no filler breathing.
- Tool hit: wind-up 3-6 f → hold at the top 7-10 f → down in 2 f → effect on contact ±1 f → ≥ 12 f still.
- Normal hit: 5-7 f of stillness, 2-3 f of action; the object moves before the body.
- The torso pivots 45-70°; the head turns 40-50 % of what the torso turns.
- Never two big gestures at once on one character (≥ 6 f between them). Whoever is not acting moves < 1 px/f.
- Hands always busy (object, hip, chest). Head tilt of 3-6° on the stressed word.
- Front ↔ back turn by substitution in ≤ 2 f, no profile. A 3/4 view is faked by sliding the features 20-25 % of D.
- Fall: the whole card rotates 17-30° per frame. Lying down = a drawn pose with the card still upright.
- **They rarely walk:** 2-4 walks per video, ≤ 36 f each, toward the camera or diagonal; 8-10 f cycle when in a hurry; feet planted (0 px of sliding).
- Every gesture illustrates or reacts to a word of the voice. 0 filler gestures.

## 3. Face and speech
- **The face changes in 1 f on the word** (±1 f of its start), no blending. Lead character: a new face every 12-25 f. Secondary characters: the same face for 60-110 f.
- Passing face: 2 f of closed eyes just before a big change (in half of the changes).
- Loose blink: about one every 15 s of face time, 2-4 f long. No frequent blinking.
- Looking around: the features slide ≤ 0.2 D and the head tilts 10-20°.
- Mouth moves only on quoted lines (0-5 per video): ~12 changes/s, open ≥ 55 % of the time, at 0..+1 f from the audio. Listeners keep the mouth closed.
- Minimum catalogue: ≥ 13 faces; a smug rest face; "O O" eyes 1-3 times; an optional ~10 f wink to camera by the lead.

## 4. Emotions and chain reactions
- 4-7 emotion hits per video (one every 8-12 s); 80 % of them with only face + pose + neighbours, no effect.
- **Chain reaction:** neighbours react +2-3 f after one another and +3-6 f after the one who shouts; a sweat drop at +8 f; one of them does not react (the joke).
- Anger in 3 steps: contempt 40 f → ring eyes 18 f → red mark (appears 3 f before the brows, lasts 35 f) + V brows + head pop of +8 % in 3-4 f. The face stays white.
- **The camera never shakes for emotions** (a push at most).
- Laugh: 3 poses of ~6 f; in a group, in different phases; escalation = one of them falls over.
- Back to normal in ≤ 9 f, or hidden by a cut.
- The world answers with a physical cause at +3..+15 f: something flies, an alarm rings, a hat goes up for 10-18 f and then rolls for ≥ 16 f.

## 5. The big exaggeration (one per video)
- It comes from a word of the script; its peak lands 0-3 f before that word.
- Shape: stillness 6-15 f → ignition 1-2 f → hold 20-54 f with no blink → back in 1 f with an anticlimax. Total 30-60 f.
- The ground reacts at 0-2 f (cracks into plates and sinks) and the sky at +8..+24 f. What breaks stays broken in the following shots.
- Character centred, low camera with a push. It never covers the face or the subtitle band.
- ≥ 4 s between two big exaggerations.

## 6. Integration in the world
- A shadow in the colour of the place (shadow/ground ratio: interior spot 0.24-0.48; sun 0.64-0.70). The reference uses the card's real silhouette; the kit approximates it with blob contact shadows (see `character_sheet.md`, Contact shadow), so a long low-sun shadow will not show the character's outline.
- The set covers the character in 3-6 shots per video (bars, furniture, glass).
- **Grip:** the hand on top of the 3D object, 0 px gap, thumb in front; the object casts a shadow. 4-9 hand-held objects per video.
- What is touched moves within ≤ 2 f. A hit = 1-2 f flash + a mark within ≤ 6 f + debris until the end of the shot.
- Nothing floats or passes through (hands, props, chairs). Seated: bottom on the seat, back on the backrest, feet on the floor. ≥ 0.3 m clearance from furniture.
- Extras: 2-6 per group shot, all facing front, changing every 9-18 f, reacting in 4-8 f; one pass per scene, never reappearing; ≤ 1.3 m/s.
- Dust only for big events, never on every step.

## 7. Where it goes in the kit
- Character shape, poses, faces and skeleton: `kit/character/`. Anchor every pose and face change to a word of `words_<lang>.json`.
- Before asking for a new face or gesture, search `kit/character/` for an existing one. Anything missing goes in the production sheet as "new" and is explained to the user; the character core is not rewritten.

## 8. Acting review (once, on the test render)
A strip of 8-12 consecutive frames of the key gesture, scaled to ~800 px wide. Look for: jumps, things popping in, linear moves, the whole body moving at once, sliding feet, hands passing through things.
```
</file>

<file path="references/camera_and_cuts.md">
```markdown
# Camera, cuts and transitions

Purpose: the measured lens, framing, camera-move and transition numbers of the target style. px/f at 1080 px width; f = frame at 30 fps.

## 1. Lens and framing
- **Rectilinear wide angle, camera close.** Vertical field of view base **87.7°**; fisheye 100-113° (1-3 shots, camera at 0.6-1.0 m, straight lines must not bend); tight 74°. Never below 70° unless chosen on purpose. In three.js the camera `fov` is already vertical: write it as is.
- **Everything sharp:** no depth of field, no motion blur (`look_and_light.md` §3).
- **Base shot:** camera at chest height, 0.6-0.75 × the character's height (≈ 0.9-1.1 m), tilted 0-15° down; ground fills 35-65 % of the frame with a story object in front.
- **Face to camera** at 45 % of the height; no eyes or mouth inside the subtitle band (67-75 % of the height).
- **Three scales per beat:** medium + full ≈ 47 % of the time, close-up 3-12 %, insert or object 25 %. Never 6 s with the same size and angle.
- **Scale jump:** person → object in macro → huge view. The story object measures 2-4 × the character in its shot.
- Low angle of 10-30° on whoever is in charge (camera at 0.3-0.5 × the character); high angle of 15-30° on the small one.
- Per 60 s: 1 point-of-view shot alternated with the face, ≥ 2 object macros, 1 top-down or cross-section (on the "You see" or on the mechanism), 1 shot through something (bars, window, magnifier), ≤ 1 Dutch angle.
- Foreground cut by the frame edge in ≥ 7 of every 10 shots (an object 0.3-1 m from the lens, 5-20 % of the frame). The foreground frames; it never sweeps across a face.

## 2. Movement
| Technique | Number | How |
|---|---|---|
| Continuous drift | still ≤ 8 % of the time (2-8 %); already moving on f0 | approach 8-10 % of the distance per second |
| Push | 25-45 per minute; 16-22 f; +13-25 % scale; in over 3-5 f, out over 5-7 f | move the camera, not the fov |
| Reveal pull-back | 1-3 in the first 6 s; scale ×0.55 to ×0.15 in 14-26 f, 10-20 f ease-out | two keys |
| Zoom hit | 1-6 per video; +14-26 % in 2-5 f, within ±1 f of the contact | anchored to the word |
| Shake | only on a physical impact, 1-3 per video, 3-14 f, one axis; **never for emotions** | impact effect |
| Whip pan | 1-5 per video, 3-17 f, sharp, inside the place; never to change place | fast yaw |
| Reaction hold | 1-4 per video, 12-31 f of still camera while the character changes every ≤ 8 f | two equal keys |
| Follow the object | 1-3 per video, object in the central third | aim at the object |

Rhythm: median shot 2.5-3.4 s (minimum 0.5 s); 10-18 transitions per minute; 17-30 framing changes per minute; first transition at 0.8-3.1 s.

## 3. Hook (0-3 s)
- f0 = lead character facing camera + object + verb, already moving; never an empty set.
- The hook's action is visible within ≤ 1.3 s, told in several images.
- **Another scale before f40** (the 2nd shot is usually an object macro or a huge view); 2-4 different views in the first 2.7 s.
- A close-up face with a clear emotion in the first second.
- On the start of the 2nd sentence, a pull-back that reveals the world.
- A sound hit on f0.

## 4. Transitions
Each video picks one family (cuts, cross-fades or trips) and keeps it. Transitions land on the word that opens the clause or names the new image (−2 to +8 f), never pinned to just any word.

| Transition | Number |
|---|---|
| Hard cut (the main one) | 7-15 per video; 63 % of them INSIDE the same place (reverse shot, insert, axial jump, POV ↔ face); the new shot enters already moving |
| Cross-fade (jump in time or light) | 6 f of blend (5-8); 13-16 f only if the voice says the time jump; 2-3 per video |
| Match cut / shape cross-fade | 6 f; the shapes match (plate → car wheel): same position and size in frame for both objects |
| Trip through a frame (window, door) | scale ×0.21 in 16 f; the camera crosses the frame centred (optional) |
| Screen that turns out to be a monitor | pull-back of 20-27 f (optional) |

Build each place at its own world offset (e.g. 200 m apart), so a change of place is a cut or a cross-fade, never a camera trip.

## 5. Loop
The last shot ends with the same subject, centre, size and camera speed as f0. Check it with a strip of the last 12 f + the first 6 (one ~800 px sheet) and the mean per-pixel difference between the last frame and f0.

## 6. Camera rules in code
- `fov` between 74 and 113 (base 87.7).
- Camera at chest height: `y = ground + 0.6..0.75 × height`. Eye height only for POV shots.
- The look target is interpolated as a direction when the subject changes and as a point while it holds.
- The camera never inside a mesh nor less than 8 cm above the ground; nothing shiny (garlands, branches) within 2 m of the lens: it makes huge blotches at the edge.

## 7. Check (once, on the plan, before rendering)
Count on the plan: % of still time (≤ 10 %), pushes per minute (25-45), transitions per minute (10-18), scales per beat (3), another scale before f40.
```
</file>

<file path="references/character_sheet.md">
```markdown
# Character sheet (measured target style)

Purpose: the measured numbers for drawing a 2D card character in the target style; the character code cites it as "sheet §N".

- **D** = width of the head skin (the white disc without the ink). Every size is in D.
- Measured on 1080x1920 video at 30 fps (every frame is a distinct drawing). f = frame.

## 1. Head
- **Shape:** a near-round white ball, height/width 0.85-0.98 (median 0.93), the same for every character. The outline is slightly irregular (§14).
- **Head vs standing height:** 3.1 D from the top of the headwear to the sole with the knees slightly bent; in general **3.3-3.6 heads**.
- **Neck:** **none.** The head sits on the torso and its ink ring is closed.
- **The head tilts with the torso:** in a gesture it leans about 20° together with the body.
- **It never turns:** always seen from the front, with both eyes.

## 2. Body (bean)
- **Shape:** a narrow capsule or bean that widens a little toward the bottom, with a round bottom.
- **Width:** 0.65-0.85 D (typical ~0.7 D). The head is 1.2-1.5 times wider than the torso.
- **Height:** chin to shirt hem **1.08 D**.
- **Lean with the action:**
  - Reaching gesture: the head travels **0.49 D**; the torso pivots about 20° on the hip (the hip stays put when seated).
  - Walking: the torso leans forward about 15°.
  - In action the torso pivot reaches 45-70°.
- **Deformation:** no squash, no stretch, no bounce. The bean only curves a little when it leans.

## 3. Line (ink)
- **Head outline:** 0.060 D (0.04-0.075); 1.5 times thicker at the bottom (chin); scales with the object.
- **Legs:** **0.055-0.063 D** (about 0.06 D).
- **Arms:** the same stroke as the legs, 0.05-0.07 D. Constant thickness along the stick; only the face features taper at their tips.
- **Colour:** median **#321D26** (aubergine black; measured range #14000E-#321D26). Never #000.

## 4. Arms and legs
- **Legs:**
  - length 1.05-1.4 D (1.05 D with bent knees; 1.2-1.4 D typical);
  - **never straight or parallel:** soft curves, slightly apart; at rest one is usually more bent than the other;
  - they start at the bottom of the bean, close together, 0.1-0.2 D from the centre.
- **Knee:** really bends. Walking, the back leg rises with the knee almost at hip height; seated, the knees make an angle.
- **Arms:** start at the upper side of the bean, no marked shoulder; curved sticks; the elbow reads as a tighter curve, never a sharp point; length to the hand about 1.1-1.5 D (a stretched arm reaches the object).
- **Feet:** the leg stroke ends in a **short hook** bent forward, ~0.15-0.25 D, with no separate shoe. Flat ink shoes of ~0.3 D are the same hook, a little thicker.

## 5. Hands
- **Shape:** **a dark ball** at the end of the stick, no fingers. To point, a single ink finger comes out.
- **Size:** 0.13-0.20 D.
- **Colour:** **#2E1415**, the same dark ink.
- **Grip:** the ball **rests on top of the handle** (bucket handle, pot handle, bat grip, a cup on a table); it does not wrap the object. The object is 3D and attached to the ball; the arm stick bends toward it.
- **Hands always busy:** a hand at rest ≤ 30 % of the time.

## 6. Face
- **Eyes:** black half-moons 0.18-0.21 × 0.10-0.15 D, no white, no highlight; 0.27-0.29 D between centres. Variants: "O O" of 0.25 D with a 0.04-0.07 D pupil; ^ ^; > <; dots.
- **Brows:** 0.16-0.21 × 0.05-0.08 D; the angle carries the emotion.
- **Mouth:** at 0.63-0.70 of the head height; closed 0.08-0.16 D; open with interior #5C2027, tongue #E69A9C and skin-coloured teeth with small lines. Speech uses **9 mouth shapes**, one per syllable, changing in 1 frame.
- **Repertoire:** annoyed (half-lidded eyes), > < with a "~" mouth, smug with one brow up, evil grin with teeth, "O O" behind glasses, scared "O O" with a whistle mouth, sweat drop, cross-eyed nervous, side smile, laugh ^ ^.
- **Face change, frame by frame:** talking with low lids → side smile with a head tilt → teeth → laugh ^ ^ with open mouth: about **8 f** with one in-between drawing. Phased alternative over 10 f: brows f1-f4, eyes inside a blink f3-f6, mouth f6-f8.
- **Feature offset inside the head:** facing front, the features' centre sits within 0.01-0.02 D of the head centre; walking in 3/4 it slides **0.04-0.11 D** toward where the character looks.
- **No nose, ears or wrinkles.** A moustache works as the nose.

## 7. Clothes and accessories
- **Few big shapes:** 2-4 pieces per character. Examples: sailor = striped shirt + polka-dot bandana; police officer = blue jacket, yellow belt, badge and cap; cowboy = brown vest, turquoise shirt, buckled belt, holster and hat.
- **Stripes:** about 0.18-0.22 D tall (about 5 coloured stripes on a 1.08 D torso); horizontal and **curved**, like rings on a cylinder seen slightly from above.
- **Ornaments:** few and medium-sized (star on a cap, badge, buckle, polka dots of ~0.04 D); short stitch lines on coats.
- **Painting:** flat base colour with a **soft side-to-side gradient**, a highlight band on the edge facing the light and the shadow on the other edge (table in §8). Few folds, 2-3 strokes each.
- **Turning:** the **body outline always faces the camera**; the clothes are wrapped on an invisible cylinder that turns; stripes, buttons, tie and pockets slide to one side and **compress near the edge**.
- **Camera orbit (about 60° in 37 f):** the bean silhouette does not change; lapels and belt slide from the side to the centre; the head stays front-on with both eyes; the hat is redrawn with the new tilt.
- **Hats and hair:** geometry with volume, 2-3 tones and a highlight streak.

## 8. Colour
Tones by luminance percentile inside the mask of the dominant colour, picked at full resolution.

| Piece | Shadow p5 / p20 | Base p50 | Highlight p95 | Saturation p50 |
|---|---|---|---|---|
| Skin, daylight | #EDE2EE / #F9F1F4 | #FEF9F6 | #FFF9F8 | 0.03 |
| Skin, interior | #E6DBE4 / #F1E7EC | #FBF6F1 | #FFF6F5 | 0.04 |
| Skin, backlit under a hat brim | #D3D7F1 | #D7DEF4 | #FDF8F5 | 0.12 |
| Skin, sunset | #8D3928 (p20) | #C48B8D | #DB9588 | 0.36 |
| Ink, legs and outline | — | #321D26 | — | — |
| Hand ball | — | #2E1415 | — | — |
| Red stripe | #E24726 (p20) | #E54826 | #ED4D2E | 0.83 |
| White stripe (red-striped shirt) | #F6E9E1 | #F9F0E7 | #FFFDFC | 0.07 |
| Blue stripe | #303E7D (p20) | #384786 | #3F4C8B | 0.58 |
| White stripe (blue-striped shirt) | #CCC3D5 / #DCD3DE | #F5ECE8 | #FFFBFF | 0.06 |
| Police uniform | #082869 (p5) | #164BA8 | #4079E9 | 0.87 |
| Turquoise shirt | #08818A (p20) | #0A97A3 | #2FBDC9 | 0.94 |
| Brown vest | #9C5E36 (p20) | #A56941 | #B27959 | 0.60 |
| Teal shirt | #0E7D78 (p20) | #0E857F | #199891 | 0.89 |
| Dark red coat | #341E24 (p20, with ink) | #8B2338 | #C2546A | 0.67 |

- **Skin:** almost pure white; the shadow is a **cool lilac** (#EDE2EE, #E6DBE4), never grey; the light of the place tints the whole skin (sunset #C48B8D).
- **Clothes vs background:** clothes have median saturation **0.58-0.94** and value 0.5-0.97; whole backgrounds measure saturation 0.16-0.62 and value 0.60-0.91. Clothes are **more saturated than the background** and use clean primaries (red, blue, turquoise).
- **Clothes range:** +10-40 levels from base to highlight; a blue uniform has the most volume (#082869 → #4079E9).
- p5 of the stripes touches the ink of the edge, hence p20 is given.

## 9. Shading
- **Face:**
  - continuous gradient of 3-8 levels, no cel bands; the shadow sits opposite the light and is lilac; no rim light on the face;
  - daylight skin goes from #FEF9F6 to #EDE2EE: only ~4 % of lightness at the shadow edge;
  - sunset: a side-to-side gradient from rgb(220,142,119) to rgb(253,162,131).
- **Body:** the same side gradient on the clothes plus a highlight band (table in §8). Light shafts and the shadows of the place pass over the character.
- **Contact shadow:** the target is a shadow on the ground that reads as cast; under the feet the shadow/ground brightness ratio is ≤ 0.75. **What the kit draws today:** a soft blob under the body, pushed away from the light (stretched when the light is low), plus a tighter blob under each planted foot (`kit/character/build.ts`). It is not a true silhouette shadow: the cards do not cast through the shadow map.

## 10. Rest pose
- **Never symmetric:** legs apart and curved, one more bent; torso slightly leaning; one hand holding an object (mug, bucket, bat) or on the hip. A hand at rest ≤ 30 % of the time.
- **"Doing nothing":** the picture never freezes. The character's crop is still in only 14-15 % of frames, and the smallest frame-to-frame change is 4.2 levels. Holds of 20-30 f only in reactions. The character who acts changes face every 12-25 f.

## 11. Movement
- **Walk** (3/4 side view, camera following):
  - **10.6 f per step**, so a 2-step cycle ≈ 21 f = 0.71 s;
  - **head bob ~0.18 D peak to peak**; the head drops when the foot lands and rises on the passing step;
  - **stride 1.07-1.25 D** between toe tips;
  - the back leg lifts with a high knee and the front leg falls almost straight;
  - arm swing: no data (§13).
- **Turn:** seen as a camera orbit, 37 f for about 60°; the clothes slide over the bean and the head stays front-on (§7).
- **Gesture with anticipation and return** (reaching for a table):
  - anticipation: the head drops 0.05 D in 3 f; the arm stretches over 3 f;
  - **lean of 0.49 D (~20°) in only 2 f**; hold 6 f;
  - **return in 3-4 f, overshooting ~0.14 D** past the rest pose, then settle.
  - Same shape as a hit: 7-10 f up, down in 2 f, ≥ 14 f still; a shake of ~6 % of the height in 4 f.
- **No stretching:** the character only leans and bends at knees and hips. Torso pivot: 20° in a gesture, 45-70° in action.
- **3D skeleton under the drawing:**
  - joints: hip (centre and both sides), chest, head, shoulders, elbows, hands, knees and feet; about 15 points, the head as a ring;
  - the skeleton moves in 3D;
  - **the feet stay planted where they step (no sliding)**;
  - knees and elbows bend like real joints;
  - the hands reach the real object;
  - the whole 2D drawing (bean, sticks, clothes, face, hat) is redrawn on top every frame.

## 12. Common mistakes against the target
Ordered by how much they show.

| # | What | Target | Typical first attempt | Effect |
|---|---|---|---|---|
| 1 | Arms and legs | curved, bent, asymmetric; back leg with a high knee | straight, rigid, parallel; symmetric A-pose | reads as a coat hanger from far away |
| 2 | Chin to sole | 2.15-2.6 D | 3.5 D | body and legs 40-60 % too long |
| 3 | Hands | dark ball #2E1415 of 0.13-0.2 D resting on the object | white circle of ~0.38 D, empty and hanging | 2-3 times too big and the opposite colour |
| 4 | Torso | bean of 0.65-0.85 D, narrow and curved, narrower than the head | block of ~1.1 D, as wide as the head | +30-60 % width; box shape |
| 5 | Rest pose | asymmetric and leaning, something in the hand | frontal, straight, arms hanging | no attitude |
| 6 | Clothes | 2-4 big saturated shapes (S 0.6-0.94), curved stripes of 0.2 D | many small pieces (sash, cross, buttons, seams, sandals); flat fill | small detail with no volume |
| 7 | Leg thickness | 0.055-0.065 D | 0.086 D | ~40 % too thick |
| 8 | Clothes shading | gradient and edge highlight (+10-40 levels) | flat fill; shadow only on the ground | looks like a sticker |
| 9 | Skin | white with lilac shadow, tinted by the place | neutral white with a grey crescent | not inside the light |
| 10 | Feet | short hook of the same stroke, or a flat ink shoe | separately drawn coloured sandals or boots | noise at the bottom |
| 11 | Face | clean: at most one mark; the archetype comes from hat and moustache; half-moon eyes | scars, stitches, monocle; other eye shapes | more detail, less expression |
| 12 | Head vs torso | head 1.2-1.5 times the torso | ≈ 1.0 times | loses the big-head bean look |
| 13 | Head line | 0.06 D | usually right (~0.057 D) | keep it |
| 14 | Movement | step of 10.6 f, bob of 0.18 D, lean in 2 f | cannot be judged on stills | check on video |

## 13. Not measured
- Arm swing while walking (the arms are hidden behind the body).
- A character turning on itself in consecutive frames (only camera orbits were found).
- The exact hand-ball size (it merges with the arm stick; hence the 0.13-0.20 D range).
- The vertical offset of the face features (the hat merges with the head disc).

## 14. Head outline
- The head is **not a perfect circle and not symmetric**: a slightly irregular, hand-drawn shape.
- Its outline has uneven thickness: **thicker on one side and at the chin, thinner on the other side.**
```
</file>

<file path="references/character_techniques.md">
```markdown
# Character techniques

Purpose: the techniques that make a flat 2D card character sit inside a lit 3D world, with numbers; they apply to the character code in `kit/character/`. Sizes in D = head width (see `character_sheet.md`).

## 1. Face and head: shading that follows the light
| Technique | Number | Rule |
|---|---|---|
| Pure white face | L* 100 by day | by day the face white never drops below L* 97 |
| Shadow on one side | measured: a crescent of 6-7 % of the face area, L* 81-84 (16-19 below the face), almost neutral, slightly blue (b* -2 to -7), width ≤ 6 % of D, hard edge | recommended softer version: crescent opposite the key light, 8-15 % of the area, 12-18 L* below, tinted by the sky, soft edge of 3-5 % of D |
| Thin bright edge on the lit side | 1-2 % of D | optional and subtle; the measured faces show none (`character_sheet.md` §9 wins on faces) |
| The shadow follows the light | moves when the character or the light turns | test: the same character under two light directions must shade differently |
| Clean face at night | "white and clean, never muddy grey" | at night L* ≥ 80, tinted by the colour of the nearest light |
| Ink | 4.1-5.4 % of D on the measured close-ups; sheet: 0.06 D | keep one constant outline |

## 2. Clothes and body: clothes on an invisible cylinder
| Technique | Number | Rule |
|---|---|---|
| Clothes wrapped on an invisible cylinder | stripes, buttons, tie and pockets slide and compress when the body turns; vest bands come out curved | a mark at angle φ on a body of radius R turned by θ: x = R·sin(φ + θ), width × cos(φ + θ), hidden when cos(φ + θ) < 0 |
| Same light as the scene | one side a little lighter, the other darker | tie the gradient to the real key-light direction of the shot |
| Soft highlight, edge light, folds | 2-3 strokes per fold | add the edge light on the lit side only |
| Received shadows | trees and roofs shade the character | the card receives the shadows of the set |
| Ground shadow | silhouette projected on the ground + contact shadow | always both |

## 3. 3D skeleton with planted feet
| Technique | Number | Rule |
|---|---|---|
| 3D skeleton under the drawing | hips, chest, head, knees, elbows, hands, feet | 3D points per joint; two-bone IK for knee and elbow |
| 2D redrawn every frame on the skeleton | — | limbs are drawn from the skeleton points every frame |
| Planted feet | 0 px of foot sliding | measure that the supporting foot does not move while it carries the weight |
| Knees and elbows that bend | walking legs are curved strokes, never straight | bend from the IK, never draw a straight leg |
| Pose catalogue | kneel, sit with bent knees, crouch, pick up, jump, fall, hammer | build poses on the skeleton, reuse them |
| Hands on real 3D objects | the hand reaches the 3D point of the object | solve the arm to the object's grip point, never fake it in 2D |

## 4. Hats, hair and expressions
| Technique | Number | Rule |
|---|---|---|
| Hats and hair follow the head tilt, with their own highlight | gradient, 2-3 white highlight strokes, seams | highlight strokes on the sun side |
| Expressions without a jump (big emotional changes) | several frames: brows first, then mouth; the eye change hidden inside a blink; a small head bob | transition(a, b, f0): brows f0-f3, mouth f2-f6, eyes inside a 4 f blink, head +0.03 D for 6 f |
| Quick change on a word | 1 f, on the word (see `acting_and_poses.md` §3) | use for ordinary beats |
| Mixed emotions | — | blend the brows; eyes and mouth come from the dominant expression |

## 5. Camera, transitions and sound around the character
- The camera follows the voice: when the narration names an object or an action, the camera moves slowly toward it and then comes back; no abrupt jumps.
- Angles that work: at ground level next to the object, top-down, through a window, the character's point of view.
- About 9 hard cuts in a 56 s short; time jumps (night to day) use a ~6-8 f cross-fade.
- Everything in the centre stays sharp; if anything softens, only the far background near the edges.
- Sound: every effect is a real recording placed on its exact frame; music sits under the voice (`audio/sound.py`).
- Plan every voice line before building: camera, angle and what each character does. That is the production sheet (`production_sheet.md`).

## Priority
1. Face shading that follows the light, clothes on the cylinder, edge light on the clothes (§1-§2).
2. The 3D skeleton with bending knees and elbows, planted feet and the pose catalogue (§3).
3. Expression transitions and brow blending (§4), cross-fades on time jumps and the push toward what the voice names (§5).
```
</file>

<file path="references/known_errors.md">
```markdown
# Known errors (symptom → cause → fix)

Purpose: every row came from a real failure; read it when setting up a project and again at review.

## Environment and render
| Symptom | Cause | Fix |
|---|---|---|
| The EffectComposer draws nothing | newer library versions | use the exact versions pinned in the kit's `package.json`; `npm install --legacy-peer-deps` |
| Black screen or WebGL error on a machine without GPU | Chromium without GPU | `--gl=swangle` (WebGL on the CPU). If there is no WebGL at all, it cannot render on that machine: tell the user |
| The render never finishes | one minute of 1080x1920 video on the CPU is very slow | first time 10 frames at 540x960 (`--frames=0-9`), compute s/frame × total × 1.3 before launching; if it does not fit, tell the user the number |
| Disk full | every bundle copies `public/` to the temp folder | keep only what the video uses in `public/`; delete old bundles at the end |
| Two languages rendered at once: one dies with SIGTERM | both bundle at the same time | one language, then the other, never in parallel |
| Remotion writes a silent audio track | render without audio | when muxing: `-map 0:v:0 -map 1:a:0` |
| `tsc` breaks on draft files | stray `.ts` files inside `out/` | name drafts `.txt` |

## Engine
| Symptom | Cause | Fix |
|---|---|---|
| A second-language render crashes on one frame with `createLinearGradient non-finite` | a retimed cut gives fractional frames (`canon(f)`); an array indexed with a decimal gives `undefined` → NaN | `Math.floor` on every index by frame, phase or step |
| Black squares | NaN in an effect or in the sound | find the division or the index; never a zero-length fade or tail |
| Blotches on a varnish or lacquer layer | `polygonOffset` −1/−1 loses the depth test | `polygonOffset` −2/−24 |
| Ink lines flicker on cars and smooth objects | crease lines on noisy normals | only silhouette and depth-jump lines, smoothed normals, minimum roughness on the specular |
| "The lamp flickers" | animated intensity by default | fixed lights; only flames flicker ±4 % |
| First frame of a cross-fade burnt to white | the fade's start | check the frames of every transition |
| Huge flares and blotches at the edge | shiny props within 2 m of the lens | move the camera away; the foreground frames, it never sweeps |
| A hit lands on another word | the hit's word is not in `words_<lang>.json` | list the beats whose word was not found; fix the word or the beat |

## Image
| Symptom | Cause | Fix |
|---|---|---|
| A strip flickering in a corner or on the floor | two faces on the same plane (z-fighting) | walls 6 mm shorter, slabs 1 cm above the floor, decals at 3-4 mm |
| Sky or a cut wall visible inside an interior | the set was closed only for the first camera key | check the whole camera path |
| Empty or model-kit background | everything dressed the same, or nothing | dress what each shot's camera sees; ≥ 2 living things per shot |
| Copy-paste panels | the same piece unvaried | ±5 % value, ±3° hue, rotation and scale from a fixed seed |
| Texture looks like dirt | strong texture on smooth painted surfaces | calm smooth surfaces; strong texture only on wood, rock and joints |
| Milky glass | glass with roughness or haze | clear, ~4 % haze; what is behind stays visible |
| Sepia or single-colour image | warm light without a cool counterpoint | colour families (`look_and_light.md` §1): no family > 80 % in a wide shot |
| Black or purple night | no visible sources; badly tinted fill | ≥ 2 sources in frame (≥ 3 outdoors), cool and warm; black ≤ 3 % |
| Dull or over-tinted face | the card receives all the light of the place | raise the character's tint/shade gain; a limited coloured light near the face |
| Sign washed out by the light | text with a lit material | emissive text |
| Twinkling motes | many, small and fast | few, big and slow |
| Blur in the centre ("zombies") | aperture or depth blur on | depth blur off; everything sharp |
| Flicker or one-frame pops in the final video | a piece appears, vanishes or blinks | `checkers/flaw_scan.py` on the render; look at every sheet |
| A character inside a set piece | stage positions or paths collide | debug render with HIT logging + `checkers/cam_dump.cjs` + `checkers/hit_scan.py` |

## Characters
| Symptom | Cause | Fix |
|---|---|---|
| Hand passing through an object or the face | pose reused with another object or distance | change the pose, the placement or the object size |
| An object "in the hand" floats | not attached to the hand | 0 px gap, thumb in front, with its shadow |
| Seated character floats or sinks into the seat | different seat height | seat at 0.30 × the character |
| Small, unreadable characters on a phone | camera far or lens too tight | `fov` 85-88°, camera at chest height and close, head at 45 % of the height |
| Features shifted or deformed | look offset out of range | feature offset ≤ 0.2 D |
| "Meaningless" gestures | a pose added just for variety | every pose comes from a row of the production sheet |
| Extras reappear or collide | repeated paths | one pass per scene, ≤ 1.3 m/s, ≥ 0.3 m clearance |

## Process
| Symptom | Cause | Fix |
|---|---|---|
| A wrong shot accepted | nobody looked | nothing counts until it is seen on the contact sheet |
| Rounds on the same piece | changes nobody asked for | what is approved is not touched; at most 2 rounds and only for a serious fault |
| The end does not close the loop | the last shot was planned without looking at f0 | last row of the sheet = same subject, centre, size and speed as f0 |
| Fixing what no longer failed | outdated review list | confirm the fault is still there before touching it |
| Effort spent on reading | whole guides, logs or images | grep sections, `tail` logs, look at ~800 px sheets and full-res crops |
```
</file>

<file path="references/look_and_light.md">
```markdown
# Look and light

Purpose: the measured look of the target style (detailed drawing, not realism) and the light, lens and set-dressing numbers that produce it.

The goal: clean shapes, saturated clean colour, simple readable texture, lots of small things, light that comes from sources you can see. Anything marked **untested** is checked on a 540x960 test frame before it counts.

## 1. Measure before looking
Convert the frame to CIELAB (e.g. OpenCV). L50 / L90 = 50th / 90th percentile of L*; chroma C = √(a*² + b*²), C50 / C90 its percentiles. Of the pixels with colour (C > 12), the share in four hue families (hue angle of a*, b*): orange-brown 30-110°, green 110-200°, blue-violet 200-320°, pink-red 320-30°. Measure a crop too (e.g. the face).

Reference values of the target style:
| Image | orange-brown | blue-violet | other | C50 | C90 |
|---|---|---|---|---|---|
| Street at night | 30 % | 56 % | — | 28.8 | 48.1 |
| Cell at night | 9 % | 89 % | — | — | — |
| Macro of gold | 93 % | — | 7 % green | 38.1 | — |

**Rule of thumb (derived from those three):** in a wide shot of a place no family goes over 80 %. Orange-brown over 70 % in a wide shot = sepia cast → fix it (cool fill light, sky or a blue source, objects of another colour). Only a macro of a one-colour object (gold, fire) can be almost monochrome, and even then with another family present.

Measure **one frame of every place** and the lead's face in one of them; one line per place in the report.

## 2. Measured targets
| What | Target |
|---|---|
| Mean brightness L50 | exterior day 51-76 · interior day 57-64 · warm interior 35-46 · exterior night 17-26 · interior night 8-22 |
| Contrast | L90 − L50 ≥ 20 |
| Saturation | C90 25-41 (accents 51-56) |
| Face | L* 96-99 by day and indoors; 86-92 at night, tinted toward the nearest source (fire b* +11, street lamp +28, lamp +4, day 0). Never below 86 |
| Brightest thing in frame | the face, 1.06-1.17 × the high brightness of the background |
| Black | pixels with L* < 5 ≤ 3 % |
| Hook (0-3 s) | L50 0.28-0.53 of the scale; if night or a dark interior, light sources in frame and never black |

## 3. Lens and sharpness
| Setting | Value |
|---|---|
| Vertical field of view | base **87.7°**; fisheye 100-113°; tight 74°; never < 70°. three.js `PerspectiveCamera.fov` is already vertical |
| Depth of field | none |
| Motion blur | none |
| Grain | none |
| Camera height | 0.6-0.75 × the character's height |

## 4. Light per place
**Every light comes from something visible** (sun, window, lamp, bonfire, screen, sign). Fixed exposure per place.

| Setting | Target |
|---|---|
| Light type of the place | day / interior / night / sunset / dawn / insert |
| Sun or window direction | consistent with the visible source |
| Light and shadow colours | warm against cool: lights − shadows b* +10..+15 indoors and at night, +2..+12 by day |
| Coloured shadows, never grey | night `#2c2d3e` · day `#4a293b` · warm `#3f221b` (shadow and contact/occlusion colour) |
| White face | L* 96-99 by day; calibrate the character's tint and shade gain by measuring a face crop |
| Bloom | short, only on emissive things; faces never bloom: threshold above the brightest lit surface |
| Grade | gentle S-curve, high saturation without burning the face |
| Vignette | very soft (corner/centre ≈ 0.95) |
| Background haze | lightens and cools what is far |
| Light shafts with motes | 1-3 shots, in the hook or a reveal, only where there is a window or an opening |

**Night:** slate blue, never purple or black. ≥ 2 sources in frame, one cool and one warm (≥ 3 at an exterior night): cool moon + a warm practical light at the characters' height. Lamps at a fixed intensity; only flames flicker (±4 %).

## 5. Ink
- Characters: thick plum ink; outline 1.3-2.0 px, the same near and far.
- World: the target style has almost no lines on the world. If you draw a thin world line, starting point (**untested**): 2.0-2.5 px near, 1.0 px far, far opacity 0.5. If the world looks "comic-book", lower it.

## 6. Set detail ("detailed drawing")
- Materials painted by code: clean base colour + simple texture (grain, joints, carpet pattern, shelves full of colourful products) + little relief; rounded edges; no dirt or fine noise; nothing photoreal.
- ~4-6 small dense corners per video, each one its own set module. Dress what the camera sees, not the whole place.
- One hero object per place, 2-4 × the character in its shot.
- 4-5 depth layers; foreground cut by the frame edge in ≥ 7 of every 10 shots.
- Floors never plain: pebbles, marks, joints or reflections.
- 4-8 readable signs per video, 1-4 words, in English, bold lettering, emissive (so the light does not wash them out).
- Living world: ≥ 2 moving things per shot (≥ 3 outdoors, 4-6 at night): flame, smoke, dust, screen, neon, extras.
- Repeated pieces with variation: ±5 % value, ±3° hue, rotation and scale from a fixed seed.
- Closed set: no cut wall and no sky inside an interior along the whole camera path.
- External `.glb` models are optional; the scene must still build without them.
```
</file>

<file path="references/production_sheet.md">
```markdown
# Production sheet: sentence → image → transition

Purpose: the ONLY planning document of a video, one row per script sentence; it comes after the voice and before any code, and every beat, shot, cast position, camera move and sound cue comes from it.

## 1. Columns (one row per sentence of the script)
| Column | Rule |
|---|---|
| # and function | hook, context ("You see"), mockery, turn, bet, false alarm, question, mechanism, climax, ending |
| Anchor word | the word of `words_<lang>.json` where the beat lands |
| What is seen | who does what with which object; if the voice names an action, it is seen whole on its word (±1 f); hook visible within ≤ 1.3 s |
| Images (1-3) and scale | three scales per beat (medium/full, object macro, huge view); another scale before f40; never 6 s the same |
| Camera | `fov` (74-113, base 87.7), height, move (smooth, whip, push, cut), pushes in the stretch |
| Place and hero object | 4-6 places per video; one with the object that tells the joke (2-4 × the character) |
| Transition and reason | hard cut (the main one, also inside a place), 6 f cross-fade (jump in time or light) or shape cross-fade; lands on the word that opens the clause (−2 to +8 f) |
| Pose and face | per word, from those the character kit already has (`kit/character/`); anything missing → "New" column |
| Reaction and world | who reacts (+2..+6 f) and what moves in the world (−4..+8 f from the verb); ≥ 2 living things per shot |
| Sound | one effect per movement, with its frame (becomes a cue of `audio/sound.py`) |
| Plant / payoff | what is planted and where it comes back |
| New | what must be built (object, set, face, effect) |

**Last row = the loop:** the last shot ends with the same subject, centre, size and camera speed as f0.

## 2. Example rows (format only)
| # | Function | Anchor | What is seen | Images | Camera | Place / hero | Transition | Pose and face | Reaction and world | Sound | New |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hook | "tied" | he ties a kite to the mast of his small fishing boat while others row | medium → kite macro (f25) → whole harbour | 87.7° at chest, push on "kite"; 100° on the macro | harbour / kite | cut on "nobody" | smug → nervous | the fisherman next to him looks over at +3 f; a gull takes off | rope knot on f0 | kite with tail |
| 2 | context | "see" | the kite pulls the line taut; the whole harbour points and laughs | full low angle of the pier | 87.7°, camera at 0.4 × | harbour / pier | cut inside the place | he clenches; neighbours laugh in a chain | a bucket tips over | line creak | sign "FISH" |
| … | | | | | | | | | | | |
| 18 | ending + loop | "kite" | the mocker ties a kite to his own boat | medium, same as f0 | same as f0 | harbour / kite | — (dead cut) | he is shocked | the gull takes off again | knot, cut dead | — |

## 3. Lists that fall out of the sheet (no new thinking)
- **Places:** name, light type, hero object, signs, living things. One set module per place.
- **Cast:** role, look, position per shot.
- **Beats:** anchor word → beat; type and amplitude → hits; bursts.
- **Effects:** each one with its word and its frame → `cues.json` for `audio/sound.py`.
- **New:** at most 1-2 things per video besides the places, each with its estimated cost.

## 4. Sheet check (once)
- [ ] Every sentence has a row and every named action is seen on its word.
- [ ] A close-up face in the first second; f0 already moving; a sound hit on f0.
- [ ] Another scale before f40; three scales per beat; no 6 s stretch the same.
- [ ] 10-18 transitions per minute; camera still ≤ 8 % of the time; 25-45 pushes per minute.
- [ ] 1 top-down or cross-section on the mechanism; ≥ 2 object macros; 1 shot through something.
- [ ] 4-7 emotion hits with a chain reaction; 9 or more emotion changes with something in the world.
- [ ] One big exaggeration, with the ground and the sky reacting.
- [ ] 4-8 signs in the world, in English.
- [ ] The last row joins f0.
```
</file>

<file path="references/script.md">
```markdown
# Idea and script

Purpose: the recipe, structure and countable checklist (G list) for a 55-65 s narrated short, measured on the target style (min-max range and median). If an older rule disagrees, these numbers win.

## 1. The idea
**Recipe "done wrong, wins by physics"** (the family that gets the most views):
- a real object and a physical law you can say in one sentence with a household object;
- the rival's "perfect" version fails spectacularly and the hero's version looks ridiculous until it is explained;
- there is always a mocker, who pays or stops laughing at the end.

**General pattern:** a REAL mechanism (checked in 2 sources) + an invented fable told big. You invent who, when and who gets punished; never how it works. It carries danger, destruction or money in sight, and a stake bigger than money (life, empire, job).

**Idea test:** passes with the first 8 answered YES.
| # | Question |
|---|---|
| I1 | Is there a real mechanism explained in 6 sentences or fewer? |
| I2 | Can it be shown from inside (cutaway, exploded view, path, X-ray)? |
| I3 | Does it fit in one sentence of ≤ 15 words with ONE action and ONE object? |
| I4 | Does that sentence sound silly until it is explained? |
| I5 | Can the action be shown in the first second, with no context? |
| I6 | Is the place recognisable in one frame? |
| I7 | Is there someone who laughs, and a moment where "nothing happens"? |
| I8 | Is there danger, destruction or money in sight? |
| I9 | Does the phenomenon have a name you can say? (a plus, not required) |
| I10 | Does the ending fit in one image or one measurement, with no moral? |

**Avoid:** mystery without a mechanism; pure explainers ("How X works"); loose trivia; two objects or two actions in the hook; a story with no mocker and no danger.

**Title:** 4-8 words, 28-45 characters, "The [object] That…", no number, date or emoji; it does not give away the ending.

**Pace of work:** idea + script in ≤ 30 min. Present the candidates in a table and let the user choose.

## 2. The script (English first)
| Number | Target |
|---|---|
| Duration | 55-65 s |
| Words | 205-235 (median 217; ceiling 245) |
| Words per second | 3.4-4.0 (median 3.65) |
| Sentences | 14-21; median 10-16 words; longest ≤ 31 |
| Hook sentence | 14-15 words; ends by ≤ 4.2 s |
| Sentences starting with So/But/Then/And/Yet/Still | 4-9 |
| Character lines | 0-4, ≤ 10 words each; at most 3 speakers |
| Mechanism block | 41-67 words, 2-6 sentences, 12-20 s, starts at 58-75 % |
| Beats | 10-14, each 4-6 s; none longer than 14 s |
| Longest gap without a turn | ≤ 9.4 s (except inside the mechanism block) |

### Skeleton (typical order)
1. **Hook with a paradox** (0-7 %): "He + past-tense verb + object + absurd detail". No date, place, name or "?". Shows the what, hides the why.
2. **"You see,"** once, in sentence 2-4 (6-15 %): states the strange rule or the bet.
3. **First turn** before 9.4 s (≈ 35 words): "but", "yet", a laugh, rolled eyes.
4. **Mockery** by a witness before 40 % (median 13 %).
5. **The hero insists** (in secret, at night).
6. **False alarm or false ending** (27-70 %): it looks like nothing happens.
7. **The viewer's question said aloud**, 2-9 words ("But why?"), at 11-13 % or right before the mechanism (54-71 %). "Well," opens the answer.
8. **Mechanism from inside** in one block (58-75 %), with 1-2 household similes "like a…".
9. **Climax:** an intensity peak of 1.0 in the second half (54-98 %), with an instant of almost-still image right before it.
10. **Last sentence** (starts at 91-97 %): 6-20 words ending on a concrete image or measurement, or the mocker's punishment; no moral. It repeats a noun from the hook.

### Writing rules
- Narrative present from the 2nd sentence on (≥ 70 % of the verbs).
- ≥ 60 % of the words are visible physical action; context ≤ 12 %, in 1-3 sentences before 25 %.
- Every sentence is an image. One in four sentences has ≤ 8 words.
- Nameless lead ("he"); the others by their role; ≤ 1 proper name; 0 dates and 0 statistics. One lead number of visible things, repeated; ≤ 6 figures in total.
- Plant and payoff: a nickname, word or object that comes back (1-2).
- A triplet of verbs or steps in one sentence (1-2). "Then… Then…" escalation at 45-70 %: if two beats could swap places, it is a list and it fails.
- The stakes start high, drop once (23-55 %) and peak at 54-75 %.
- Almost all narrator. No character line after 72 %; never two characters speaking at once.
- 0 calls to action, 0 morals, 0 epilogue in another era. What the voice claims is true.
- **One big exaggeration per video**, marked in the script (`acting_and_poses.md` §5).
- 9 or more written emotion changes, each with something changing in the world; 2 or more visual gags (aim for 5).

### Intensity curve (one value per beat, 0-1)
Starts at 0.55-0.85; 2 or more peaks ≥ 0.8; a 1.0 in the second half; never more than 12.9 s between two marked points; 0-3 dips ≤ 0.45 (one around 39-47 %); the ending never below 0.45.

### Loop and ending
- The video cuts dead 0.10-0.45 s after the last word, no fade, no outro.
- The last image returns to the object and framing of the hook (same subject, centre and size). Optional: the last sentence is cut off and joins the first one.

## 3. G list (count on the text before showing it to the user)
Fails if any required item fails.

| # | Item | Passes if |
|---|---|---|
| G1 | Words | 205-235 |
| G2 | Sentence 1 "He + past-tense verb + object" (or "If you…") | YES |
| G3 | Hook words | ≤ 15 |
| G4 | The hook names an object and an action visible within 1.3 s | YES |
| G5 | The hook is a paradox or a disproportionate consequence | YES |
| G6 | "You see," | once, before 15 % |
| G7 | First turn | before ~35 words |
| G8 | Mocker before 40 % | ≥ 1 |
| G9 | False alarm or false ending | ≥ 1 |
| G10 | Viewer's question aloud, 2-9 words | 1 |
| G11 | Mechanism block at 58-75 % | 41-67 words, 2-6 sentences |
| G13 | Character lines | 0-4, ≤ 10 words |
| G14 | Sentences | 14-21; longest ≤ 31 |
| G15 | Sentences starting with a connector | 4-9 |
| G16 | Concrete figures | ≥ 1 |
| G17 | Dates and people's proper names | 0 |
| G18 | Plant and payoff | ≥ 1 |
| G19 | Simile "like a…" | 1-2 (recommended) |
| G20 | Last sentence at 91-97 %, an image or a measurement | 6-20 words, 0 moral |
| G21 | Beats | 10-14 |
| G22 | Emotion changes with an effect on the world | ≥ 9 |
| G23 | Visual gags | ≥ 2 |
| G24 | A real mechanism that can be named | YES |

Count words with `wc -w` on the text, never by eye. Report the G list as one line per failure, not the whole table.

## 4. Second-language version
- Written after the English one is approved, beat by beat, with the same jokes and ≤ +25 % syllables per beat.
- Its hook also starts with the action verb.
- One picture for both languages; signs in the world stay in English in both.

## 5. What is handed to the user
- `voice_<lang>.txt` per language: one sentence per line, no stage directions.
- A note for the user: record or generate the voices (male narrator, any TTS or a real voice) at speed 1.1-1.2 and drop them in as `voice_<lang>.mp3`.
- Title per language and a pinned comment with a dividing question ("Who was right…?").
```
</file>

<file path="references/sound_and_subtitles.md">
````markdown
# Voice, sound, subtitles and delivery

Purpose: the numbers for the voice, the word clock, the mix, the word-by-word subtitles and the delivery, with the kit tools that do each step (`audio/`, `checkers/`).

## 1. Voice
- Recorded or generated by the user: male narrator, takes already at speed 1.1-1.2. Files `voice_<lang>.mp3`.
- Target: 3.4-4.0 words/s (0-5 s: 3.8-4.2 and ≥ 19 words); longest pause 0.7 s; first sound before 0.10 s; 55-65 s.
- Prepare it with `audio/voice_prep.py`: one fixed gain to −18 LUFS, pauses trimmed with 4 ms fades, optional `atempo` speed-up, word timestamps.
  ```
  python audio/voice_prep.py voice_en.mp3 --out voice_en.wav --lang en --text voice_en.txt
  ```
- If it must go faster: **only ffmpeg `atempo`** (WSOLA) with a fixed gain. Never rubberband with smoothing, never `loudnorm` per take (the voice sounds strange). Check the length; if it is not 55-65 s, rerun with another `--speed`.

## 2. Words with times (the clock of everything)
- `words_<lang>.json`: `[{ "w": "He", "a": 0.00, "b": 0.18 }, …]`, real seconds. Every beat looks up its word, so if the words change everything moves with them.
- With a voice: faster-whisper word timestamps (`voice_prep.py`). Check the beat words by hand; list the beats whose word was not found.
- No voice yet (tests only): uniform words at 3.75 words/s (3.95 for languages with longer words) with `"u": 1` on the first one. Never render the final like that.

## 3. Sound
- Final mix: −14 LUFS integrated, true peak ≤ −1 dBTP, loudness range ≤ 3 LU, almost mono.
- Music VERY low: 18-22 LU under the voice, ducked −8 dB while someone speaks; it changes per scene, hits on the impacts and goes quiet in the pauses. No loud percussion.
- **One effect per movement** (≥ 1.1 per second; no gap longer than 4 s), on its frame (attack −1..0 f from the contact). A sound hit on f0.
- **No effect that sounds like a voice:** no gasps, no "whoa", no crowd murmur, no canned laughs.
- Footsteps and backgrounds low (about −16 LU relative to the voice); 0 sounds without an action on screen, above all in the first 9 s.
- Real CC0 recordings beat synthesis. The kit ships no sounds: use your own CC0 sounds (freesound.org filtered by CC0, Kenney/OpenGameArt CC0 packs), one subfolder per category, indexed once:
  ```
  python audio/sfxlib.py build-index my_sfx
  python audio/sfxlib.py find wood hit --lib my_sfx
  ```
  Credit music and effects that need it (CC-BY).
- Mix with `audio/sound.py`: voice + `cues.json` (one cue per effect, by frame or second) + optional music and ambience. It prints the loudness, the true peak, how far under the voice the music sits (raise `--music-lu` if it reads under 18), gaps over 4 s and a missing frame-0 hit.
  ```
  python audio/sound.py --voice voice_en.wav --cues cues.json --sfx-lib my_sfx --music bed.mp3 --out mix_en.wav
  ```
- Double-check the loudness: `ffmpeg -i mix_en.wav -af ebur128=peak=true -f null - 2>&1 | tail -12`.

## 4. Putting sound and picture together
- Render without sound, then mux:
  ```
  ffmpeg -y -i name_en_1080_silent.mp4 -i mix_en.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest name_en_1080.mp4
  ```
- If only the sound changes, mux again with ffmpeg: **never render again**.

## 5. Subtitles (always on, from f0)
- Drawn from `words_<lang>.json`: one white word with a black outline, centred at y = 1344 (70 % of the height), a hard change on every word, no colour, no animation.
- Target: a single word on ≥ 60 % of the cards (2-3 for set phrases), ≤ 18 characters, 2.75-3.1 cards/s; lower case with a capital at the start of a sentence.
- Font: Montserrat ExtraBold (OFL licence, Google Fonts). If it is missing the render falls back to a system font: tell the user.
- No eyes or mouths inside the 67-75 % band of the height.

## 6. Languages
- One picture for every language; signs in the world stay in English in all of them.
- A second language can retime the cut with `canon(f)` (fractional frames): in the video code never index an array by frame without `Math.floor`.
- Render one language after the other, **never both at once**.

## 7. QA and delivery
- One QA pass on the final render, before delivering:
  ```
  python checkers/flaw_scan.py name_en_1080.mp4 qa/flaws --meta qa/shots.json
  node checkers/cam_dump.cjs out/camera.cjs --out qa/cam.json
  python checkers/hit_scan.py out/check_en.log --cam qa/cam.json
  ```
  Look at every `flaw_XX.jpg` sheet; fix real faults, mark intended pops as `planned` in the meta file.
- Deliver `name_<lang>_1080.mp4` (1080x1920, 30 fps) per language, plus a note with title, description, 3-5 hashtags and a pinned comment with a dividing question in each language; credits for music and effects if any.
- No call to action. **Never publish or upload anything**: the user uploads.
````
</file>

================================================================================
# SECTION: CORE KIT LIBRARY (Three.js + Remotion Character, World, Lighting, Cloth, Ink, Sea)
================================================================================

<file path="kit/builder.ts">
```typescript
// KIT · BUILDER: merges many pieces (rounded boxes, cylinders, balls, any geometry) into ONE mesh per material:
// hundreds of pieces with their own shadow cost what 6-8 meshes do. `at(p, r, s, fn)` builds a placed sub-assembly (wheel, window…).
//   const A = new Builder(); A.box(...); A.cyl(...); A.at([x, y, z], [0, ry, 0], 1, () => { A.box(...) }); parent.add(A.done());
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { roundedBox } from "./materials";

type T3 = [number, number, number];

export class Builder {
  private batches = new Map<THREE.Material, THREE.BufferGeometry[]>();
  private T = new THREE.Object3D();
  private base = new THREE.Matrix4();
  put(g: THREE.BufferGeometry, m: THREE.Material, p: T3 = [0, 0, 0], r: T3 = [0, 0, 0], s: number | T3 = 1) {
    const T = this.T; T.position.set(...p); T.rotation.set(...r); if (typeof s === "number") T.scale.setScalar(s); else T.scale.set(...s); T.updateMatrix();
    const q = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(q.attributes)) if (k !== "position" && k !== "normal" && k !== "uv") q.deleteAttribute(k);
    if (!q.attributes.normal) q.computeVertexNormals();
    if (!q.attributes.uv) q.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2));
    q.clearGroups(); q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(this.base, T.matrix));
    const l = this.batches.get(m); if (l) l.push(q); else this.batches.set(m, [q]);
    return this;
  }
  at(p: T3, r: T3, s: number | T3, fn: () => void) {
    const T = this.T, prev = this.base.clone(); T.position.set(...p); T.rotation.set(...r); if (typeof s === "number") T.scale.setScalar(s); else T.scale.set(...s); T.updateMatrix();
    this.base = prev.clone().multiply(T.matrix); fn(); this.base = prev; return this;
  }
  /** box with rounded edges (r = 0: plain box, for small or far pieces) */
  box(w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, r = 0.02, rot: T3 = [0, 0, 0]) {
    return this.put(r > 0 ? roundedBox(w, h, d, r) : new THREE.BoxGeometry(w, h, d), m, [x, y, z], rot); }
  /** cylinder along Y (turn it with rot: [0,0,PI/2] = X axis, [PI/2,0,0] = Z axis); r2 = top radius */
  cyl(r: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0, rot: T3 = [0, 0, 0], n = 16, r2?: number) {
    return this.put(new THREE.CylinderGeometry(r2 ?? r, r, h, n), m, [x, y, z], rot); }
  ball(r: number, m: THREE.Material, x = 0, y = 0, z = 0, s: T3 = [1, 1, 1]) { return this.put(new THREE.SphereGeometry(r, 14, 10), m, [x, y, z], [0, 0, 0], s); }
  done(shadow = true) {
    const g = new THREE.Group();
    this.batches.forEach((gs, m) => { const me = new THREE.Mesh(mergeGeometries(gs, false), m); me.castShadow = shadow; me.receiveShadow = true; g.add(me); });
    this.batches.clear();
    return g;
  }
}
```
</file>

<file path="kit/character/Character3.tsx">
```tsx
// character · react-three-fiber component: redraws the character every frame from the pose (a pure function of the frame).
import React, { useEffect, useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env, type Style3 } from "./build";
import { addSkeletonOverlay, skeletonDebugDefault } from "./debug";
import type { Pose3, V3 } from "./skeleton";

/** skeleton: draw the solved skeleton (joints and bones) on top of the character, for debugging. Off by default (see debug.ts). */
export const Character3: React.FC<{ pose: Pose3; style: Style3; env: Env; skeleton?: boolean }> = ({ pose, style, env, skeleton }) => {
  const showSkeleton = skeleton ?? skeletonDebugDefault();
  const key = JSON.stringify([pose, style, env, showSkeleton]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const g = useMemo(() => { const c = buildCharacter(pose, style, env); if (showSkeleton) addSkeletonOverlay(c); return c; }, [key]);
  useEffect(() => () => disposeCharacter(g), [g]);
  return <SceneNode object={g} />;
};

/** Hangs a three object in the scene (without three's JSX elements, so it type-checks without extra JSX typings). */
export const SceneNode: React.FC<{ object: THREE.Object3D; pos?: V3; rot?: V3; scale?: number }> = ({ object, pos, rot, scale }) => {
  const scene = useThree((s) => s.scene), invalidate = useThree((s) => s.invalidate);
  useLayoutEffect(() => { scene.add(object); invalidate(); return () => { scene.remove(object); }; }, [scene, object, invalidate]);
  useLayoutEffect(() => {
    if (pos) object.position.set(...pos); if (rot) object.rotation.set(...rot); if (scale !== undefined) object.scale.setScalar(scale);
    invalidate();
  });
  return null;
};

export const Background: React.FC<{ color: string }> = ({ color }) => {
  const scene = useThree((s) => s.scene), invalidate = useThree((s) => s.invalidate);
  useLayoutEffect(() => { scene.background = new THREE.Color(color); invalidate(); }, [scene, color, invalidate]);
  return null;
};

export interface Cam3 { pos: V3; rx: number; ry: number; fov: number }

/** Camera that puts the world point `point` on pixel `pix` with a head width of `dpx` (px per D). pitch > 0 = looks down. */
export function cameraByPixel(o: { fov: number; pitch: number; azimuth?: number; point: V3; pix: [number, number]; dpx: number; W?: number; H?: number }): Cam3 {
  const W = o.W ?? 1080, H = o.H ?? 1920, fpx = H / 2 / Math.tan((o.fov * Math.PI) / 360), dist = fpx / o.dpx;
  const e = new THREE.Euler(-o.pitch, o.azimuth ?? 0, 0, "YXZ");
  const d = new THREE.Vector3((o.pix[0] - W / 2) / fpx, -(o.pix[1] - H / 2) / fpx, -1).multiplyScalar(dist).applyEuler(e);
  return { pos: [o.point[0] - d.x, o.point[1] - d.y, o.point[2] - d.z], rx: -o.pitch, ry: o.azimuth ?? 0, fov: o.fov };
}

export const Camera3: React.FC<{ cam: Cam3 }> = ({ cam }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const invalidate = useThree((s) => s.invalidate);
  useLayoutEffect(() => {
    camera.rotation.order = "YXZ"; camera.position.set(...cam.pos); camera.rotation.set(cam.rx, cam.ry, 0);
    camera.fov = cam.fov; camera.near = 0.1; camera.far = 400; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); invalidate();
  }, [camera, invalidate, cam.pos[0], cam.pos[1], cam.pos[2], cam.rx, cam.ry, cam.fov]);
  return null;
};
```
</file>

<file path="kit/character/build.ts">
```typescript
// character · build: redraws the whole character to fit the pose (the whole 2D drawing is redrawn on top every frame).
// Head = white ball with no neck; torso = narrow bean with a round section swept along the spine, with the clothes in a texture around it
// (the outline does not change when turning and the drawing slides); arms and legs = curved ink strokes through the IK joints;
// hands = small dark balls; feet = a hook of the same stroke; bandana and knot = volumes; face = a layer that slides inside the circle (k = 0.5).
import * as THREE from "three";
import { DIM, solvePose, type Joints, type Pose3, type V3 } from "./skeleton";
import { HAND_INK, applySiteLight, paintMat, inkMat, cigarTip, faceTex, bandanaTex, stripesTex, clothesTex, blobTex, INK, type Layer, type SiteLight, type Mark } from "./paint";
import { backness, edgeGeo, capGeo, makeHat, makeHair, type Hat, type Hair } from "./hats";
import { sword, hook } from "./props3";

/** 3D object attached to the torso, which turns with it: s = height (D), ang = angle around (rad, + = the character's left), out = gap, el = grip elevation, az = outward opening. */
export interface Hanging { t: "sword"; sheath: string; grip: string; s: number; ang: number; out: number; el: number; az?: number }

export interface Style3 {
  stripeA: string; stripeB: string;    // shirt (sheet §8)
  bandana: string; dots: string;
  skin: string; skinShade: [number, number, number];
  button?: string;                     // test mark for the turn strip
  width?: number;                      // bean width scale (1 = 0.73 D)
  clothes?: Layer[];                   // clothes in layers on the torso texture (when missing: striped shirt)
  hat?: Hat | null;                    // when missing: polka-dot bandana; null = no hat
  hair?: Hair;
  mark?: Mark;
  seed?: number;                       // "hand-drawn" shape of head and torso; when missing it comes from the style itself
                        // at most one mark on the face
  hangings?: Hanging[];
  // --- optional pieces; when missing, the character is the standard one ---
  furCollar?: { color: string; s?: number; thick?: number };              // fur collar with volume around the shoulders (fur coat)
  hook?: { color?: string };                                               // the left hand is a 3D hook (turns with pose.hook)
  hairs?: number;                                                          // bald with n loose hairs on the crown (they sway with head.swing)
  coatTail?: { color: string; lining?: string; length?: number };          // long coat open at the front: a tail that hangs from the waist, follows the legs and flies with pose.coat
  earring?: { side: 1 | -1; color?: string };                              // hoop earring (side −1 = left of the image with the face to camera)
  size?: number;                                                           // scale of the whole character from the feet (1.07 = 7 % taller)
  ponytail?: { color: string; band: string; az?: number; length?: number }; // braided ponytail coming out of the nape towards az (rad; 0 = the face), sways with head.swing
}
export const RED_PIRATE: Style3 = { stripeA: "#E54826", stripeB: "#F9F0E7", bandana: "#E13525", dots: "#FBEDE6", skin: "#FBF6F1", skinShade: [0.916, 0.89, 0.946] };
export const BLUE_PIRATE: Style3 = { stripeA: "#384786", stripeB: "#F5ECE8", bandana: "#2C8ADC", dots: "#F4F4FB", skin: "#FDF8F5", skinShade: [0.9, 0.885, 0.95], width: 1.04 };

export interface Env { cam: V3; light: V3; ground?: number; shadow?: string; shadowStrength?: number; shadowLength?: number; site?: SiteLight } // site: colour of the key light and point lights (neutral when missing) // shadowLength > 1: low evening light, the blob stretches away from the light

// ---------- bean profile: (s, r) by parameter q, with an analytic normal ----------
function beanProfile(q: number): { s: number; r: number } {
  const M = DIM;
  if (q < 0.3) { const a = (-Math.PI / 2) * (1 - q / 0.3); return { s: M.sb * (1 + Math.sin(a)), r: M.rmax * Math.pow(Math.cos(a), 0.72) }; }
  if (q < 0.75) { const t = (q - 0.3) / 0.45, e = (1 - Math.cos(Math.PI * t)) / 2; return { s: M.sb + (M.st - M.sb) * t, r: M.rmax + (M.rtop - M.rmax) * e }; }
  const a = ((q - 0.75) / 0.25) * (Math.PI / 2);
  return { s: M.st + (M.spineLen - M.st) * Math.sin(a), r: M.rtop * Math.cos(a) };
}
const QS: number[] = [];
for (let i = 0; i <= 8; i++) QS.push((0.3 * i) / 8);
for (let i = 1; i <= 14; i++) QS.push(0.3 + (0.45 * i) / 14);
for (let i = 1; i <= 6; i++) QS.push(0.75 + (0.25 * i) / 6);
const SEG_A = 32;

/** Bean swept along the spine. extra > 0 = ink shell (painted on the inside). Round sections: the outline does not depend on the turn. */
function beanGeo(jt: Joints, extra: number, width = 1, toCam?: THREE.Vector3, seed = 0): THREE.BufferGeometry {
  // Shape and line measured on the target style: seen from the camera the bean is not symmetric (the right side of the image more curved, the left one straighter)
  // and the outline is 0.066 D on the right, 0.023 D on the left and 0.072 D at the bottom. Computed relative to the camera: it does not turn with the body and the clothes slide inside.
  const lat = new THREE.Vector3(), rad = new THREE.Vector3(), shapeAmp = toCam ? 0.04 + 0.02 * randS(seed, 4) : 0;
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  const e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), n = new THREE.Vector3(), p = new THREE.Vector3();
  QS.forEach((q) => {
    const pf = (t: number) => { const o = beanProfile(t); return { s: o.s, r: o.r * width }; };
    const a0 = pf(Math.max(0, q - 1e-3)), a1 = pf(Math.min(1, q + 1e-3)), a = pf(q);
    let ds = a1.s - a0.s, dr = a1.r - a0.r; const l = Math.hypot(ds, dr) || 1; ds /= l; dr /= l;
    const nr = ds, nt = -dr; // profile normal in (radial, tangent)
    const { p: c, tan } = jt.spine(a.s / DIM.spineLen);
    e1.copy(jt.front).addScaledVector(tan, -jt.front.dot(tan)).normalize();
    e2.crossVectors(tan, e1);
    if (toCam) lat.crossVectors(tan, toCam).normalize();
    const curve = shapeAmp * Math.sin(Math.PI * Math.min(1, Math.max(0, (q - 0.08) / 0.62))), bottom = q < 0.3 ? Math.pow(1 - q / 0.3, 1.5) : 0;
    for (let j = 0; j <= SEG_A; j++) {
      const ang = (j / SEG_A - 0.5) * Math.PI * 2, co = Math.cos(ang), si = Math.sin(ang);
      n.set(0, 0, 0).addScaledVector(e1, co * nr).addScaledVector(e2, si * nr).addScaledVector(tan, nt);
      const side = toCam ? rad.set(0, 0, 0).addScaledVector(e1, co).addScaledVector(e2, si).dot(lat) : 0; // +1 = right edge of the image
      const r = a.r * (1 + side * curve), thick = toCam ? (1 + 0.48 * side) * (1 - bottom) + 1.62 * bottom : 1;
      p.copy(c).addScaledVector(e1, co * r).addScaledVector(e2, si * r).addScaledVector(n, extra * thick * (1 + (toCam ? 0.08 : 0.2) * Math.sin(q * 13 + 1)));
      pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); uv.push(j / SEG_A, a.s / DIM.spineLen);
    }
  });
  const W = SEG_A + 1;
  for (let i = 0; i < QS.length - 1; i++) for (let j = 0; j < SEG_A; j++) {
    const a = i * W + j, b = a + 1, c = a + W, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// ---------- fixed pieces (created once) ----------
const cache = new Map<string, unknown>();
function once<T>(key: string, f: () => T): T { if (!cache.has(key)) cache.set(key, f()); return cache.get(key) as T; }
const sphere = (r: number, sy = 1) => { const g = new THREE.SphereGeometry(r, 48, 32); if (sy !== 1) { g.scale(1, sy, 1); g.computeVertexNormals(); } return g; };

const CAP_R = 0.508, CAP_RY = 0.462, CAP_THETA = 1.47, CAP_Y = 0.012, CAP_TILT = -0.1;
/** Edge of the bandana: at the front and the sides as always (CAP_THETA); at the back it drops to the nape (CAP_NAPE). */
const CAP_NAPE = 2.5, limBandana = (phi: number) => CAP_THETA + (CAP_NAPE - CAP_THETA) * backness(phi), limBandanaU = (u: number) => limBandana(u * 2 * Math.PI - Math.PI / 2);
function bandanaCapGeo(extra: number): THREE.BufferGeometry {
  return capGeo(CAP_R, CAP_RY, limBandana, { extra, more: extra > 0 ? 0.05 : 0, seg: 96, rows: 28, phi0: -Math.PI / 2, vTot: 2 * CAP_THETA, low: extra > 0 ? [1.55, 1.8, 0.008] : undefined });
}

/** Torso frame at height s. */
function frame(jt: Joints, s: number) {
  const { p, tan } = jt.spine(s / DIM.spineLen), e1 = jt.front.clone().addScaledVector(tan, -jt.front.dot(tan)).normalize();
  return { p, tan, e1, e2: new THREE.Vector3().crossVectors(tan, e1) };
}
function hangingAxis(jt: Joints, c: Hanging, width: number) {
  const m = frame(jt, c.s), rad = m.e1.clone().multiplyScalar(Math.cos(c.ang)).addScaledVector(m.e2, Math.sin(c.ang)), az = c.az ?? 0;
  const base = m.p.clone().addScaledVector(rad, DIM.rmax * width + c.out);
  const dir = m.e1.clone().multiplyScalar(Math.cos(c.el) * Math.cos(az)).addScaledVector(rad, Math.cos(c.el) * Math.sin(az)).addScaledVector(m.tan, Math.sin(c.el)).normalize();
  return { base, dir };
}
/** Point on the grip of a hanging object where the ball hand rests. */
export function gripOf(jt: Joints, c: Hanging, width = 1): THREE.Vector3 { const { base, dir } = hangingAxis(jt, c, width); return base.addScaledVector(dir, 0.42); }

/** Fixed seed per character: the "hand-drawn" shape does not tremble between frames. */
function seedOf(sty: Style3): number {
  if (sty.seed !== undefined) return sty.seed;
  const t = JSON.stringify([sty.bandana, sty.stripeA, sty.clothes ?? 0, sty.hat ?? 0, sty.hair ?? 0]); let h = 7;
  for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 9973;
  return h;
}
function randS(s: number, i: number): number { const v = Math.sin(s * 12.9898 + i * 78.233) * 43758.5453; return v - Math.floor(v); }
/** Head shape seen from the camera (does not turn with the body): a slightly irregular oval, 0.973 to 1.007 of the radius. */
const headShape = (a: number, s: number) => 0.99 + 0.01 * Math.cos(2 * a - 6.283 * randS(s, 1)) + 0.007 * Math.cos(3 * a - 6.283 * randS(s, 2));
/** Head outline thickness as measured on the target style (in D): 0.055 on the right, 0.023 on the left and 0.075 at the chin. */
const headInkWidth = (a: number, s: number) => {
  const below = Math.pow(Math.max(0, -Math.sin(a)), 1.3);
  return 0.039 + 0.016 * Math.cos(a - 0.3 * (randS(s, 3) - 0.5)) + 0.036 * below * (1 + 0.45 * Math.cos(a)) + 0.003 * Math.sin(3 * a + 0.7) + 0.002 * Math.sin(5 * a + 2.1);
};
/** Head skin: a ball with the irregular shape, facing the camera. */
function skinGeo(s: number): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, 48, 32), q = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), m = headShape(Math.atan2(y, x), s); q.setXYZ(i, x * m * DIM.headR, y * m * DIM.headR * DIM.headH, q.getZ(i) * DIM.headR); }
  g.computeVertexNormals(); return g;
}
/** Ink ring of the head: follows the irregular shape and its thickness is asymmetric (fatter on the right of the image and at the bottom). */
function ringGeo(s = 0): THREE.BufferGeometry {
  const N = 96, pos: number[] = [0, 0, 0], idx: number[] = [];
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2, t = headInkWidth(a, s), f = headShape(a, s);
    pos.push((DIM.headR * f + t) * Math.cos(a), (DIM.headR * DIM.headH * f + t) * Math.sin(a), 0);
    if (i > 0) idx.push(0, i, i + 1);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}
/** J-shaped arm (sheet §4): almost straight from the shoulder to the elbow and a tight curve, with no corner, towards the hand. */
function curveJ(h: THREE.Vector3, c: THREE.Vector3, m: THREE.Vector3): THREE.Vector3[] {
  const p1 = h.clone().lerp(c, 0.7), p2 = c.clone().lerp(m, 0.5), out: THREE.Vector3[] = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12, u = 1 - t; out.push(h.clone().multiplyScalar(u * u * u).addScaledVector(p1, 3 * u * u * t).addScaledVector(p2, 3 * u * t * t).addScaledVector(m, t * t * t)); }
  return out;
}

/** Curved ink stroke through root → joint → tip (a smooth curve, never a corner), with round ends. */
function stroke(g: THREE.Group, trash: THREE.BufferGeometry[], pts: THREE.Vector3[], radius: number, mat: THREE.Material) {
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  const geo = new THREE.TubeGeometry(curve, pts.length > 2 ? 28 : 6, radius, 8, false);
  trash.push(geo); g.add(new THREE.Mesh(geo, mat));
  const ball = once("ball", () => new THREE.SphereGeometry(1, 12, 8));
  for (const p of [pts[0], pts[pts.length - 1]]) { const m = new THREE.Mesh(ball, mat); m.position.copy(p); m.scale.setScalar(radius); g.add(m); }
}

void sphere;
export function buildCharacter(pose: Pose3, sty: Style3, env: Env): THREE.Group {
  const M = DIM, g = new THREE.Group(), trash: (THREE.BufferGeometry | THREE.Texture | THREE.Material)[] = [];
  const cam = new THREE.Vector3(...env.cam);
  const toCam0 = cam.clone().sub(new THREE.Vector3(pose.hips[0], pose.hips[1] + 1.5, pose.hips[2])).normalize();
  const jt = solvePose(pose, toCam0);
  const kl = env.light.join(","), seed = seedOf(sty);
  const ink = once("ink", () => inkMat(INK)), inkInner = once("inkB", () => inkMat(INK, THREE.BackSide)), handMat = once("hand", () => inkMat(HAND_INK));

  // --- torso: bean with the shirt around it ---
  const clothesMat = sty.clothes
    ? once(`clothes3|${JSON.stringify(sty.clothes)}|${kl}`, () => paintMat({ map: clothesTex(sty.clothes!, M.spineLen), shade: [0.64, 0.56, 0.76], bright: 0.06, rim: 0.14, paint: 0.6, light: env.light }))
    : once(`clothes|${sty.stripeA}|${sty.stripeB}|${sty.button}|${kl}`, () => paintMat({ map: stripesTex(sty.stripeA, sty.stripeB, M.spineLen, sty.button), shade: [0.84, 0.78, 0.88], bright: 0.04, rim: 0.1, paint: 0.5, light: env.light }));
  const gT = beanGeo(jt, 0, sty.width ?? 1, toCam0, seed), gTh = beanGeo(jt, M.inkTorso, sty.width ?? 1, toCam0, seed); trash.push(gT, gTh);
  g.add(new THREE.Mesh(gT, clothesMat), new THREE.Mesh(gTh, inkInner));

  // --- arms and legs: 0.06 D stroke through the joints; ball hands; hook feet ---
  const gt = g as THREE.Group, bg = trash as THREE.BufferGeometry[];
  // rubber arm: a slightly thicker stroke from the shoulder through the given points; the ball hand goes on the last one
  const rR = pose.rubber?.R?.length ? [jt.shoulderR, ...pose.rubber.R.map((q) => new THREE.Vector3(...q))] : null, rL = pose.rubber?.L?.length ? [jt.shoulderL, ...pose.rubber.L.map((q) => new THREE.Vector3(...q))] : null;
  if (rR) jt.handR = rR[rR.length - 1].clone(); if (rL) jt.handL = rL[rL.length - 1].clone();
  stroke(gt, bg, rR ?? curveJ(jt.shoulderR, jt.elbowR, jt.handR), rR ? M.stroke * (pose.rubber?.r ?? 1.12) : M.stroke, ink);
  stroke(gt, bg, rL ?? curveJ(jt.shoulderL, jt.elbowL, jt.handL), rL ? M.stroke * (pose.rubber?.r ?? 1.12) : M.stroke, ink);
  // hangings: 3D objects attached to the torso (they turn with it)
  for (const c of sty.hangings ?? []) {
    const { base, dir } = hangingAxis(jt, c, sty.width ?? 1), o = sword(c.sheath, c.grip, env.light);
    o.position.copy(base); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); g.add(o);
  }
  stroke(gt, bg, [jt.hipR, jt.kneeR, jt.ankleR], M.stroke, ink);
  stroke(gt, bg, [jt.hipL, jt.kneeL, jt.ankleL], M.stroke, ink);
  stroke(gt, bg, [jt.ankleR, jt.toeR], M.stroke * 1.1, ink);
  stroke(gt, bg, [jt.ankleL, jt.toeL], M.stroke * 1.1, ink);
  const ball = once("ball", () => new THREE.SphereGeometry(1, 12, 8)), ballFine = once("ballF", () => new THREE.SphereGeometry(1, 24, 16));
  for (const p of sty.hook ? [jt.handR] : [jt.handR, jt.handL]) { const m = new THREE.Mesh(ballFine, handMat); m.position.copy(p); m.scale.setScalar(M.hand * ((p === jt.handR && rR) || (p === jt.handL && rL) ? pose.rubber?.fist ?? 1 : 1)); g.add(m); }   // bigger rubber fist if asked for
  if (sty.hook) {   // hook: comes out of the forearm and its curve lies flat to the camera
    const o = hook(env.light, sty.hook.color), ey = jt.handL.clone().sub(jt.elbowL).normalize(), ez = toCam0.clone().addScaledVector(ey, -toCam0.dot(ey)).normalize(), ex = new THREE.Vector3().crossVectors(ey, ez);
    o.position.copy(jt.handL); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ex, ey, ez)); o.rotateY(pose.hook ?? 0); g.add(o);
  }
  const flap = pose.coat ?? 0;
  if (sty.coatTail) {   // coat tail: half a bell open at the front, from the waist to mid-leg; the hem follows the knees and flies
    const fa = sty.coatTail, m0 = frame(jt, 0.34), L = fa.length ?? 0.78, R0 = M.rmax * (sty.width ?? 1) + 0.012, A0 = 0.62, NA = 26, NR = 5;
    const knee = jt.kneeR.clone().add(jt.kneeL).multiplyScalar(0.5), hem = m0.p.clone(); hem.y -= L; hem.x += (knee.x - m0.p.x) * 0.55; hem.z += (knee.z - m0.p.z) * 0.55; hem.addScaledVector(m0.e2, 0.16 * flap).addScaledVector(m0.e1, -0.05 - 0.05 * Math.abs(flap));
    const make = (extra: number) => { const pos: number[] = [], idx: number[] = [];
      for (let j = 0; j <= NR; j++) { const t = j / NR, c = m0.p.clone().lerp(hem, t), bulge = 0.06 * Math.sin(Math.PI * t);
        for (let i = 0; i <= NA; i++) { const a = A0 + ((2 * Math.PI - 2 * A0) * i) / NA, r = R0 * (1 + 0.42 * t + 0.035 * t * Math.sin(a * 5 + seed)) + bulge + extra, p = c.clone().addScaledVector(m0.e1, Math.cos(a) * r).addScaledVector(m0.e2, Math.sin(a) * r); if (j === NR) p.y -= extra + 0.02 * Math.sin(a * 3 + 1); if (j === 0) p.y += extra; pos.push(p.x, p.y, p.z); } }
      for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setIndex(idx); ge.computeVertexNormals(); trash.push(ge); return ge; };
    const tailMat = once(`tail|${fa.color}|${kl}`, () => paintMat({ color: fa.color, shade: [0.6, 0.56, 0.74], bright: 0.07, rim: 0.2, paint: 0.8, light: env.light }));
    const liningMat = once(`tailL|${fa.lining ?? fa.color}|${kl}`, () => paintMat({ color: fa.lining ?? fa.color, shade: [0.6, 0.54, 0.7], bright: 0.03, rim: 0.05, paint: 0.8, light: env.light, side: THREE.BackSide }));
    const gf = make(0); g.add(new THREE.Mesh(gf, tailMat), new THREE.Mesh(gf, liningMat), new THREE.Mesh(make(0.03), inkInner));
  }
  if (sty.furCollar) {   // fur collar: big, over the shoulders, made of POINTED TUFTS (cones with an ink shell) in two rows; lower at the front
    const cp = sty.furCollar, mc = frame(jt, cp.s ?? 1.0), R = M.rtop * (sty.width ?? 1) + 0.04, gr = cp.thick ?? 0.17;
    const furMat = once(`fur3|${cp.color}|${kl}`, () => paintMat({ color: cp.color, shade: [0.8, 0.66, 0.62], bright: 0.05, rim: 0.14, paint: 1, light: env.light }));
    const cone = once("furCone", () => new THREE.ConeGeometry(1, 1, 9, 1).translate(0, 0.5, 0)), Yv = new THREE.Vector3(0, 1, 0);
    for (let row = 0; row < 2; row++) { const n = row ? 15 : 12;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + 0.28 + row * 0.21, fr = Math.max(0, Math.cos(a)), r = gr * (0.84 + 0.3 * randS(seed, 20 + i + row * 17)) * (row ? 0.82 : 1);
        const rad = mc.e1.clone().multiplyScalar(Math.cos(a)).addScaledVector(mc.e2, Math.sin(a));
        const p = mc.p.clone().addScaledVector(rad, R + row * 0.1).addScaledVector(mc.tan, 0.03 * Math.sin(i * 2.3) - 0.1 * fr - row * 0.13);
        const b = new THREE.Mesh(ballFine, furMat); b.position.copy(p); b.scale.setScalar(r); const h = new THREE.Mesh(ballFine, inkInner); h.position.copy(p); h.scale.setScalar(r + 0.03); g.add(b, h);
        const dir = rad.clone().multiplyScalar(0.9).addScaledVector(mc.tan, (row ? -0.75 : 0.1) + 0.35 * (randS(seed, 60 + i + row * 31) - 0.5)).addScaledVector(mc.e2, 0.3 * Math.sin(i * 1.9 + row) - 0.22 * flap).normalize(), q = new THREE.Quaternion().setFromUnitVectors(Yv, dir), ln = r * (1.75 + 0.7 * randS(seed, 90 + i + row * 13));
        const c1 = new THREE.Mesh(cone, furMat); c1.position.copy(p).addScaledVector(dir, r * 0.35); c1.quaternion.copy(q); c1.scale.set(r * 0.74, ln, r * 0.74);
        const c2 = new THREE.Mesh(cone, inkInner); c2.position.copy(p).addScaledVector(dir, r * 0.35 - 0.012); c2.quaternion.copy(q); c2.scale.set(r * 0.74 + 0.028, ln + 0.07, r * 0.74 + 0.028); g.add(c1, c2);
      } }
  }
  void ball;

  // --- head: white ball, pushed towards the camera so it covers the top of the torso (closed ink ring, no neck) ---
  const toCam = cam.clone().sub(jt.head); const dist = toCam.length(); toCam.normalize();
  const BIAS = 0.42, kc = 1 - BIAS / dist;
  const head = new THREE.Group();
  head.position.copy(jt.head).addScaledVector(toCam, BIAS); head.scale.setScalar(kc);
  const headTurn = pose.head?.turn ?? pose.turn;
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), jt.headAxis).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), headTurn));
  const skinMat = once(`skin|${sty.skin}|${kl}`, () => paintMat({ color: sty.skin, shade: sty.skinShade, bright: 0.012, rim: 0.0, paint: 0.3, light: env.light }));
  // ink ring: a disc facing the camera in the plane of the head centre, in front of the torso (closed ring, sheet §1);
  // it sits 0.013 D lower: the line is 1.5 times thicker at the chin (sheet §3)
  const yf0 = jt.headAxis.clone().addScaledVector(toCam, -jt.headAxis.dot(toCam)).normalize(), xf0 = new THREE.Vector3().crossVectors(yf0, toCam);
  const ring = new THREE.Mesh(once(`gRing3|${seed}`, () => ringGeo(seed)), ink);
  ring.position.copy(head.position); ring.scale.setScalar(kc);
  ring.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xf0, yf0, toCam)); g.add(ring);
  // skin: irregular ball facing the camera (the head outline does not turn with the body)
  const skin = new THREE.Mesh(once(`gSkin|${seed}`, () => skinGeo(seed)), skinMat); skin.position.copy(head.position); skin.scale.setScalar(kc); skin.quaternion.copy(ring.quaternion); g.add(skin);
  // bandana: cap with polka dots, gradient and a sheen patch; ink edge; knot at the back
  if (sty.hair) head.add(makeHair(sty.hair, env.light));
  if (sty.hat) { const o = makeHat(sty.hat, env.light); o.position.y += pose.head?.hatY ?? 0; o.rotation.x += pose.head?.hatTilt ?? 0; head.add(o); }
  if (sty.hat === undefined) {
    const bandanaMat = once(`band|${sty.bandana}|${kl}`, () => paintMat({ map: bandanaTex(sty.bandana, sty.dots, CAP_R, CAP_THETA, limBandanaU), shade: [0.72, 0.56, 0.62], bright: 0.04, rim: 0.1, sheen: 0.5, paint: 1, light: env.light }));
    const bandanaPlainMat = once(`bandP|${sty.bandana}|${kl}`, () => paintMat({ color: sty.bandana, shade: [0.72, 0.56, 0.62], bright: 0.04, rim: 0.1, paint: 1, light: env.light }));
    const bandana = new THREE.Group(); bandana.position.y = CAP_Y + (pose.head?.hatY ?? 0); bandana.rotation.x = CAP_TILT + (pose.head?.hatTilt ?? 0); head.add(bandana);
    bandana.add(new THREE.Mesh(once("gCap3", () => bandanaCapGeo(0)), bandanaMat), new THREE.Mesh(once("gCapH3", () => bandanaCapGeo(0.042)), inkInner));
    const yb = CAP_RY * Math.cos(CAP_THETA), rb = CAP_R * Math.sin(CAP_THETA);
    bandana.add(new THREE.Mesh(once("gEdge3", () => edgeGeo(CAP_R, CAP_RY, limBandana, { extra: 0.004, radius: 0.027, n: 192 })), ink)); // ink edge: follows the bandana down to the nape
    const az = 2.3, nx = Math.sin(az) * (rb + 0.07), nz = Math.cos(az) * (rb + 0.07);
    const piece = (x: number, y: number, z: number, sx: number, sy: number, sz: number, rz: number) => {
      const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.set(0.25, 0, rz);
      const a = new THREE.Mesh(ballFine, bandanaPlainMat); a.scale.set(sx, sy, sz);
      const b = new THREE.Mesh(ballFine, inkInner); b.scale.set(sx + 0.03, sy + 0.03, sz + 0.03);
      grp.add(a, b); bandana.add(grp);
    };
    piece(nx, yb + 0.0, nz, 0.062, 0.062, 0.06, 0);
    piece(nx + 0.09, yb - 0.12, nz - 0.05, 0.05, 0.14, 0.022, 0.65); // flat loops of the knot
    piece(nx - 0.03, yb - 0.15, nz - 0.08, 0.046, 0.13, 0.022, -0.2);
  }
  // --- loose hairs, ponytail and the eye-patch strap: they hang from the head and turn with it ---
  const swing = pose.head?.swing ?? 0;
  if (sty.hairs) for (let i = 0; i < sty.hairs; i++) {
    const a = (i - (sty.hairs - 1) / 2) * 0.34, d = i % 2 ? 1 : -1, x0 = Math.sin(a) * 0.2, y0 = 0.455 * Math.cos(a * 0.9), L = 0.2 + 0.1 * randS(seed, 30 + i);
    stroke(head, bg, [new THREE.Vector3(x0, y0 - 0.03, 0.05), new THREE.Vector3(x0 + d * 0.02, y0 + L * 0.7, 0.05), new THREE.Vector3(x0 + d * (0.1 + 0.25 * L) + swing * 0.1, y0 + L, 0.05), new THREE.Vector3(x0 + d * (0.2 + 0.5 * L) + swing * 0.2, y0 + L * 0.55 - Math.abs(swing) * 0.03, 0.05)], 0.0125, ink);
  }
  if (sty.earring) {   // earring: small gold hoop hanging from the side of the head
    const ar = sty.earring, gA = once("hoopG", () => new THREE.TorusGeometry(0.052, 0.015, 8, 20)), gAh = once("hoopGh", () => new THREE.TorusGeometry(0.052, 0.027, 8, 20));
    const mA = once(`hoop|${ar.color ?? "#F2B92E"}|${kl}`, () => paintMat({ color: ar.color ?? "#F2B92E", shade: [0.8, 0.6, 0.46], bright: 0.12, rim: 0.16, paint: 1, light: env.light }));
    const p = new THREE.Vector3(ar.side * 0.468, -0.2 - 0.008 * Math.abs(swing), 0.1), a1 = new THREE.Mesh(gA, mA), a2 = new THREE.Mesh(gAh, inkInner);
    for (const o of [a1, a2]) { o.position.copy(p); o.rotation.set(0, ar.side * 0.5, 0.25 * swing); head.add(o); }
  }
  if (sty.ponytail) {   // tarred braid: black, THIN, with a bow; it falls close to the nape and sways with the head
    const co = sty.ponytail, az = co.az ?? -2.3, L = co.length ?? 0.44, h = new THREE.Vector3(Math.sin(az), 0, Math.cos(az)), lat = new THREE.Vector3(Math.cos(az), 0, -Math.sin(az));
    const p0 = new THREE.Vector3(0.455 * Math.sin(az), -0.2, 0.455 * Math.cos(az)), N = 9; let end = p0;
    const braidMat = once(`braid|${co.color}|${kl}`, () => paintMat({ color: co.color, shade: [0.6, 0.6, 0.78], bright: 0.14, rim: 0.22, paint: 1, light: env.light }));
    const bowMat = once(`braidB|${co.band}|${kl}`, () => paintMat({ color: co.band, shade: [0.7, 0.58, 0.64], bright: 0.04, rim: 0.1, paint: 1, light: env.light }));
    const pt = (t: number) => p0.clone().addScaledVector(h, 0.035 + 0.03 * Math.sin(Math.PI * Math.min(1, t * 1.6))).addScaledVector(lat, swing * 0.26 * t * t).add(new THREE.Vector3(0, -0.03 - L * t + 0.05 * Math.abs(swing) * t * t, 0));
    for (let i = 0; i < N; i++) {   // links of the braid, alternating from one side to the other
      const t = i / (N - 1), r = 0.036 - 0.014 * t, p = pt(t).addScaledVector(lat, (i % 2 ? 1 : -1) * 0.011 * (1 - t));
      const b = new THREE.Mesh(ballFine, braidMat); b.position.copy(p); b.scale.set(r, r * 1.5, r); const hh = new THREE.Mesh(ballFine, inkInner); hh.position.copy(p); hh.scale.set(r + 0.02, r * 1.5 + 0.02, r + 0.02); head.add(b, hh); end = p;
    }
    const knot = pt(0.04);   // bow: knot and two loops, with two ends hanging down
    for (const [dx2, dy2, sx, sy] of [[0, 0, 0.03, 0.03], [-0.06, 0.012, 0.045, 0.028], [0.06, 0.012, 0.045, 0.028], [-0.028, -0.06, 0.016, 0.04], [0.028, -0.06, 0.016, 0.04]] as const) {
      const p = knot.clone().addScaledVector(lat, dx2).addScaledVector(h, 0.012).add(new THREE.Vector3(0, dy2, 0));
      const b = new THREE.Mesh(ballFine, bowMat); b.position.copy(p); b.scale.set(sx, sy, 0.022); b.lookAt(p.clone().add(h)); const hh = new THREE.Mesh(ballFine, inkInner); hh.position.copy(p); hh.scale.set(sx + 0.018, sy + 0.018, 0.04); hh.quaternion.copy(b.quaternion); head.add(b, hh);
    }
    g.userData.ponytail = end.clone().multiplyScalar(kc).applyQuaternion(head.quaternion).add(head.position);   // tip of the ponytail in the world (to tie it)
  }
  if (pose.face.patch) {   // the eye-patch strap at the back: an arc over the hair that continues the line of the face canvas
    const q = pose.face.patch, px = (q.p * 0.285) / 2, py = (pose.face.eyesY ?? 0) - (q.raise ?? 0) + 0.004, k = 0.64 * Math.max(-1, Math.min(1, q.p)), pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i++) {
      const phi = 2.05 + ((2 * Math.PI - 4.1) * i) / 16; let R = 0.55, y = 0;
      for (let j = 0; j < 3; j++) { y = -(py + k * (R * Math.sin(phi) - px)); R = 0.56 * Math.sqrt(Math.max(0.06, 1 - (y / 0.53) * (y / 0.53))); }
      pts.push(new THREE.Vector3(R * Math.sin(phi), y, R * Math.cos(phi)));
    }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.014, 6, false); trash.push(geo); head.add(new THREE.Mesh(geo, once("strap", () => inkMat("#1F1A22"))));
  }
  g.add(head);

  // --- face: a layer facing the camera; the features slide k·t and compress 1 − k·|t| (k = 0.5); from behind there is no face ---
  const camAz = Math.atan2(toCam.x, toCam.z);
  let rel = headTurn - camAz; rel = Math.atan2(Math.sin(rel), Math.cos(rel));
  const a = Math.abs(rel), sg = Math.sign(rel);
  if (a < 2.6) {
    const K = 0.5;
    const G60 = Math.PI / 3, G90 = Math.PI / 2;
    const slide = a <= G60 ? K * Math.sin(a) : a <= G90 ? 0.433 + 0.42 * ((a - G60) / (G90 - G60)) : 0.853 + 0.17 * ((a - G90) / (Math.PI / 4)); // in R: k·sin up to 60°, then to the edge
    const comp = Math.max(0.3, 1 - K * Math.min(1, a <= Math.PI / 2 ? Math.sin(a) : 1 + (a - Math.PI / 2)));
    const tex = faceTex(pose.face, (sg * slide) / 2, pose.head?.faceY ?? 0, comp, sty.skin, sty.mark); trash.push(tex);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false }); trash.push(mat);
    // with the camera closer than ~1.2 D to the head the face layer sat <0.05 m from the lens and the near plane clipped it:
    //  the face vanished. Now the layer never comes closer than 0.2 D (0.1 m) to the camera, without going behind the front of the head (≈ kc·(dist − 0.52)); the size on screen does not change.
    const AHEAD = 0.57, dCam = Math.max(dist - (BIAS + AHEAD), Math.min(0.2, 0.6 * kc * (dist - 0.52))), kf = dCam / dist;
    const face = new THREE.Mesh(once("gFace", () => new THREE.PlaneGeometry(1.05, 1.05)), mat);
    face.position.copy(jt.head).addScaledVector(toCam, dist - dCam); face.scale.setScalar(kf);
    const yf = jt.headAxis.clone().addScaledVector(toCam, -jt.headAxis.dot(toCam)).normalize(), xf = new THREE.Vector3().crossVectors(yf, toCam);
    face.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xf, yf, toCam));
    face.renderOrder = 5; g.add(face);
    if (pose.face.cigar && (pose.face.cigar.nose ?? 0) > 0.01) {   // smoke out of the nose: two jets that drop and open out
      const pu = pose.face.cigar, nz = pu.nose!, th = once("blobTex", () => blobTex()), b0 = face.position.clone().addScaledVector(xf, ((sg * slide) / 2) * kf).addScaledVector(yf, -((pose.face.eyesY ?? 0) + (pose.head?.faceY ?? 0) + 0.125) * kf);
      for (const l of [-1, 1]) for (let i = 0; i < 4; i++) {
        const e = (((pu.t / 16 + i / 4) % 1) + 1) % 1, mh = new THREE.MeshBasicMaterial({ map: th, color: "#F4F0EA", transparent: true, opacity: 0.62 * Math.min(1, e * 6) * (1 - e) * nz, depthWrite: false, toneMapped: false }); trash.push(mh);
        const m = new THREE.Mesh(once("gSmoke", () => new THREE.PlaneGeometry(1, 1)), mh);
        m.position.copy(b0).addScaledVector(xf, l * (0.025 + 0.2 * e) * kf).addScaledVector(yf, -(0.02 + 0.2 * e - 0.16 * e * e) * kf); m.scale.setScalar((0.05 + 0.17 * e) * kf); m.quaternion.copy(face.quaternion); m.renderOrder = 7; g.add(m);
        const mo = new THREE.MeshBasicMaterial({ map: th, color: "#7A7390", transparent: true, opacity: 0.5 * mh.opacity, depthWrite: false, toneMapped: false }); trash.push(mo);
        const m2 = new THREE.Mesh(m.geometry, mo); m2.position.copy(m.position); m2.scale.copy(m.scale).multiplyScalar(1.22); m2.quaternion.copy(m.quaternion); m2.renderOrder = 6; g.add(m2);
      }
    }
    if (pose.face.cigar) {   // cigar smoke: soft puffs rising from the tip, in the plane of the face
      const pu = pose.face.cigar, pp = cigarTip(pose.face, (sg * slide) / 2, pose.head?.faceY ?? 0, comp), up = new THREE.Vector3(0, 1, 0).addScaledVector(toCam, -toCam.y).normalize();
      const base = face.position.clone().addScaledVector(xf, pp[0] * kf).addScaledVector(yf, -pp[1] * kf), th = once("blobTex", () => blobTex());
      for (let i = 0; i < 5; i++) {
        const e = (((pu.t / 34 + i / 5) % 1) + 1) % 1, mh = new THREE.MeshBasicMaterial({ map: th, color: "#F4F0EA", transparent: true, opacity: 0.6 * Math.min(1, e * 7) * (1 - e) * (pu.smoke ?? 1), depthWrite: false, toneMapped: false }); trash.push(mh);
        const m = new THREE.Mesh(once("gSmoke", () => new THREE.PlaneGeometry(1, 1)), mh);
        m.position.copy(base).addScaledVector(up, (0.05 + 0.75 * e) * kf).addScaledVector(xf, (0.07 * Math.sin(e * 6 + i * 2.1) + 0.12 * e) * kf);
        m.scale.setScalar((0.08 + 0.22 * e) * kf); m.quaternion.copy(face.quaternion); m.renderOrder = 7; g.add(m);
        const mo = new THREE.MeshBasicMaterial({ map: th, color: "#7A7390", transparent: true, opacity: 0.55 * mh.opacity, depthWrite: false, toneMapped: false }); trash.push(mo);   // mauve rim: the smoke also reads over a light sky
        const m2 = new THREE.Mesh(m.geometry, mo); m2.position.copy(m.position); m2.scale.copy(m.scale).multiplyScalar(1.22); m2.quaternion.copy(m.quaternion); m2.renderOrder = 6; g.add(m2);
      }
    }
  }

  // --- contact shadow: a blob under the body, shifted away from the light, and a tighter one under each planted foot ---
  const y0 = env.ground ?? 0, ts = once("blobTex", () => blobTex());
  const shadowMat = once(`shadow|${env.shadow}|${env.shadowStrength}`, () => new THREE.MeshBasicMaterial({ map: ts, color: env.shadow ?? "#3A2018", transparent: true, opacity: env.shadowStrength ?? 0.42, depthWrite: false, toneMapped: false }));
  const plane = once("gPlane", () => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2));
  const blob = (x: number, z: number, sx: number, sz: number, order: number) => { const m = new THREE.Mesh(plane, shadowMat); m.position.set(x, y0 + 0.004 * order, z); m.scale.set(sx, 1, sz); m.renderOrder = -2 + order; g.add(m); };
  const lx = -env.light[0], lz = -env.light[2], ll = Math.hypot(lx, lz) || 1, height = Math.max(0, pose.hips[1] - y0);
  const mx = (jt.ankleR.x + jt.ankleL.x) / 2 * 0.5 + pose.hips[0] * 0.5, mz = (jt.ankleR.z + jt.ankleL.z) / 2 * 0.5 + pose.hips[2] * 0.5, stretch = env.shadowLength ?? 1;
  if (stretch > 1) { // low light: a long blob turned away from the light
    const m = new THREE.Mesh(plane, shadowMat); m.position.set(mx + (lx / ll) * 0.36 * stretch, y0 + 0.004, mz + (lz / ll) * 0.36 * stretch); m.scale.set(1.05, 1, 1.1 * stretch); m.rotation.y = Math.atan2(lx, lz); m.renderOrder = -1; g.add(m);
  } else blob(mx + (lx / ll) * 0.22, mz + (lz / ll) * 0.22, 1.5 - height * 0.15, 0.8, 1);
  for (const [t, p] of [[jt.ankleR, jt.toeR], [jt.ankleL, jt.toeL]] as const) {
    const h = t.y - y0; if (h > 0.3) continue;
    blob((t.x + p.x) / 2, (t.z + p.z) / 2, 0.5 * (1 - h), 0.3 * (1 - h), 2);
  }
  if (sty.size && sty.size !== 1) {   // taller from the feet: the ground does not move
    const ys = Math.min(jt.ankleR.y, jt.ankleL.y, jt.toeR.y, jt.toeL.y) - M.stroke * 1.1, k = sty.size;
    g.scale.setScalar(k); g.position.set(pose.hips[0] * (1 - k), ys * (1 - k), pose.hips[2] * (1 - k)); g.userData.size = { k, pivot: [pose.hips[0], ys, pose.hips[2]] };
  }
  applySiteLight(g, env.site); // also with no site: it resets the shared cached materials to neutral
  g.userData.trash = trash; g.userData.joints = jt;
  return g;
}

export function disposeCharacter(g: THREE.Object3D) {
  for (const b of (g.userData.trash ?? []) as { dispose: () => void }[]) b.dispose();
}
```
</file>

<file path="kit/character/debug.ts">
```typescript
// character · debug: draws the solved skeleton (joints as dots, bones as lines) on top of the character.
// Off by default. Turn it on per character with <Character3 skeleton /> or for every character with setSkeletonDebug(true).
// It is drawn without depth test, so it shows through the body: use it to check planted feet, knee/elbow direction and arm reach.
import * as THREE from "three";
import { DIM, type Joints } from "./skeleton";

let globalDebug = false;
/** Turns the skeleton overlay on or off for every Character3 that does not set its own `skeleton` prop. */
export function setSkeletonDebug(on: boolean) { globalDebug = on; }
export function skeletonDebugDefault() { return globalDebug; }

const JOINT_COLOR = "#FFD400", BONE_COLOR = "#00E5FF", SPINE_COLOR = "#FF3DCB";

/** Builds the overlay for a character group made by buildCharacter (it reads g.userData.joints) and adds it as a child.
 *  Its geometries and materials go to g.userData.trash, so disposeCharacter() frees them too. */
export function addSkeletonOverlay(g: THREE.Object3D, jointRadius = 0.035): THREE.Group | null {
  const jt = g.userData.joints as Joints | undefined;
  if (!jt) return null;
  const trash = (g.userData.trash ??= []) as { dispose: () => void }[];
  const over = new THREE.Group(); over.name = "skeleton-debug"; over.renderOrder = 999;
  const mat = (color: string) => { const m = new THREE.LineBasicMaterial({ color, depthTest: false, depthWrite: false, transparent: true, toneMapped: false }); trash.push(m); return m; };
  const dotMat = new THREE.MeshBasicMaterial({ color: JOINT_COLOR, depthTest: false, depthWrite: false, transparent: true, toneMapped: false }); trash.push(dotMat);
  const dotGeo = new THREE.SphereGeometry(jointRadius, 10, 8); trash.push(dotGeo);

  // spine sampled along its curve, plus chin → head centre
  const spinePts: THREE.Vector3[] = [];
  for (let i = 0; i <= 12; i++) spinePts.push(jt.spine(i / 12).p);
  const shoulderMid = jt.spine(DIM.shoulderS / DIM.spineLen).p, hipMid = jt.spine(DIM.hipS / DIM.spineLen).p;
  const bones: [THREE.Vector3, THREE.Vector3][] = [
    [jt.chin, jt.head],
    [shoulderMid, jt.shoulderR], [shoulderMid, jt.shoulderL],
    [jt.shoulderR, jt.elbowR], [jt.elbowR, jt.handR],
    [jt.shoulderL, jt.elbowL], [jt.elbowL, jt.handL],
    [hipMid, jt.hipR], [hipMid, jt.hipL],
    [jt.hipR, jt.kneeR], [jt.kneeR, jt.ankleR], [jt.ankleR, jt.toeR],
    [jt.hipL, jt.kneeL], [jt.kneeL, jt.ankleL], [jt.ankleL, jt.toeL],
  ];
  const spineGeo = new THREE.BufferGeometry().setFromPoints(spinePts); trash.push(spineGeo);
  const spineLine = new THREE.Line(spineGeo, mat(SPINE_COLOR)); spineLine.renderOrder = 999; over.add(spineLine);
  const boneGeo = new THREE.BufferGeometry().setFromPoints(bones.flat()); trash.push(boneGeo);
  const boneLines = new THREE.LineSegments(boneGeo, mat(BONE_COLOR)); boneLines.renderOrder = 999; over.add(boneLines);
  const joints = [jt.head, jt.chin, shoulderMid, hipMid, spinePts[0], jt.shoulderR, jt.shoulderL, jt.elbowR, jt.elbowL, jt.handR, jt.handL, jt.hipR, jt.hipL, jt.kneeR, jt.kneeL, jt.ankleR, jt.ankleL, jt.toeR, jt.toeL];
  for (const p of joints) { const m = new THREE.Mesh(dotGeo, dotMat); m.position.copy(p); m.renderOrder = 1000; over.add(m); }
  // the character group may be scaled from the feet (style.size): the joints are in the unscaled frame, so the overlay lives inside the group
  g.add(over);
  return over;
}
```
</file>

<file path="kit/character/hats.ts">
```typescript
// character · hats and hair: PAINTED volumes (2-3 tones with a brush edge and a light sheen patch) with a thick ink shell (sheet §7).
// Head coordinates: origin at its centre, +y up, +z the face, unit D. Built once and cloned.
import * as THREE from "three";
import { paintMat, inkMat, INK } from "./paint";
import type { V3 } from "./skeleton";

export type Hat =
  | { t: "straw"; color: string; band: string }
  | { t: "tricorn"; color: string; trim: string };
/** Hair: a cap that reaches `theta` at the front (rad from the crown) with a spiky fringe and covers down to the nape at the back; `tufts` = spikes with volume; `fall` = long lock that drops over one eye. */
export interface Hair { color: string; theta: number; amp?: number; spikes?: number; tufts?: number; vol?: number; fall?: { phi: number; width: number; length: number } }

const cache = new Map<string, THREE.Object3D>();
type P2 = [number, number];
type Mod = (r: number, y: number, phi: number) => P2;

/** Solid of revolution from an (r, y) profile, from the top outwards; the seam is at the back (u = 0.5 at the front). `mod` deforms by angle. */
function lathe(profile: P2[], seg: number, mod?: Mod): THREE.BufferGeometry {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], n = profile.length, W = seg + 1;
  for (let i = 0; i < n; i++) for (let j = 0; j <= seg; j++) {
    const phi = (j / seg) * Math.PI * 2 - Math.PI; let [r, y] = profile[i]; if (mod) [r, y] = mod(r, y, phi);
    pos.push(r * Math.sin(phi), y, r * Math.cos(phi)); uv.push(j / seg, 1 - i / (n - 1));
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = i * W + j, b = a + W, c = a + 1, d = b + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/** Profile inflated outwards by T: the ink shell. */
const inflate = (p: P2[], T: number): P2[] => p.map((q, i) => {
  const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
  return [Math.max(0, q[0] - ty * T), q[1] + tx * T] as P2;
});
const painted = (color: string, light: V3, shade: [number, number, number] = [0.74, 0.6, 0.62]) => paintMat({ color, shade, bright: 0.04, rim: 0.1, sheen: 0.5, paint: 1, light, side: THREE.DoubleSide });

const STRAW: P2[] = [[0, 0.4], [0.14, 0.395], [0.27, 0.365], [0.36, 0.3], [0.415, 0.2], [0.43, 0.08], [0.44, 0.045], [0.52, 0.03], [0.66, 0.022], [0.78, 0.034], [0.83, 0.03], [0.8, 0.005], [0.66, -0.008], [0.44, 0.0], [0, 0.0]];
const TRI: P2[] = [[0, 0.25], [0.2, 0.24], [0.33, 0.19], [0.4, 0.08], [0.42, 0.01], [0.5, 0.0], [0.65, 0.0], [0.8, 0.0], [0.85, -0.012], [0.8, -0.028], [0.6, -0.03], [0.42, -0.03], [0, -0.03]];
/** Tricorn: the brim turns up on three sides (front and ±120°) and leaves three points. */
const modTri: Mod = (r, y, phi) => { const b = Math.min(1, Math.max(0, (r - 0.42) / 0.43)), l = 0.5 + 0.5 * Math.cos(3 * phi); return [r <= 0.42 ? r : 0.42 + (r - 0.42) * (1 - 0.42 * l), y + 0.34 * Math.pow(b, 1.3) * l]; };

export function makeHat(o: Hat, light: V3): THREE.Object3D {
  const k = JSON.stringify([o, light]); const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), inner = inkMat(INK, THREE.BackSide), ink = inkMat(INK);
  if (o.t === "straw") {
    g.add(new THREE.Mesh(lathe(STRAW, 56), painted(o.color, light, [0.8, 0.62, 0.5])), new THREE.Mesh(lathe(inflate(STRAW, 0.04), 56), inner));
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.428, 0.445, 0.11, 48, 1, true), painted(o.band, light)); band.position.y = 0.13; g.add(band);
    for (const [yy, rr] of [[0.185, 0.426], [0.075, 0.448]]) { const a = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.012, 6, 56).rotateX(Math.PI / 2), ink); a.position.y = yy; g.add(a); }
    g.position.y = 0.235; g.rotation.x = -0.13;
  } else {
    g.add(new THREE.Mesh(lathe(TRI, 72, modTri), painted(o.color, light, [0.66, 0.6, 0.78])), new THREE.Mesh(lathe(inflate(TRI, 0.04), 72, modTri), inner));
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 72; i++) { const phi = (i / 72) * Math.PI * 2, [r, yy] = modTri(0.845, -0.006, phi); pts.push(new THREE.Vector3(r * Math.sin(phi), yy, r * Math.cos(phi))); }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 144, 0.026, 6, true), painted(o.trim, light, [0.8, 0.62, 0.45])));
    g.position.y = 0.225; g.rotation.x = -0.1;
  }
  cache.set(k, g); return g.clone();
}

/** How much "behind" an angle is: 0 at the front and the sides (|phi| ≤ 90°), 1 from ~115° to the nape. Seen from the front nothing changes. */
export function backness(phi: number): number {
  const d = Math.abs(Math.atan2(Math.sin(phi), Math.cos(phi))), x = Math.min(1, Math.max(0, (d - 1.51) / 0.45)); // starts at 86.5°: seen from behind the drop line stays on the far side of the outline
  return 1 - (1 - x) * (1 - x); // starts sharply at 90° (seen from behind no thread of skin is left on the edge) and eases into the nape
}
/** Point on the head ellipsoid; `vol` only swells the crown (it fades towards the equator so the outline does not get fatter). */
function capPoint(R: number, RY: number, theta: number, phi: number, extra: number, vol: number, low?: [number, number, number]): [number, number, number] {
  // low = [t0, t1, e]: below t0-t1 the ink shell thins down to e, so the thin outline of the head does not get fatter
  let ex = extra; if (low) { const k = Math.min(1, Math.max(0, (theta - low[0]) / (low[1] - low[0]))); ex = extra + (low[2] - extra) * k * k * (3 - 2 * k); }
  const x = Math.min(1, Math.max(0, (theta - 1.1) / 0.4)), v = vol * (1 - x * x * (3 - 2 * x)) + ex;
  return [(R + v) * Math.sin(theta) * Math.sin(phi), (RY + v) * Math.cos(theta), (R + v) * Math.sin(theta) * Math.cos(phi)];
}
export interface CapOpts { extra?: number; more?: number; seg?: number; rows?: number; phi0?: number; vTot?: number; vol?: number; low?: [number, number, number] }
/** Cap over the head from the crown down to lim(phi) (rad): used for hair and the bandana, which drop down to the nape at the back.
 *  phi = u·2π + phi0 (0 = the face); v = 1 at the top and 0 at the edge, or 1 − theta/vTot if vTot is given. */
export function capGeo(R: number, RY: number, lim: (phi: number) => number, o: CapOpts = {}): THREE.BufferGeometry {
  const SEG = o.seg ?? 96, ROWS = o.rows ?? 28, W = SEG + 1, ex = o.extra ?? 0, vol = o.vol ?? 0, phi0 = o.phi0 ?? -Math.PI;
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= ROWS; i++) for (let j = 0; j <= SEG; j++) {
    const phi = (j / SEG) * Math.PI * 2 + phi0, t = ((lim(phi) + (o.more ?? 0)) * i) / ROWS, q = capPoint(R, RY, t, phi, ex, vol, o.low);
    const n = new THREE.Vector3(q[0] / (R * R), q[1] / (RY * RY), q[2] / (R * R)).normalize();
    pos.push(q[0], q[1], q[2]); nor.push(n.x, n.y, n.z); uv.push(j / SEG, o.vTot ? 1 - t / o.vTot : 1 - i / ROWS);
  }
  for (let i = 0; i < ROWS; i++) for (let j = 0; j < SEG; j++) { const a = i * W + j, b = a + W, c = a + 1, d = b + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
}
/** Ink line of constant thickness along the edge lim(phi) (also where the edge drops almost vertically towards the nape). */
export function edgeGeo(R: number, RY: number, lim: (phi: number) => number, o: { extra?: number; radius: number; vol?: number; n?: number }): THREE.BufferGeometry {
  const n = o.n ?? 240, pts: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) { const phi = (i / n) * Math.PI * 2 - Math.PI; pts.push(new THREE.Vector3(...capPoint(R, RY, lim(phi), phi, o.extra ?? 0, o.vol ?? 0))); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), n * 2, o.radius, 6, true);
}

const HAIR_R = 0.513, HAIR_RY = 0.479, HAIR_NAPE = 2.9;
/** Hair: painted cap that leaves the face free at the front (hairline at `theta`, with spikes) and covers the whole head down to the nape at the back;
 *  at 90° half the head shows hair and, with a hat, it peeks out underneath at the back. */
export function makeHair(p: Hair, light: V3): THREE.Object3D {
  const k = JSON.stringify([p, light]); const y = cache.get(k); if (y) return y.clone();
  const vol = p.vol ?? 0, g = new THREE.Group();
  const lim = (phi: number) => {
    const s = backness(phi), u = ((((phi / (2 * Math.PI)) * (p.spikes ?? 0)) % 1) + 1) % 1, zig = Math.abs(u * 2 - 1) * 2 - 1;
    let t = p.theta + (p.amp ?? 0) * zig * (1 - s);
    if (p.fall) { let d = Math.abs(phi - p.fall.phi); if (d > Math.PI) d = 2 * Math.PI - d; if (d < p.fall.width) t += p.fall.length * (0.5 + 0.5 * Math.cos((Math.PI * d) / p.fall.width)); }
    return t + (HAIR_NAPE - p.theta) * s;
  };
  // sheenBack: seen from behind, the cap's sheen is the same soft narrow patch that shows from the front (not a huge light patch on the nape)
  const mat = paintMat({ color: p.color, shade: [0.62, 0.64, 0.74], bright: 0.05, rim: 0.1, sheen: 0.45, sheenBack: 1, paint: 1, light, side: THREE.DoubleSide }), inner = inkMat(INK, THREE.BackSide);
  const spikeMat = (phi: number) => paintMat({ color: p.color, shade: [0.62, 0.64, 0.74], bright: 0.05, rim: 0.1, sheen: 0.45 * (1 - 0.6 * backness(phi)), paint: 1, light, side: THREE.DoubleSide }); // the cones do not carry the cap's u
  g.add(new THREE.Mesh(capGeo(HAIR_R, HAIR_RY, lim, { seg: 176, vol }), mat), new THREE.Mesh(capGeo(HAIR_R, HAIR_RY, lim, { seg: 176, vol, extra: 0.04, more: 0.05, low: [1.05, 1.4, 0.008] }), inner));
  g.add(new THREE.Mesh(edgeGeo(HAIR_R, HAIR_RY, (phi) => lim(phi) + 0.023, { extra: 0.004, radius: 0.0145, vol, n: 352 }), inkMat(INK))); // ink line along the hairline
  // short spikes only on the crown (top silhouette), same material as the cap
  const n = p.tufts ?? 0, cone = new THREE.ConeGeometry(0.085, 0.17, 20), coneInk = new THREE.ConeGeometry(0.12, 0.245, 20), Y = new THREE.Vector3(0, 1, 0), R = HAIR_R + vol, RY = HAIR_RY + vol;
  for (let i = 0; i < n; i++) {
    const phi = i === 0 ? 0.5 : -Math.PI + ((i - 0.5) * 2 * Math.PI) / (n - 1) + 0.25 * Math.sin(i * 2.1), theta = i === 0 ? 0.04 : 0.34;
    const q = capPoint(HAIR_R, HAIR_RY, theta, phi, 0, vol), nor = new THREE.Vector3(q[0] / R, q[1] / RY, q[2] / R).normalize(), dir = nor.clone().add(new THREE.Vector3(0, 0.4, 0)).normalize();
    const m = new THREE.Group(); m.position.set(q[0], q[1], q[2]).addScaledVector(dir, 0.045); m.quaternion.setFromUnitVectors(Y, dir); m.scale.setScalar(0.85 + (0.3 * ((i * 5) % 4)) / 3);
    const h = new THREE.Mesh(coneInk, inner); h.position.y = 0.012; m.add(new THREE.Mesh(cone, spikeMat(phi)), h); g.add(m);
  }
  cache.set(k, g); return g.clone();
}
```
</file>

<file path="kit/character/loose_eyes.ts">
```typescript
// character · loose eyes (blind view gag): a pair of white eyes acting on their own over black. Drawn on a canvas, on a plane that faces the camera.
import * as THREE from "three";

/** open 0-1 · size = scale · cut 0-1 = upper lid coming down · cutAng (rad, + = angry: drops on the inside) · pupil = offset −1..1 (null = no pupil)
 *  · pupilSize = pupil size (1 = normal) · arc 0-1 = closed in an arc (relief) · sep = separation in D */
export interface LooseEyes { open: number; size?: number; cut?: number; cutAng?: number; pupil?: [number, number] | null; pupilSize?: number; arc?: number; sep?: number }
export const EYES_W = 0.9, EYES_H = 0.45;   // D covered by the plane

export function drawLooseEyes(o: LooseEyes): HTMLCanvasElement {
  const W = 432, H = 216, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d")!, k = W / EYES_W;
  x.translate(W / 2, H / 2); x.scale(k, k); x.lineCap = "round";
  const size = o.size ?? 1, sep = o.sep ?? 0.3, rx = 0.092 * size, ry = 0.112 * size * Math.max(o.open, 0.05), arc = o.arc ?? 0;
  for (const side of [-1, 1]) {
    x.save(); x.translate((side * sep) / 2, 0);
    if (arc > 0.5) { x.strokeStyle = "#F6F3EA"; x.lineWidth = 0.026; x.beginPath(); x.moveTo(-rx, -0.01); x.quadraticCurveTo(0, 0.07 * size, rx, -0.01); x.stroke(); x.restore(); continue; }
    const ang = -side * (o.cutAng ?? 0);
    x.save(); x.rotate(ang); x.beginPath(); x.rect(-1, -ry + 2 * ry * (o.cut ?? 0) - Math.abs(Math.sin(ang)) * rx * 0.5, 2, 2); x.clip(); x.rotate(-ang);
    x.fillStyle = "#F6F3EA"; x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); x.fill();
    if (o.pupil !== null) { const p = o.pupil ?? [0, 0], r = 0.03 * size * (o.pupilSize ?? 1); x.fillStyle = "#0A080C"; x.beginPath(); x.ellipse(p[0] * rx * 0.55, p[1] * ry * 0.5, r, Math.min(r, ry * 0.8), 0, 0, Math.PI * 2); x.fill(); }
    x.restore(); x.restore();
  }
  return c;
}
/** Plane of EYES_W × EYES_H D with the eyes; the caller places it and faces it to the camera (rotation order YXZ). Dispose through userData.trash. */
export function makeLooseEyes(o: LooseEyes): THREE.Mesh {
  const t = new THREE.CanvasTexture(drawLooseEyes(o)); t.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false }), geo = new THREE.PlaneGeometry(EYES_W, EYES_H);
  const m = new THREE.Mesh(geo, mat); m.rotation.order = "YXZ"; m.userData.trash = [t, mat, geo]; return m;
}
```
</file>

<file path="kit/character/motion.ts">
```typescript
// character · motion: walking with planted feet, blinks and face changes. Everything is a pure function of the frame (sheet §11).
import type { Face, MouthShape, Foot, V3 } from "./skeleton";

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const ramp = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/** Step measured on the target style: 10.6 f (sheet §11). */
export const STEP_F = 10.6;
const ANKLE = 0.034;

type XZ = [number, number];
/** Three-stride plan: the R foot lands on R[0] → R[1] → R[2] and the L foot on L[0] → L[1]. Each station is a fixed point in the world. */
export interface WalkPlan { f0: number; R: [XZ, XZ, XZ]; L: [XZ, XZ]; headR: [number, number, number]; headL: [number, number]; height: number; drop: number }

/** Default stations: stride L between the feet at each double support (sheet: 1.07-1.25 D). */
export function stations(origin: XZ, heading: number, L: number, width: number): { R: [XZ, XZ, XZ]; L: [XZ, XZ] } {
  const u: XZ = [Math.sin(heading), Math.cos(heading)], r: XZ = [-Math.cos(heading), Math.sin(heading)];
  const p = (s: number, lat: number): XZ => [origin[0] + u[0] * s + r[0] * lat, origin[1] + u[1] * s + r[1] * lat];
  return { R: [p(-0.08, width), p(L, width), p(2 * L - 0.14, width)], L: [p(0.06, -width), p(2 * L + 0.06, -width)] };
}

export function swingFoot(q: number, a: XZ, b: XZ, ra: number, rb: number, lift: number): Foot {
  const e = smooth(q);
  const y = ANKLE + lift * Math.sin(Math.PI * Math.pow(clamp(q), 0.8));
  const toe = 1.0 * Math.sin(Math.PI * q) * (1 - q) - 0.45 * Math.sin(Math.PI * clamp((q - 0.62) / 0.38));
  return { p: [mix(a[0], b[0], e), y, mix(a[1], b[1], e)], heading: mix(ra, rb, e), toe };
}
const planted = (a: XZ, r: number): Foot => ({ p: [a[0], ANKLE, a[1]], heading: r, toe: 0 });

/** Returns hips and feet at frame f. While planted, each foot ALWAYS returns the same world point (planted feet). */
export function walk(pl: WalkPlan, f: number) {
  const T = STEP_F, tau = clamp(f - pl.f0, 0, 3 * T), k = Math.min(2, Math.floor(tau / T)), q = clamp(tau / T - k);
  const footR = k === 0 ? swingFoot(q, pl.R[0], pl.R[1], pl.headR[0], pl.headR[1], 0.34) : k === 1 ? planted(pl.R[1], pl.headR[1]) : swingFoot(q, pl.R[1], pl.R[2], pl.headR[1], pl.headR[2], 0.26);
  const footL = k === 1 ? swingFoot(q, pl.L[0], pl.L[1], pl.headL[0], pl.headL[1], 0.42) : planted(k === 0 ? pl.L[0] : pl.L[1], k === 0 ? pl.headL[0] : pl.headL[1]);
  const m = (a: XZ, b: XZ): XZ => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const knots = [m(pl.R[0], pl.L[0]), m(pl.R[1], pl.L[0]), m(pl.R[1], pl.L[1]), m(pl.R[2], pl.L[1])];
  const x = mix(knots[k][0], knots[k + 1][0], q), z = mix(knots[k][1], knots[k + 1][1], q);
  const env = ramp(tau, 0, T / 2) * (1 - ramp(tau, 2.5 * T, 3 * T));
  const phi = (Math.PI * tau) / T;
  // the head drops when the foot lands and rises on the passing step: a bounce of `drop` peak to peak (sheet: 0.18 D)
  const y = pl.height - pl.drop * Math.pow(Math.cos(phi), 2) * env;
  return { hips: [x, y, z] as V3, footR, footL, env, phi, forwardR: -Math.cos(phi) * env };
}

/** 4 f blink that starts at each frame in `when`. */
export function blinkAt(f: number, when: number[]): number {
  for (const c of when) { const d = f - c; if (d >= 0 && d < 4) return [0.65, 1, 1, 0.5][Math.floor(d)]; }
  return 0;
}

/** Face change in ~10 f: the eyes change inside a blink (f3-f6) and the mouth afterwards (f6-f8), with an in-between drawing. */
export function faceChange(a: Face, b: Face, q: number): Face {
  if (q <= 0) return a; if (q >= 1) return b;
  const blink = q < 0.25 ? 0 : q < 0.42 ? (q - 0.25) / 0.17 : q < 0.6 ? 1 - (q - 0.42) / 0.18 : 0;
  const eyes = q < 0.42 ? a : b, mouth = q < 0.68 ? a : b;
  return {
    ...eyes, blink: Math.max(blink, eyes.blink ?? 0),
    mouth: mouth.mouth, mouthTilt: mouth.mouthTilt, mouthX: mouth.mouthX,
    mouthScale: q < 0.68 ? 1 - 0.4 * ramp(q, 0.5, 0.68) : 0.55 + 0.45 * ramp(q, 0.68, 0.9),
    mouthOpen: q < 0.68 ? mouth.mouthOpen : mix(0.35, mouth.mouthOpen ?? 1, ramp(q, 0.68, 0.95)),
  };
}

/** Walk of n steps in a straight line with planted feet (generalises `walk`): the right foot takes the even steps. The last step closes next to the other foot and opens the toes. */
export interface StepPlan { f0: number; origin: XZ; heading: number; L: number; width: number; steps: number; height: number; drop: number; splay?: number; close?: number }
export function stepWalk(pl: StepPlan, f: number) {
  const T = STEP_F, n = pl.steps, tau = clamp(f - pl.f0, 0, n * T), k = Math.min(n - 1, Math.floor(tau / T)), q = clamp(tau / T - k);
  const u: XZ = [Math.sin(pl.heading), Math.cos(pl.heading)], r: XZ = [-Math.cos(pl.heading), Math.sin(pl.heading)];
  const splay = pl.splay ?? 0.4, end = (n - 1) * pl.L + (pl.close ?? 0.14);
  const st = (side: number, j: number): { p: XZ; hd: number } => {
    const mine = side > 0 ? Math.ceil(j / 2) : Math.floor(j / 2), total = side > 0 ? Math.ceil(n / 2) : Math.floor(n / 2);
    const lastIsMine = side > 0 ? (n - 1) % 2 === 0 : (n - 1) % 2 === 1, done = mine >= total;
    let s = mine === 0 ? (side > 0 ? -0.08 : 0.06) : side > 0 ? (2 * mine - 1) * pl.L : 2 * mine * pl.L;
    if (done && lastIsMine) s = end;
    const lat = side * pl.width * (done ? 1.5 : 1);
    return { p: [pl.origin[0] + u[0] * s + r[0] * lat, pl.origin[1] + u[1] * s + r[1] * lat], hd: pl.heading - (done ? side * splay : 0) };
  };
  const foot = (side: number): Foot => {
    const a = st(side, k), b = st(side, k + 1), moves = side > 0 ? k % 2 === 0 : k % 2 === 1;
    return moves ? swingFoot(q, a.p, b.p, a.hd, b.hd, k === n - 1 ? 0.26 : k % 2 ? 0.42 : 0.34) : planted(a.p, a.hd);
  };
  const knot = (j: number): XZ => { const a = st(1, j).p, b = st(-1, j).p; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  const n0 = knot(k), n1 = knot(k + 1);
  const env = ramp(tau, 0, T / 2) * (1 - ramp(tau, (n - 0.5) * T, n * T)), phi = (Math.PI * tau) / T;
  return { hips: [mix(n0[0], n1[0], q), pl.height - pl.drop * Math.pow(Math.cos(phi), 2) * env, mix(n0[1], n1[1], q)] as V3, footR: foot(1), footL: foot(-1), env, phi, forwardR: -Math.cos(phi) * env };
}

// ---------- mouth while talking (sheet §6): 9 shapes, one per syllable, changing in 1 frame ----------
export interface Word { t: string; f0: number; f1: number }
export const MOUTHS: Record<string, MouthShape> = {
  closed: { w: 0.12, h: 0 }, M: { w: 0.085, h: 0 },
  A: { w: 0.2, h: 0.17, teeth: 1, tongue: 1 }, E: { w: 0.24, h: 0.09, teeth: 1 }, I: { w: 0.2, h: 0.055, teeth: 1 },
  O: { w: 0.12, h: 0.14, round: 1 }, U: { w: 0.075, h: 0.08, round: 1 }, L: { w: 0.16, h: 0.12, tongue: 1 }, F: { w: 0.15, h: 0.04, teeth: 1 },
};
function syllables(t: string): { vowel: string; close?: string }[] {
  const out: { vowel: string; close?: string }[] = [], re = /([^aeiouy]*)([aeiouy]+)/g, w = t.toLowerCase();
  let m: RegExpExecArray | null;
  while ((m = re.exec(w))) {
    const c = m[1], v = m[2][0];
    out.push({ vowel: v === "a" ? "A" : v === "e" ? "E" : v === "i" || v === "y" ? "I" : v === "o" ? "O" : "U", close: /[mbp]/.test(c) ? "M" : /[fv]/.test(c) ? "F" : /[lntd]/.test(c) ? "L" : undefined });
  }
  return out.length ? out : [{ vowel: "E" }];
}
/** Pure function: mouth shape at frame f. Inside each word there is one shape per syllable that snaps in (1 f) on its first frame; the closing consonant (m/b/p, f/v, l/n/t/d) takes that first frame if the syllable lasts ≥ 2 f. Between words, closed. */
export function talk(f: number, words: Word[]): { shape: string; mouth: MouthShape; talking: boolean } {
  for (const p of words) {
    if (f < p.f0 || f >= p.f1) continue;
    const syl = syllables(p.t), n = syl.length, dur = (p.f1 - p.f0) / n, i = Math.min(n - 1, Math.floor((f - p.f0) / dur)), s = syl[i];
    const shape = s.close && dur >= 2 && f - (p.f0 + i * dur) < 1 ? s.close : s.vowel;
    return { shape, mouth: MOUTHS[shape], talking: true };
  }
  return { shape: "closed", mouth: MOUTHS.closed, talking: false };
}
```
</file>

<file path="kit/character/paint.ts">
```typescript
// character · paint: materials with a soft gradient that follows the light, clothes and bandana textures, and the face drawing.
// Colours from the character sheet §8. Colours are computed and written in sRGB as they are (no tone mapping).
import * as THREE from "three";
import type { Face } from "./skeleton";

export const INK = "#321D26"; // sheet §3
export const HAND_INK = "#2E1415";  // sheet §5
const FACE_INK = "#2B1820";

const rgb = (h: string) => { const c = parseInt(h.slice(1), 16); return new THREE.Vector3(((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255); };

const VERT = `
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying vec3 vW;
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FRAG = `
uniform vec3 uColor; uniform sampler2D uMap; uniform float uUseMap;
uniform vec3 uShade; uniform float uBright; uniform float uRim; uniform float uSheen; uniform float uPaint; uniform vec3 uLight; uniform float uSheenBack;
// site light (neutral by default: 1,1,1 and no lamps = the approved look as it is): colour of the key light on the lit side,
// tint of the shaded side and up to 2 point lamps (lantern, match) that warm the side facing them
uniform vec3 uLightColor; uniform vec3 uAmbient; uniform vec3 uPLP[2]; uniform vec3 uPLC[2]; uniform float uPLF[2]; uniform float uPLR[2];
// in world METRES (vW): grate = sun coming through a barred hatch (stripes on the character); spot = point light with a strong falloff (match)
uniform vec4 uGrA; uniform vec4 uGrB; uniform vec3 uGrDir; uniform vec3 uGrC; uniform vec3 uSpotP; uniform vec3 uSpotC; uniform float uSpotF; uniform float uSpotR;
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying vec3 vW;
void main(){
  vec3 base = uUseMap > 0.5 ? texture2D(uMap, vUv).rgb : uColor;
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 L = normalize(uLight); vec3 V = normalize(vV);
  // painted (uPaint): the shadow edge wobbles like a brush stroke and there is a second shadow patch with an edge; the sheen is a light patch of tone, not a plastic highlight
  float pulse = uPaint * (0.20 * sin(vUv.x * 18.85 + vUv.y * 7.0) * sin(vUv.y * 11.0 + 1.3) + 0.09 * sin(vUv.x * 31.42 + 2.0 + vUv.y * 4.0));
  float nl = dot(N, L) + pulse;
  float s = smoothstep(0.35, -0.7, nl);            // continuous gradient towards the side away from the light
  s = max(s, uPaint * 0.8 * smoothstep(-0.02, -0.22, nl));
  vec3 c = base * mix(vec3(1.0), uShade, s);
  c += uBright * smoothstep(0.15, 1.0, nl);          // lit side
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  c += uRim * fres * max(nl, 0.0);                  // rim of light on the edge that faces the light
  float h = dot(N, normalize(L + V));
  // uSheenBack (hair): at the back (u far from 0.5, same maths as backness() in hats.ts) the sheen narrows and drops, like the soft highlight seen from the front
  float phiU = (vUv.x - 0.5) * 6.2832, dBk = abs(atan(sin(phiU), cos(phiU))), xBk = clamp((dBk - 1.51) / 0.45, 0.0, 1.0);
  float kBk = uSheenBack * (1.0 - (1.0 - xBk) * (1.0 - xBk));
  if (uPaint > 0.0) c += uSheen * (1.0 - 0.8 * kBk) * smoothstep(mix(0.84, 0.9, kBk), mix(0.92, 0.99, kBk), h + pulse * 0.3) * (base * 0.55 + 0.2);
  else c += uSheen * pow(max(h, 0.0), 26.0);          // highlight streak (mug)
  c *= mix(uAmbient, uLightColor, smoothstep(-0.15, 0.55, nl));
  for (int i = 0; i < 2; i++) {
    if (uPLF[i] > 0.0) {
      vec3 d = uPLP[i] - vW; float r = length(d), at = 1.0 - smoothstep(0.0, uPLR[i], r);
      c += base * uPLC[i] * (uPLF[i] * at * at * smoothstep(-0.25, 0.7, dot(N, d / max(r, 1e-4))));
    }
  }
  if (uGrB.z > 0.0) {   // grate: walk from the point towards the sun up to the hatch plane and test whether it falls in a gap between bars and slats
    float t = (uGrA.w - vW.y) / max(-uGrDir.y, 1e-3); vec3 Q = vW - uGrDir * t; float lx = uGrA.y - uGrA.x, u = (Q.x - uGrA.x) / lx;
    float inside = step(0.0, t) * step(0.0, u) * step(u, 1.0) * (1.0 - smoothstep(uGrA.z - 0.03, uGrA.z, abs(Q.z)));
    float cell = fract(u * uGrB.x), dB = min(cell, 1.0 - cell) * lx / uGrB.x, gap = smoothstep(uGrB.y * 0.5, uGrB.y * 0.5 + 0.02, dB);
    if (uGrB.w > 0.0) { float dz = min(min(abs(Q.z + 0.3), abs(Q.z)), abs(Q.z - 0.3)); gap *= smoothstep(0.018, 0.034, dz); }
    c += base * uGrC * (uGrB.z * inside * gap * (0.3 + 0.7 * max(dot(N, -uGrDir), 0.0)));
  }
  if (uSpotF > 0.0) { vec3 d = uSpotP - vW; float r = length(d); c += base * uSpotC * (uSpotF / (1.0 + r * r / (uSpotR * uSpotR))) * smoothstep(-0.25, 0.8, dot(N, d / max(r, 1e-4))); }
  gl_FragColor = vec4(c, 1.0);
}`;

export interface PaintOpts { color?: string; map?: THREE.Texture; shade?: [number, number, number]; bright?: number; rim?: number; sheen?: number; sheenBack?: number; paint?: number; light: [number, number, number]; side?: THREE.Side }
export function paintMat(o: PaintOpts): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, side: o.side ?? THREE.FrontSide,
    uniforms: {
      uColor: { value: rgb(o.color ?? "#ffffff") }, uMap: { value: o.map ?? null }, uUseMap: { value: o.map ? 1 : 0 },
      uShade: { value: new THREE.Vector3(...(o.shade ?? [0.92, 0.89, 0.95])) }, uBright: { value: o.bright ?? 0.02 }, uRim: { value: o.rim ?? 0.06 }, uSheen: { value: o.sheen ?? 0 }, uSheenBack: { value: o.sheenBack ?? 0 }, uPaint: { value: o.paint ?? 0 },
      uLight: { value: new THREE.Vector3(...o.light) },
      uLightColor: { value: new THREE.Vector3(1, 1, 1) }, uAmbient: { value: new THREE.Vector3(1, 1, 1) },
      uPLP: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uPLC: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uPLF: { value: [0, 0] }, uPLR: { value: [1, 1] },
      uGrA: { value: new THREE.Vector4() }, uGrB: { value: new THREE.Vector4() }, uGrDir: { value: new THREE.Vector3(0, -1, 0) }, uGrC: { value: new THREE.Vector3() }, uSpotP: { value: new THREE.Vector3() }, uSpotC: { value: new THREE.Vector3() }, uSpotF: { value: 0 }, uSpotR: { value: 1 },
    },
  });
}
export const inkMat = (color = INK, side: THREE.Side = THREE.FrontSide) => new THREE.MeshBasicMaterial({ color, side: side, toneMapped: false });

const canvas2d = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const canvasTex = (c: HTMLCanvasElement, srgb = false) => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

/** Striped shirt around the torso: u = around (0.5 = front), v = height (0 = hem). 0.2 D stripes like hoops (sheet §7). */
export function stripesTex(a: string, b: string, len: number, button?: string): THREE.Texture {
  const W = 512, H = 1024, c = canvas2d(W, H), x = c.getContext("2d")!;
  x.fillStyle = b; x.fillRect(0, 0, W, H);
  const period = 0.215, band = 0.116; // D: ~5 coloured stripes over a 1.08 D torso (sheet §7)
  x.fillStyle = a;
  for (let s = -0.045; s < len; s += period) {
    const y1 = H * (1 - s / len), y0 = H * (1 - (s + band) / len);
    x.fillRect(0, y0, W, y1 - y0);
  }
  if (button) { // test mark for the turn: a button on the front line
    x.fillStyle = button; x.beginPath();
    x.ellipse(W * 0.5, H * (1 - 0.5 / len), W * 0.05 / (2 * Math.PI * 0.33), H * 0.05 / len, 0, 0, Math.PI * 2); x.fill();
  }
  return canvasTex(c);
}

const rand = (i: number) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };

/** Polka-dot bandana over the skull cap: u = around, v = 1 at the top and 0 at the edge. Painted: darker towards the edge, tone patches and uneven dots. */
export function bandanaTex(color: string, dotColor: string, radius: number, thetaMax: number, edge?: (u: number) => number): THREE.Texture {
  // with `edge` (edge theta per u) the bandana drops at the back: the canvas covers 2·thetaMax and its top half is the same as always
  const W = 1024, H = 512, HT = edge ? 2 * H : H, c = canvas2d(W, HT), x = c.getContext("2d")!;
  x.fillStyle = color; x.fillRect(0, 0, W, HT);
  for (let j = 0; j < 128; j++) { // gradient towards the edge, column by column (the edge drops at the back)
    const L = H * ((edge ? edge((j + 0.5) / 128) : thetaMax) / thetaMax);
    const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, "rgba(255,225,190,0.16)"); g.addColorStop(0.45, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(70,0,40,0.26)");
    x.fillStyle = g; x.fillRect(j * 8, 0, 8, HT);
  }
  for (let i = 0; i < 5; i++) { // brush patches
    const cx = rand(i) * W, cy = (0.45 + 0.5 * rand(i + 9)) * H, r = 90 + 80 * rand(i + 20);
    for (const k of [-1, 0, 1]) { const m = x.createRadialGradient(cx + k * W, cy, 4, cx + k * W, cy, r); m.addColorStop(0, i % 2 ? "rgba(70,0,40,0.16)" : "rgba(255,220,180,0.13)"); m.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = m; x.fillRect(0, 0, W, H); }
  }
  x.fillStyle = dotColor;
  const rows: [number, number, number][] = [[0.22, 3, 0.1], [0.6, 5, 0.0], [0.98, 7, 0.45], [1.3, 8, 0.1]]; // theta, how many, offset
  if (edge) rows.push([1.64, 8, 0.55], [1.98, 7, 0.2], [2.3, 5, 0.6]); // dots on the back drop
  let q = 0;
  for (const [theta0, n, offset] of rows) {
    for (let i = 0; i < n; i++) {
      q++;
      const theta = theta0 + 0.07 * (rand(q) - 0.5), r = 0.029 * (0.75 + 0.55 * rand(q + 50)); // D: ~0.06 D dot, uneven
      const u = ((i + offset + 0.37 + 0.25 * (rand(q + 80) - 0.5)) / n) % 1;
      if (theta > (edge ? edge(u) : thetaMax) - 0.08) continue;
      const y = H * (theta / thetaMax), ry = (r / (radius * thetaMax)) * H, rx = (r / (2 * Math.PI * radius * Math.sin(theta))) * W;
      for (const k of [-1, 0, 1]) { x.beginPath(); x.ellipse((u + k) * W, y, rx, ry, 0, 0, Math.PI * 2); x.fill(); }
    }
  }
  return canvasTex(c);
}

/** Clothes in layers over the torso of revolution (sheet §7: 2-4 big shapes): ang = around in rad (0 = front, + = the character's left), s = height in D from the hem. */
export type Layer =
  | { t: "plain"; color: string }
  | { t: "stripes"; a: string; b: string }
  | { t: "band"; s0: number; s1: number; color: string }
  | { t: "open"; s0: number; s1: number; a0: number; a1: number; inner: string }   // garment open at the front: gap of half-width a0 at the bottom and a1 at the top
  | { t: "panel"; s0: number; s1: number; a: number; color: string }                   // cloth panel at the front (apron)
  | { t: "tail"; ang: number; s0: number; s1: number; width: number; color: string }   // hanging end of a sash
  | { t: "buttons"; ang: number; s0: number; s1: number; n: number; r: number; color: string }
  | { t: "ribs"; s0: number; s1: number; n: number; color: string };              // small curved lines on the sides (skinny body)
export function clothesTex(layers: Layer[], len: number): THREE.Texture {
  const W = 1024, H = 640, c = canvas2d(W, H), x = c.getContext("2d")!;
  const X = (a: number) => W * (a / (2 * Math.PI) + 0.5), Y = (s: number) => H * (1 - s / len), T = (0.027 * H) / len, PX = W / (2 * Math.PI * 0.35);
  x.lineJoin = "round"; x.lineCap = "round"; x.strokeStyle = INK; x.lineWidth = T;
  for (const k of layers) {
    if (k.t === "plain") { x.fillStyle = k.color; x.fillRect(0, 0, W, H); }
    else if (k.t === "stripes") {
      x.fillStyle = k.b; x.fillRect(0, 0, W, H); x.fillStyle = k.a;
      for (let s = -0.045; s < len; s += 0.215) x.fillRect(0, Y(s + 0.116), W, Y(s) - Y(s + 0.116));
    } else if (k.t === "band") {
      x.fillStyle = k.color; x.fillRect(0, Y(k.s1), W, Y(k.s0) - Y(k.s1));
      for (const s of [k.s0, k.s1]) if (s > 0.02 && s < len - 0.02) { x.beginPath(); x.moveTo(-9, Y(s)); x.lineTo(W + 9, Y(s)); x.stroke(); }
    } else if (k.t === "open") {
      const am = (k.a0 + k.a1) / 2 + 0.05, sm = (k.s0 + k.s1) / 2;
      x.fillStyle = k.inner; x.beginPath(); x.moveTo(X(-k.a0), Y(k.s0)); x.quadraticCurveTo(X(-am), Y(sm), X(-k.a1), Y(k.s1)); x.lineTo(X(k.a1), Y(k.s1)); x.quadraticCurveTo(X(am), Y(sm), X(k.a0), Y(k.s0)); x.closePath(); x.fill(); x.stroke();
    } else if (k.t === "panel") {
      x.fillStyle = k.color; x.beginPath(); x.moveTo(X(-k.a), Y(k.s1)); x.lineTo(X(k.a), Y(k.s1)); x.quadraticCurveTo(X(k.a * 1.08), Y((k.s0 + k.s1) / 2), X(k.a * 0.9), Y(k.s0) + 20); x.lineTo(X(-k.a * 0.9), Y(k.s0) + 20); x.quadraticCurveTo(X(-k.a * 1.08), Y((k.s0 + k.s1) / 2), X(-k.a), Y(k.s1)); x.closePath(); x.fill(); x.stroke();
    } else if (k.t === "tail") {
      const x0 = X(k.ang), w = k.width * PX, y1 = Y(k.s1), y0 = Y(k.s0);
      x.fillStyle = k.color; x.beginPath(); x.moveTo(x0 - w * 0.5, y1 - 4); x.lineTo(x0 + w * 0.5, y1 - 4); x.quadraticCurveTo(x0 + w * 0.95, (y0 + y1) / 2, x0 + w * 0.7, y0); x.quadraticCurveTo(x0 + w * 0.1, y0 - w * 0.35, x0 - w * 0.45, y0 - w * 0.1); x.quadraticCurveTo(x0 - w * 0.75, (y0 + y1) / 2, x0 - w * 0.5, y1 - 4); x.closePath(); x.fill(); x.stroke();
    } else if (k.t === "buttons") {
      x.fillStyle = k.color; x.lineWidth = T * 0.6;
      for (let i = 0; i < k.n; i++) { const s = k.n > 1 ? k.s0 + ((k.s1 - k.s0) * i) / (k.n - 1) : k.s0; x.beginPath(); x.ellipse(X(k.ang), Y(s), k.r * PX, (k.r * H) / len, 0, 0, Math.PI * 2); x.fill(); x.stroke(); }
      x.lineWidth = T;
    } else if (k.t === "ribs") {
      x.save(); x.strokeStyle = k.color; x.lineWidth = T * 0.7;
      for (let i = 0; i < k.n; i++) { const s = k.s0 + ((k.s1 - k.s0) * i) / Math.max(1, k.n - 1); for (const sg of [-1, 1]) { x.beginPath(); x.moveTo(X(sg * 0.12), Y(s)); x.quadraticCurveTo(X(sg * 0.5), Y(s - 0.05), X(sg * 0.95), Y(s + 0.01)); x.stroke(); } }
      x.restore();
    }
  }
  return canvasTex(c);
}

/** Soft blob for the contact shadow. */
export function blobTex(): THREE.Texture {
  const c = canvas2d(128, 128), x = c.getContext("2d")!;
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.55, "rgba(255,255,255,0.75)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** Face mark: at most one per character (sheet §12). side: +1 = the character's left eye (right of the image). */
export type Mark = { t: "scar" | "slash" | "patch" | "noEye" | "slashV"; side: 1 | -1 } | { t: "mustache" } | { t: "stitched" };   // slashV: vertical scar over the eye (opens with face.markEye); stitched: horizontal stitched scar under the eyes
type Ctx = CanvasRenderingContext2D;
/** Brush stroke with pressure: thick in the middle and thin at the ends (sheet §3: only the face features taper). */
function penStroke(x: Ctx, ax: number, ay: number, cx: number, cy: number, bx: number, by: number, w: number) {
  let nx = -(by - ay), ny = bx - ax; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
  x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo(cx + nx * w, cy + ny * w, bx, by); x.quadraticCurveTo(cx - nx * w, cy - ny * w, ax, ay); x.closePath(); x.fill();
  x.save(); x.lineWidth = w * 0.45; x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo(cx, cy, bx, by); x.stroke(); x.restore();
}

/** Eye of the vertical scar: closed (lid) or open with a crimson iris and a red glow; the scar runs behind the eye. */
function slashEye(x: Ctx, face: Face, side: number, noSlash = false) {
  const o = face.markEye, ab = o ? Math.min(1, Math.max(0, o.open)) : 0, e = o?.scale ?? 1, b = o?.glow ?? 0;
  if (b > 0.01) { const r = 0.34 * (0.6 + 0.4 * b), g = x.createRadialGradient(0, 0, 0.02, 0, 0, r); g.addColorStop(0, `rgba(255,40,50,${0.62 * b})`); g.addColorStop(0.45, `rgba(225,16,40,${0.3 * b})`); g.addColorStop(1, "rgba(200,0,30,0)"); x.save(); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.fill(); x.restore(); }
  if (!noSlash) x.save(), x.fillStyle = "#3a1a20", x.strokeStyle = "#3a1a20", penStroke(x, side * 0.014, -0.225, -side * 0.016, -0.02, side * 0.01, 0.19, 0.0125), x.restore();
  if (ab < 0.06) { penStroke(x, -0.092, -0.012, 0, 0.034, 0.092, -0.004, 0.03); return; }
  // EXACTLY the kit's normal "moon" eye (lid + half moon, same measurements), with the half moon RED instead of ink
  x.save(); penStroke(x, -0.096 * e, 0, 0, -0.006, 0.096 * e, 0, 0.033);
  x.fillStyle = "#D9141E"; x.beginPath(); x.ellipse(0, 0.004, 0.068 * e, 0.1 * 0.75 * e * ab, 0, 0, Math.PI); x.fill(); x.restore();
}
/** Cigar in the corner of the mouth: base, direction and length in D on the face canvas. */
function cigarGeo(face: Face, dx: number, dy: number, comp: number) {
  const pu = face.cigar!, l = pu.side ?? 1, g = face.mouthTilt ?? 0, mx = 1.43 * dx + (face.mouthX ?? 0) * comp, my = 0.158 + dy * 1.1, a = -0.3 + (pu.ang ?? 0);
  const ux = l * Math.cos(a) * (0.6 + 0.4 * comp), uy = Math.sin(a);
  return { bx: mx + l * 0.085 * comp * Math.cos(g), by: my + 0.014 + l * 0.085 * Math.sin(g), ang: Math.atan2(uy, ux), L: (pu.kind === "cigarette" ? 0.2 : 0.29) * Math.hypot(ux, uy) };
}
/** Tip of the cigar (D, on the face canvas: x to the right of the image, y down): the smoke comes out of here. */
export function cigarTip(face: Face, dx: number, dy: number, comp: number): [number, number] { const q = cigarGeo(face, dx, dy, comp); return [q.bx + Math.cos(q.ang) * q.L, q.by + Math.sin(q.ang) * q.L]; }

/** The face: few ink features, thin and clean (sheet §6). The canvas covers 1.05 D; dx, dy = eye slide in D; comp = compression when turning. */
export function drawFace(face: Face, dx: number, dy: number, comp: number, skin: string, mark?: Mark): HTMLCanvasElement {
  const N = 512, c = canvas2d(N, N), x = c.getContext("2d")!;
  const k = N / 1.05; // px per D
  x.translate(N / 2, N / 2); x.scale(k, k);
  x.save(); x.beginPath(); x.ellipse(0, 0, 0.488, 0.488 * 0.93, 0, 0, Math.PI * 2); x.clip();
  x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = FACE_INK; x.fillStyle = FACE_INK;
  const ey = (face.eyesY ?? 0.0) + dy, sep = 0.285 * comp, blink = Math.min(1, Math.max(0, face.blink ?? 0));
  if (mark && mark.t === "patch") { // the patch strap crosses the head
    const ex = dx + (mark.side * sep) / 2; x.lineWidth = 0.02; x.beginPath(); x.moveTo(ex - mark.side * 0.8, ey - 0.3); x.lineTo(ex + mark.side * 0.4, ey + 0.15); x.stroke();
  }
  for (const side of [-1, 1]) {
    const ex = dx + (side * sep) / 2, m = mark && mark.t !== "mustache" && mark.t !== "stitched" && mark.side === side ? mark.t : null;
    if (m === "noEye") continue;
    x.save(); x.translate(ex, ey); x.scale(comp, 1);
    if (m === "patch") { x.beginPath(); x.ellipse(0, 0.005, 0.1, 0.09, 0, 0, Math.PI * 2); x.fill(); x.restore(); continue; }
    const ab = 1 - blink;
    if (m === "slashV") { slashEye(x, face, side); x.restore(); continue; }
    if (face.brows && m !== "slash") { // no brow over the slash: brow + lid + scar read as a double cross
      x.save(); x.translate(0, -0.118 - face.brows.height); x.rotate(side * face.brows.ang);
      penStroke(x, -0.085, 0.004, 0, -0.014, 0.085, 0.004, 0.027); x.restore();
    }
    const kind = m === "slash" ? "slash" : blink > 0.92 ? "line" : face.eyes;
    if (kind === "slash") {
      // closed eye of the slash: lid curved downwards and the long scar, thin and slightly tilted, pushed outwards (a line + a line read as a cross)
      penStroke(x, -0.092, -0.012, 0, 0.034, 0.092, -0.004, 0.03);
      x.save(); x.lineWidth = 0.008; penStroke(x, side * 0.085, -0.25, side * 0.045, -0.02, side * 0.035, 0.215, 0.011); x.restore();
    } else if (kind === "moon" || kind === "line") {
      penStroke(x, -0.096, 0, 0, -0.006, 0.096, 0, 0.033);
      if (kind === "moon") { x.beginPath(); x.ellipse(0, 0.004, 0.068, 0.1 * (face.lid ?? 0.75) * ab, 0, 0, Math.PI); x.fill(); }
    } else if (kind === "chevron") {
      // the vertex points at the centre of the face: > <
      penStroke(x, side * 0.085, -0.075 * ab, side * 0.005, -0.0375 * ab, -side * 0.075, 0, 0.03); penStroke(x, -side * 0.075, 0, side * 0.005, 0.0375 * ab, side * 0.085, 0.075 * ab, 0.03);
    } else if (kind === "O") {
      // wide-open eyes: tall narrow oval with a thin stroke and a big low pupil (round thick rings read as glasses)
      x.lineWidth = 0.015; x.fillStyle = skin; x.beginPath(); x.ellipse(0, 0, 0.068, 0.098 * Math.max(ab, 0.1), 0, 0, Math.PI * 2); x.fill(); x.stroke();
      x.fillStyle = FACE_INK; x.beginPath(); x.ellipse(0, 0.018 * ab, 0.036, 0.046 * ab, 0, 0, Math.PI * 2); x.fill();
    } else if (kind === "arc") {
      penStroke(x, -0.09, 0.035 * ab, 0, -0.105 * ab, 0.09, 0.035 * ab, 0.032);
    } else if (kind === "blank") {
      // BLANK eyes: round without a pupil, thin stroke (fainted)
      x.save(); x.lineWidth = 0.016; x.fillStyle = "#fbfbf4"; x.beginPath(); x.ellipse(0, 0, 0.078, 0.092 * Math.max(ab, 0.1), 0, 0, Math.PI * 2); x.fill(); x.stroke(); x.restore();
    } else if (kind === "ring") {
      // open, staring eye with a crimson ring iris and a small pupil
      x.save(); x.lineWidth = 0.016; x.fillStyle = "#fbfbf4"; x.beginPath(); x.ellipse(0, 0, 0.082, 0.07 * Math.max(ab, 0.1), 0, 0, Math.PI * 2); x.fill(); x.stroke();
      x.strokeStyle = "#E0101A"; x.lineWidth = 0.02; x.beginPath(); x.arc(0, 0, 0.036, 0, Math.PI * 2); x.stroke(); x.fillStyle = FACE_INK; x.beginPath(); x.arc(0, 0, 0.016, 0, Math.PI * 2); x.fill(); x.restore();
    }
    else if (kind === "big") {
      // huge shiny eyes: light eyeball, sky-blue iris, big pupil and two highlights
      const ry = 0.118 * Math.max(ab, 0.08), mi = face.look ?? [0, 0];
      x.save(); x.lineWidth = 0.016; x.fillStyle = "#F1FAF6"; x.beginPath(); x.ellipse(0, 0, 0.112, ry, 0, 0, Math.PI * 2); x.fill(); x.save(); x.clip();
      const ix = 0.03 * mi[0], iy = 0.012 + 0.03 * mi[1];
      x.fillStyle = "#8FD6E4"; x.beginPath(); x.arc(ix, iy, 0.088, 0, Math.PI * 2); x.fill();
      x.fillStyle = FACE_INK; x.beginPath(); x.arc(ix * 1.25, iy, 0.055, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#ffffff"; x.beginPath(); x.arc(ix - 0.034, iy - 0.04, 0.024, 0, Math.PI * 2); x.fill(); x.beginPath(); x.arc(ix + 0.034, iy + 0.034, 0.011, 0, Math.PI * 2); x.fill();
      x.restore(); x.beginPath(); x.ellipse(0, 0, 0.112, ry, 0, 0, Math.PI * 2); x.stroke(); x.restore();
    }
    if (m === "scar") {   // under the eye: a thin CURVED stroke with TWO cross stitches; it lives on the face canvas, so it turns and slides with the face
      x.save(); x.strokeStyle = "#2a1410"; x.lineCap = "round"; x.lineWidth = 0.0125; x.beginPath(); x.translate(side * 0.05, 0); x.moveTo(-0.046, 0.1); x.quadraticCurveTo(0.002, 0.136, 0.046, 0.096); x.stroke();   // on the cheek under the eye and outwards: it must not touch the eye or the mouth corner
      x.lineWidth = 0.0105; for (const [px, py, a] of [[-0.018, 0.1125, 0.22], [0.02, 0.1115, -0.24]]) { x.beginPath(); x.moveTo(px - 0.019 * Math.sin(a), py - 0.019 * Math.cos(a)); x.lineTo(px + 0.019 * Math.sin(a), py + 0.019 * Math.cos(a)); x.stroke(); }
      x.restore(); }
    x.restore();
  }
  if (face.markEye && face.markEye.side && face.markEye.open >= 0.06) {   // glowing eye on a HEALTHY eye: covers the normal eye and paints the open one on top
    x.save(); x.translate(dx + (face.markEye.side * sep) / 2, ey); x.scale(comp, 1); x.fillStyle = skin; x.beginPath(); x.ellipse(0, -0.005, 0.125, 0.1, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = FACE_INK; slashEye(x, face, face.markEye.side, true); x.restore();
  }
  if (face.locks) {   // loose locks falling from the hair over the forehead and temple
    x.save(); x.fillStyle = face.locks; x.strokeStyle = face.locks;
    penStroke(x, dx - 0.05 * comp, -0.5, dx - 0.2 * comp, -0.3, dx - 0.115 * comp, ey - 0.165, 0.06);
    penStroke(x, dx + 0.16 * comp, -0.5, dx + 0.31 * comp, -0.33, dx + 0.235 * comp, ey - 0.14, 0.052);
    penStroke(x, dx + 0.02 * comp, -0.5, dx + 0.07 * comp, -0.36, dx + 0.035 * comp, ey - 0.225, 0.04);
    penStroke(x, dx - 0.36 * comp - 0.1, -0.36, dx - 0.4 * comp - 0.08, -0.12, dx - 0.36 * comp - 0.085, ey + 0.035, 0.046);
    x.restore();
  }
  if (mark && mark.t === "stitched") {   // horizontal stitched scar from side to side under the eyes; it slides with the face
    // ONE scar from cheek to cheek across the bridge of the nose, with 14 short perpendicular stitches; frown and eye bags marked
    const w = 0.445 * (0.5 + 0.5 * comp), y0 = ey + 0.098, ya = y0 + 0.03, yb = y0 - 0.03, yc = y0 + 0.022;
    x.save(); x.strokeStyle = "#3a1a20"; x.lineWidth = 0.0115; x.beginPath(); x.moveTo(dx - w, ya); x.quadraticCurveTo(dx, yb, dx + w, yc); x.stroke(); x.lineWidth = 0.0085;
    for (let i = 0; i < 14; i++) { const t = (i + 0.5) / 14, u = 1 - t, px = dx - w + 2 * w * t, py = u * u * ya + 2 * u * t * yb + t * t * yc, tx = 2 * w, ty = 2 * u * (yb - ya) + 2 * t * (yc - yb), tl = Math.hypot(tx, ty), nx = -ty / tl, ny = tx / tl, h = 0.0155 + 0.003 * (i % 3); x.beginPath(); x.moveTo(px - nx * h, py - ny * h); x.lineTo(px + nx * h, py + ny * h); x.stroke(); }
    x.strokeStyle = FACE_INK; x.lineWidth = 0.0085; x.globalAlpha = 0.8;
    for (const l of [-1, 1]) { x.beginPath(); x.moveTo(dx + l * 0.022 * comp, ey - 0.15); x.quadraticCurveTo(dx + l * 0.012 * comp, ey - 0.12, dx + l * 0.026 * comp, ey - 0.085); x.stroke();   // frown
      x.beginPath(); x.moveTo(dx + l * (sep / 2 - 0.07 * comp), ey + 0.058); x.quadraticCurveTo(dx + l * sep / 2, ey + 0.074, dx + l * (sep / 2 + 0.075 * comp), ey + 0.05); x.stroke(); }   // eye bag
    x.restore();
  }
  if (face.patch) {   // eye patch with strap: a face piece that moves from one eye to the other; the strap continues behind in 3D (build.ts)
    const q = face.patch, px = dx + (q.p * sep) / 2, py = ey - (q.raise ?? 0) + 0.004, k = 0.64 * Math.max(-1, Math.min(1, q.p));
    x.save(); x.strokeStyle = "#1F1A22"; x.lineWidth = 0.026; x.beginPath(); x.moveTo(px - 0.75, py - 0.75 * k); x.lineTo(px + 0.75, py + 0.75 * k); x.stroke();
    x.translate(px, py); x.rotate((q.tilt ?? 0) + Math.atan(k) * 0.5); x.scale(comp, 1);
    x.fillStyle = "#1F1A22"; x.beginPath(); x.moveTo(-0.108, -0.06); x.quadraticCurveTo(0, -0.095, 0.108, -0.06); x.quadraticCurveTo(0.112, 0.06, 0, 0.108); x.quadraticCurveTo(-0.112, 0.06, -0.108, -0.06); x.closePath(); x.fill();
    x.strokeStyle = "rgba(255,255,255,0.2)"; x.lineWidth = 0.011; x.beginPath(); x.moveTo(-0.075, -0.035); x.quadraticCurveTo(-0.02, -0.062, 0.05, -0.05); x.stroke();
    x.restore();
  }
  // mouth: slides 1.43 times as far as the eyes
  const w0: Record<string, number> = { smirk: 0.07, line: 0.1, wavy: 0.2, teeth: 0.25, o: 0.07, laugh: 0.24, smile: 0.2, talk: 1 };
  const w = w0[face.mouth] * (face.mouthScale ?? 1), open = face.mouthOpen ?? 1;
  x.save(); x.translate(1.43 * dx + (face.mouthX ?? 0) * comp, 0.158 + dy * 1.1); x.rotate(face.mouthTilt ?? 0); x.scale(comp, 1);
  if (mark && mark.t === "mustache") for (const sg of [-1, 1]) { // handlebar mustache: works as the nose (sheet §6)
    x.beginPath(); x.moveTo(0, -0.08); x.bezierCurveTo(sg * 0.06, -0.105, sg * 0.15, -0.06, sg * 0.2, -0.112); x.bezierCurveTo(sg * 0.19, -0.03, sg * 0.08, -0.022, 0, -0.048); x.closePath(); x.fill();
  }
  x.fillStyle = "#5C2027"; x.lineWidth = 0.024;
  if (face.mouth === "smirk") { x.fillStyle = FACE_INK; penStroke(x, -w / 2, 0.008, 0, -0.018, w / 2, 0.01, 0.028); }
  else if (face.mouth === "line") { x.fillStyle = FACE_INK; penStroke(x, -w / 2, 0, 0, 0.003, w / 2, 0, 0.026); }
  else if (face.mouth === "smile") { x.fillStyle = FACE_INK; penStroke(x, -w / 2, -0.01, 0, 0.07, w / 2, -0.02, 0.026); }
  else if (face.mouth === "wavy") {
    x.beginPath(); x.moveTo(-w / 2, 0.01); x.bezierCurveTo(-w * 0.3, -0.05, -w * 0.15, -0.05, 0, 0); x.bezierCurveTo(w * 0.15, 0.05, w * 0.3, 0.05, w / 2, -0.01); x.stroke();
  } else if (face.mouth === "o") { x.beginPath(); x.ellipse(0, 0.01, w / 2, 0.045 * open, 0, 0, Math.PI * 2); x.fill(); x.stroke(); }
  else if (face.mouth === "talk") {
    const h = face.talk ?? { w: 0.12, h: 0 }, a = h.w / 2;
    if (h.h < 0.015) { x.fillStyle = FACE_INK; penStroke(x, -a, 0, 0, 0.004, a, 0, 0.026); }
    else {
      const shape = () => { x.beginPath(); if (h.round) x.ellipse(0, h.h * 0.4, a, h.h / 2, 0, 0, Math.PI * 2); else { x.moveTo(-a, 0); x.quadraticCurveTo(0, -0.014, a, 0); x.quadraticCurveTo(a * 0.85, h.h, 0, h.h); x.quadraticCurveTo(-a * 0.85, h.h, -a, 0); x.closePath(); } };
      shape(); x.fill(); x.save(); shape(); x.clip();
      if (h.tongue) { x.fillStyle = "#E69A9C"; x.beginPath(); x.ellipse(0.01, h.h * 1.02, a * 0.62, h.h * 0.42, 0, 0, Math.PI * 2); x.fill(); }
      if (h.teeth) { x.fillStyle = skin; x.fillRect(-a, -0.03, 2 * a, 0.03 + Math.min(0.032, h.h * 0.38)); }
      x.restore(); shape(); x.stroke();
    }
  }
  else if (face.mouth === "teeth" || face.mouth === "laugh") {
    const depth = (face.mouth === "laugh" ? 0.2 : 0.13) * open;
    const shape = () => { x.beginPath(); x.moveTo(-w / 2, -0.012); x.quadraticCurveTo(0, 0.012, w / 2, -0.03); x.quadraticCurveTo(w * 0.28, depth, -w * 0.08, depth * 0.86); x.quadraticCurveTo(-w * 0.4, depth * 0.62, -w / 2, -0.012); x.closePath(); };
    shape(); x.fill();
    x.save(); shape(); x.clip();
    if (face.mouth === "laugh") { x.fillStyle = "#E69A9C"; x.beginPath(); x.ellipse(w * 0.06, depth * 1.02, w * 0.3, depth * 0.42, 0, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = skin; const toothH = face.mouth === "laugh" ? 0.03 : 0.052;
    x.beginPath(); x.moveTo(-w / 2, -0.04); x.lineTo(w / 2, -0.05); x.lineTo(w / 2, toothH - 0.012); x.quadraticCurveTo(0, toothH + 0.022, -w / 2, toothH); x.closePath(); x.fill();
    if (face.mouth === "teeth") { x.lineWidth = 0.009; for (let i = -1; i <= 2; i++) { x.beginPath(); x.moveTo((i * w) / 5.2, -0.03); x.lineTo((i * w) / 5.2, toothH + 0.03); x.stroke(); } }
    x.restore();
    x.lineWidth = 0.024; shape(); x.stroke();
  }
  x.restore();
  x.restore();   // outside the head clip: the cigar may stick out of the outline
  if (face.cigar) {   // fat cigar or cigarette BITTEN in the mouth corner: shaded cylinder, detailed leaf/paper, ember and ash, and the lips on top
    const pu = face.cigar, cig = pu.kind === "cigarette", q = cigarGeo(face, dx, dy, comp), L = q.L, l2 = pu.side ?? 1;
    const G = cig ? 0.034 : 0.07, br = pu.unlit ? 0 : Math.min(1, Math.max(0, pu.ember ?? 0)), lit = !pu.unlit;
    if (!cig) { x.strokeStyle = FACE_INK; x.lineWidth = 0.02; x.lineCap = "round"; x.beginPath(); x.moveTo(q.bx - l2 * 0.21 * comp, q.by - 0.002); x.quadraticCurveTo(q.bx - l2 * 0.1 * comp, q.by + 0.014, q.bx + l2 * 0.012, q.by - 0.004); x.stroke(); }   // the bored mouth reaches the cigar
    x.save(); x.translate(q.bx, q.by); x.rotate(q.ang); x.lineCap = "butt"; x.lineJoin = "round";
    const cylGrad = (c0: string, c1: string, c2: string, h: number) => { const gr = x.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, c0); gr.addColorStop(0.3, c1); gr.addColorStop(1, c2); return gr; };
    const segment = (a0: number, a1: number, h0: number, h1: number) => { x.beginPath(); x.moveTo(a0, -h0 / 2); x.lineTo(a1, -h1 / 2); x.lineTo(a1, h1 / 2); x.lineTo(a0, h0 / 2); x.closePath(); };
    const h0 = G * (cig ? 1 : 0.86), fc = cig ? (lit ? L * 0.9 : L) : (lit ? L * 0.8 : L), hAt = (u: number) => h0 + (G - h0) * (u / L);
    // soft shadow of the cigar on the skin, only next to the mouth (inside the head)
    { const sg = x.createLinearGradient(0, G * 0.35, 0, G * 0.35 + 0.045); sg.addColorStop(0, "rgba(70,32,22,0.30)"); sg.addColorStop(1, "rgba(70,32,22,0)"); x.fillStyle = sg; x.beginPath(); x.moveTo(-0.01, G * 0.3); x.lineTo(0.1, G * 0.3); x.lineTo(0.08, G * 0.35 + 0.045); x.lineTo(0, G * 0.35 + 0.045); x.closePath(); x.fill(); }
    // ink outline of the whole body
    x.fillStyle = FACE_INK; segment(0, L + 0.012, h0 + 0.024, G + 0.024); x.fill();
    if (cig) {   // white paper with a cream filter and its line
      x.fillStyle = cylGrad("#FFFFFF", "#F4F1EC", "#BDB7B0", G); segment(0.004, fc, h0, G); x.fill();
      x.fillStyle = cylGrad("#F6E7C4", "#E6CF9A", "#B79A62", G); segment(0.004, L * 0.3, h0, hAt(L * 0.3)); x.fill();
      x.fillStyle = "rgba(150,110,60,0.55)"; for (const [px, py] of [[0.02, -0.006], [0.035, 0.007], [0.05, -0.002], [0.012, 0.009]]) { x.beginPath(); x.arc(px * L / 0.2, py, 0.0025, 0, 7); x.fill(); }
      x.strokeStyle = "rgba(120,90,50,0.8)"; x.lineWidth = 0.004; x.beginPath(); x.moveTo(L * 0.3, -G / 2); x.lineTo(L * 0.3, G / 2); x.stroke();
    } else {   // tobacco leaf: brown with a top highlight, spiral wraps of the wrapper and a light vein
      x.fillStyle = cylGrad("#B27A4E", "#7E4A2A", "#3E2213", G); segment(0.004, fc, h0, hAt(fc)); x.fill();
      x.save(); segment(0.004, fc, h0, hAt(fc)); x.clip();
      x.strokeStyle = "rgba(48,24,12,0.5)"; x.lineWidth = 0.005; for (let u = 0.1; u < fc; u += 0.042) { x.beginPath(); x.moveTo(u, -G / 2); x.quadraticCurveTo(u + 0.012, 0, u + 0.03, G / 2); x.stroke(); }
      x.strokeStyle = "rgba(255,214,170,0.35)"; x.lineWidth = 0.006; x.beginPath(); x.moveTo(0.1, -G * 0.24); x.quadraticCurveTo(fc * 0.55, -G * 0.3, fc, -G * 0.2); x.stroke();
      x.fillStyle = "rgba(40,20,10,0.25)"; for (const [px, py, pr] of [[0.15, 0.012, 0.006], [0.2, -0.004, 0.004], [0.13, -0.014, 0.004]]) { x.beginPath(); x.arc(px, py, pr, 0, 7); x.fill(); }
      x.restore();
      // cigar band: red ring with gold edges next to the mouth
      const v0 = 0.045, v1 = 0.085; x.fillStyle = cylGrad("#E0484A", "#A3262A", "#5E1014", G); segment(v0, v1, hAt(v0) + 0.004, hAt(v1) + 0.004); x.fill();
      x.fillStyle = cylGrad("#FFE9A0", "#E2B23A", "#8A6414", G); segment(v0, v0 + 0.008, hAt(v0) + 0.006, hAt(v0) + 0.006); x.fill(); segment(v1 - 0.008, v1, hAt(v1) + 0.006, hAt(v1) + 0.006); x.fill();
      x.fillStyle = "#F1C94E"; x.beginPath(); x.arc((v0 + v1) / 2, -G * 0.05, 0.007, 0, 7); x.fill();
    }
    if (lit) {   // ember (a ring that glows with the puff) and grey ash with streaks and a jagged tip
      const e0 = fc - 0.012, glo = br > 0.02 ? `rgb(255,${Math.round(110 + 100 * br)},${Math.round(40 + 70 * br)})` : "#C9481F";
      x.fillStyle = cylGrad("#FF9B4A", glo, "#7A1E0C", G); segment(e0, fc + 0.004, hAt(e0), hAt(fc)); x.fill();
      x.fillStyle = cylGrad("#E6E2DD", "#BDB8B2", "#77726E", G); segment(fc + 0.004, L, hAt(fc) * 0.97, G * 0.95); x.fill();
      x.strokeStyle = "rgba(90,86,84,0.7)"; x.lineWidth = 0.004; for (let k = 0; k < 3; k++) { const u = fc + 0.01 + k * (L - fc) / 3.2; x.beginPath(); x.moveTo(u, -G / 2); x.quadraticCurveTo(u + 0.008, 0, u - 0.004, G / 2); x.stroke(); }
      x.fillStyle = FACE_INK; x.beginPath(); x.ellipse(L + 0.003, 0, G * 0.2 + 0.01, G * 0.5 + 0.01, 0, 0, 7); x.fill();
      x.fillStyle = "#CFCAC4"; x.beginPath(); x.ellipse(L + 0.003, 0, G * 0.2, G * 0.48, 0, 0, 7); x.fill();
      x.fillStyle = "#8F8A86"; for (const [ay, ar] of [[-G * 0.25, G * 0.13], [G * 0.18, G * 0.15], [0, G * 0.09]]) { x.beginPath(); x.arc(L + 0.005, ay, ar, 0, 7); x.fill(); }
      if (br > 0.02) { const gl = x.createRadialGradient(fc, 0, 0.004, fc, 0, 0.14); gl.addColorStop(0, `rgba(255,150,40,${0.75 * br})`); gl.addColorStop(1, "rgba(255,90,20,0)"); x.fillStyle = gl; x.beginPath(); x.arc(fc, 0, 0.14, 0, Math.PI * 2); x.fill(); }
    } else {   // unlit: the cut tobacco shows
      x.fillStyle = FACE_INK; x.beginPath(); x.ellipse(L + 0.002, 0, G * 0.2 + 0.008, G * 0.5 + 0.008, 0, 0, 7); x.fill();
      x.fillStyle = cig ? "#A0703F" : "#5A3219"; x.beginPath(); x.ellipse(L + 0.002, 0, G * 0.2, G * 0.48, 0, 0, 7); x.fill();
    }
    // lips that BITE: flesh of the mouth corner over the end, ink above and below, and their shadow on the cigar
    const lw = cig ? 0.016 : 0.022, hb = h0 / 2;
    x.fillStyle = "rgba(40,18,10,0.35)"; segment(0.012, 0.034, h0, h0); x.fill();   // lip shadow on the cigar
    x.fillStyle = FACE_INK; x.beginPath(); x.ellipse(0.004, 0, cig ? 0.011 : 0.014, hb + (cig ? 0.008 : 0.01), 0, 0, Math.PI * 2); x.fill();   // half-open mouth: the end goes inside
    x.strokeStyle = FACE_INK; x.lineCap = "round";
    x.lineWidth = cig ? 0.011 : 0.014; x.beginPath(); x.moveTo(-lw, -hb * 0.35); x.quadraticCurveTo(0.002, -hb - (cig ? 0.014 : 0.019), lw, -hb - 0.002); x.stroke();   // upper lip squeezing
    x.lineWidth = cig ? 0.009 : 0.012; x.beginPath(); x.moveTo(-lw, hb * 0.35); x.quadraticCurveTo(0.002, hb + (cig ? 0.012 : 0.016), lw, hb + 0.002); x.stroke();     // lower lip, thinner
    x.lineWidth = cig ? 0.011 : 0.014; x.beginPath(); x.moveTo(-lw - 0.016, 0); x.lineTo(-0.006, 0); x.stroke();   // the mouth line reaches the cigar
    x.restore();
  }
  return c;
}
export function faceTex(face: Face, dx: number, dy: number, comp: number, skin: string, mark?: Mark): THREE.Texture {
  const t = new THREE.CanvasTexture(drawFace(face, dx, dy, comp, skin, mark));
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

/** Site light for the character and its props (the set exposes it per frame, see examples/pirate_ship/lights.ts). No fields = neutral (the approved look).
 *  color: colour of the key light (tints the lit side; e.g. an orange evening sun or a blue moon); ambient: multiplier of the shaded side;
 *  lamps: up to 2 lights {pos, color, strength (0-1.5), reach (D)} that warm the side facing them (amber lantern, match). Values per frame. */
export interface Lamp { pos: [number, number, number]; color: string; strength: number; reach: number }
/** sun through a barred hatch, in world METRES: opening from x0 to x1 and from −z to z at height y, n bars of width `bar` (m) along x, slats at z = −0.3/0/0.3 if `slats`; dir = where the light goes (normalised) */
export interface Grate { x0: number; x1: number; z: number; y: number; n: number; bar: number; slats?: boolean; dir: [number, number, number]; color: string; strength: number }
/** point light in world METRES with a strong falloff 1/(1+(r/r0)²): match, candle */
export interface Spot { pos: [number, number, number]; color: string; strength: number; r0: number }
export interface SiteLight { color?: string; ambient?: string; lamps?: Lamp[]; grate?: Grate; spot?: Spot }
const linear = (h: string) => rgb(h);
/** Puts the site light on every painted material of an object (character, hat, props). Pure function of the value: call it every frame. */
export function applySiteLight(obj: THREE.Object3D, l?: SiteLight) {
  const col = l?.color ? linear(l.color) : new THREE.Vector3(1, 1, 1), amb = l?.ambient ? linear(l.ambient) : new THREE.Vector3(1, 1, 1), pl = (l?.lamps ?? []).slice(0, 2);
  obj.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.ShaderMaterial | undefined; const u = m?.uniforms; if (!u?.uLightColor) return;
    u.uLightColor.value.copy(col); u.uAmbient.value.copy(amb);
    for (let i = 0; i < 2; i++) { const p = pl[i]; u.uPLF.value[i] = p ? p.strength : 0; if (p) { u.uPLP.value[i].set(...p.pos); u.uPLC.value[i].copy(linear(p.color)); u.uPLR.value[i] = p.reach; } }
    if (!u.uGrB) return; const rj = l?.grate, fo = l?.spot;
    u.uGrB.value.set(rj?.n ?? 0, rj?.bar ?? 0, rj ? rj.strength : 0, rj?.slats ? 1 : 0); if (rj) { u.uGrA.value.set(rj.x0, rj.x1, rj.z, rj.y); u.uGrDir.value.set(...rj.dir).normalize(); u.uGrC.value.copy(linear(rj.color)); }
    u.uSpotF.value = fo ? fo.strength : 0; if (fo) { u.uSpotP.value.set(...fo.pos); u.uSpotC.value.copy(linear(fo.color)); u.uSpotR.value = fo.r0; }
  });
}
```
</file>

<file path="kit/character/props3.ts">
```typescript
// character · small props: barrel, golden mug and the cast's hand props, painted with the same gradient and ink shell as the character.
import * as THREE from "three";
import { paintMat, inkMat, INK } from "./paint";
import type { V3 } from "./skeleton";

const cache = new Map<string, THREE.Object3D>();

function barrelTex(): THREE.Texture {
  const W = 512, H = 256, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d")!;
  const tones = ["#8A5730", "#7C4D29", "#935F35", "#84522C"];
  const n = 18; for (let i = 0; i < n; i++) { x.fillStyle = tones[(i * 7) % 4]; x.fillRect((i * W) / n, 0, W / n + 1, H); }
  x.fillStyle = "#4E2E1C"; for (let i = 0; i < n; i++) x.fillRect((i * W) / n - 1.5, 0, 3, H);
  x.fillStyle = "#4A4954"; for (const v of [0.2, 0.8]) x.fillRect(0, H * (1 - v) - 9, W, 18);
  x.fillStyle = INK; for (const v of [0.2, 0.8]) { x.fillRect(0, H * (1 - v) - 11, W, 3); x.fillRect(0, H * (1 - v) + 8, W, 3); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}

/** Standing barrel with its base at the origin. */
export function barrel(radius: number, height: number, light: V3): THREE.Object3D {
  const k = `barrel|${radius}|${height}|${light}`; const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), pts: THREE.Vector2[] = [], ptsInk: THREE.Vector2[] = [], T = 0.04;
  for (let i = 0; i <= 16; i++) { const v = i / 16, r = radius * (0.84 + 0.16 * Math.sin(Math.PI * v)); pts.push(new THREE.Vector2(r, v * height)); ptsInk.push(new THREE.Vector2(r + T, v * height + (v - 0.5) * 2 * T)); }
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 40), paintMat({ map: barrelTex(), shade: [0.72, 0.66, 0.7], bright: 0.05, rim: 0.06, light })));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(ptsInk, 40), inkMat(INK, THREE.BackSide)));
  const lid = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.84 - 0.05, 40).rotateX(-Math.PI / 2), inkMat("#5B3A22")); lid.position.y = height - 0.06; g.add(lid);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.84 - 0.02, 0.045, 8, 48).rotateX(Math.PI / 2), paintMat({ color: "#9A6638", shade: [0.75, 0.7, 0.72], light })); lip.position.y = height - 0.02; g.add(lip);
  cache.set(k, g); return g.clone();
}

/** Golden mug. The origin is the point of the handle where the ball hand rests; the body sits towards −x. */
export function mug(light: V3): THREE.Object3D {
  const k = `mug|${light}`; const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), gold = paintMat({ color: "#F2B425", shade: [0.78, 0.6, 0.45], bright: 0.06, rim: 0.12, sheen: 0.3, light }), inner = inkMat(INK, THREE.BackSide);
  const R = 0.17, BH = 0.4, T = 0.035;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.92, BH, 28), gold); body.position.set(-(R + 0.13), 0, 0);
  const bodyInk = new THREE.Mesh(new THREE.CylinderGeometry(R + T, R * 0.92 + T, BH + 2 * T, 28), inner); bodyInk.position.copy(body.position);
  const foam = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.02, R - 0.02, 0.03, 24), inkMat("#FFF3DC")); foam.position.set(body.position.x, BH / 2 + 0.002, 0);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.04, 10, 28), gold); handle.position.set(-0.115, 0, 0);
  const handleInk = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.04 + T, 10, 28), inner); handleInk.position.copy(handle.position);
  g.add(handleInk, handle, bodyInk, body, foam);
  cache.set(k, g); return g.clone();
}

// ---------- cast props: pieces of revolution with an ink shell ----------
const cyl = (g: THREE.Object3D, rBottom: number, rTop: number, len: number, y: number, mat: THREE.Material, T = 0.03) => {
  const a = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, len, 20), mat); a.position.y = y;
  const b = new THREE.Mesh(new THREE.CylinderGeometry(rTop + T, rBottom + T, len + 2 * T, 20), inkMat(INK, THREE.BackSide)); b.position.y = y;
  g.add(b, a);
};
/** Sheathed sword, 1.03 D from end to end. Axis +y: sheath from −0.56 to 0.12, guard at 0.14 and grip up to 0.46. The origin is where it crosses the sash. */
export function sword(sheath: string, grip: string, light: V3): THREE.Object3D {
  const k = `sword|${sheath}|${grip}|${light}`; const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), p = (color: string, sheen = 0) => paintMat({ color, shade: [0.7, 0.64, 0.72], bright: 0.05, rim: 0.1, sheen, paint: sheen ? 1 : 0.5, light });
  cyl(g, 0.03, 0.038, 0.68, -0.22, p(sheath)); cyl(g, 0.072, 0.072, 0.03, 0.14, p("#F2B92E", 0.4), 0.024); cyl(g, 0.034, 0.034, 0.3, 0.305, p(grip));
  cache.set(k, g); return g.clone();
}
/** Frying pan. The origin is the point of the handle where the hand rests; the handle points towards +x. */
export function pan(light: V3): THREE.Object3D {
  const k = `pan|${light}`; const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), iron = paintMat({ color: "#4B4A5E", shade: [0.66, 0.62, 0.72], bright: 0.06, rim: 0.14, sheen: 0.4, paint: 1, light });
  const grip = new THREE.Group(); grip.rotation.z = -Math.PI / 2; cyl(grip, 0.035, 0.035, 0.46, 0.2, paintMat({ color: "#8A5730", shade: [0.7, 0.64, 0.7], light })); g.add(grip);
  const plate = new THREE.Group(); plate.position.x = 0.72; cyl(plate, 0.25, 0.31, 0.08, 0, iron);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.275, 32).rotateX(-Math.PI / 2), inkMat("#33313F")); bottom.position.y = 0.042; plate.add(bottom); g.add(plate);
  cache.set(k, g); return g.clone();
}
/** Three-section spyglass along +y; the hand rests at the origin. */
/** spyglass lens glass (shared by every clone): plain night blue; a video can give it a `map` (reflection) */
export const LENS_MAT = new THREE.MeshBasicMaterial({ color: "#4a78d8", side: THREE.DoubleSide, toneMapped: false });
export function spyglass(light: V3): THREE.Object3D {
  const k = `spyglass|${light}`; const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), brass = paintMat({ color: "#F2B92E", shade: [0.78, 0.6, 0.45], bright: 0.06, rim: 0.12, sheen: 0.4, paint: 1, light }), leather = paintMat({ color: "#7A4326", shade: [0.7, 0.62, 0.68], light });
  cyl(g, 0.05, 0.05, 0.32, -0.02, brass); cyl(g, 0.064, 0.064, 0.26, 0.26, leather); cyl(g, 0.08, 0.08, 0.2, 0.48, brass);
  // the LENS sits at the mouth of the tube (objective): a brass ring and glass. The video can give it a reflection through LENS_MAT.map
  { const box = new THREE.Box3().setFromObject(g), yb = box.max.y, lensRim = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.014, 8, 30), brass); lensRim.rotation.x = Math.PI / 2; lensRim.position.y = yb;
    const glass = new THREE.Mesh(new THREE.CircleGeometry(0.098, 30), LENS_MAT); glass.rotation.x = Math.PI / 2; glass.position.y = yb + 0.004; glass.name = "lens"; g.add(lensRim, glass); }
  cache.set(k, g); return g.clone();
}
/** Wooden spoon along +y; the hand rests at the origin and the bowl sits at +0.5. */
export function spoon(light: V3): THREE.Object3D {
  const k = `spoon|${light}`; const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), wood = paintMat({ color: "#C98B4E", shade: [0.74, 0.64, 0.66], bright: 0.05, rim: 0.1, sheen: 0.3, paint: 1, light });
  cyl(g, 0.02, 0.024, 0.52, 0.15, wood, 0.024);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), wood); bowl.scale.set(0.075, 0.105, 0.035); bowl.position.y = 0.5;
  const bowlInk = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), inkMat(INK, THREE.BackSide)); bowlInk.scale.set(0.1, 0.13, 0.06); bowlInk.position.y = 0.5;
  g.add(bowlInk, bowl);
  cache.set(k, g); return g.clone();
}

/** Golden hook hand. The origin is the wrist; +y comes out of the forearm; the hook curls in the x-y plane, towards +x. Height 0.36 D. */
export function hook(light: V3, color = "#F2B92E"): THREE.Object3D {
  const k = `hook|${color}|${light}`; const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), gold = paintMat({ color, shade: [0.78, 0.58, 0.42], bright: 0.07, rim: 0.14, sheen: 0.45, paint: 1, light }), inner = inkMat(INK, THREE.BackSide);
  cyl(g, 0.085, 0.1, 0.13, 0, gold, 0.026);   // cup over the stump
  const pts = [[0, 0.06], [0, 0.17], [0.035, 0.27], [0.12, 0.335], [0.215, 0.31], [0.265, 0.22], [0.25, 0.13], [0.2, 0.075]].map(([a, b]) => new THREE.Vector3(a, b, 0));
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal"), end = pts[pts.length - 1], tan = curve.getTangent(1).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.034, 10, false), gold), new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.06, 10, false), inner));
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.1, 10), gold); tip.position.copy(end).addScaledVector(tan, 0.05); tip.quaternion.copy(q);
  const tipInk = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.17, 10), inner); tipInk.position.copy(end).addScaledVector(tan, 0.058); tipInk.quaternion.copy(q);
  g.add(tip, tipInk);
  cache.set(k, g); return g.clone();
}
/** Standing gold ring (z axis). The origin is its centre; radius 0.075 D. */
export function goldRing(light: V3): THREE.Object3D {
  const k = `ring|${light}`; const y = cache.get(k); if (y) return y.clone();
  const g = new THREE.Group(), gold = paintMat({ color: "#FFC62E", shade: [0.78, 0.58, 0.42], bright: 0.08, rim: 0.16, sheen: 0.5, paint: 1, light });
  g.add(new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.046, 10, 32), inkMat(INK, THREE.BackSide)), new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.024, 10, 32), gold));
  cache.set(k, g); return g.clone();
}
```
</file>

<file path="kit/character/skeleton.ts">
```typescript
// character · skeleton: the animator's request (hips, lean, feet, hands, face) becomes the joints.
// Built from the measured character sheet (references/character_sheet.md). Unit: D = head width = 1.
// Everything is a pure function of the pose: no state between frames.
import * as THREE from "three";

export type V3 = [number, number, number];

/** Foot: p = ankle (end of the leg stroke), heading = where the hook points (rad, 0 = +z), toe = hook pitch (rad, + = toe down). */
export interface Foot { p: V3; heading: number; toe?: number }

export type Eyes = "moon" | "line" | "chevron" | "O" | "arc" | "blank" | "ring" | "big";   // big: huge shiny eyes (creature)   // blank / ring: the "power glare" gag
export type Mouth = "smirk" | "line" | "wavy" | "teeth" | "o" | "laugh" | "smile" | "talk";
/** Mouth shape while talking (sheet §6): width and height in D; teeth, tongue, round = flags. */
export interface MouthShape { w: number; h: number; teeth?: number; tongue?: number; round?: number }
export interface Face {
  eyes: Eyes;
  lid?: number;        // 0..1, height of the "moon" eye's half moon
  blink?: number;      // 0..1, blink (squashes the eye down to a line)
  mouth: Mouth;
  mouthScale?: number; // mouth width scale (in-between drawing of a change)
  mouthTilt?: number;  // rad
  mouthX?: number;     // D, the mouth's own sideways offset
  mouthOpen?: number;  // 0..1
  brows?: { ang: number; height: number } | null;
  eyesY?: number;      // D, + is down
  talk?: MouthShape;   // with mouth "talk"
  // --- optional face pieces; when missing the face is the standard one ---
  patch?: { p: number; raise?: number; tilt?: number };      // eye patch with strap: p = +1 over the character's left eye, −1 over the right one, in between = moving; raise (D) and tilt (rad)
  markEye?: { open: number; glow?: number; scale?: number; side?: 1 | -1 };   // side: the glowing eye goes on that HEALTHY eye (no slashV)
  locks?: string;      // colour: loose locks of hair over the forehead and temple
  // eye of the "slashV" mark: open 0-1, red glow 0-1, scale = size
  cigar?: { t: number; side?: 1 | -1; ang?: number; smoke?: number; ember?: number; nose?: number; kind?: "cigar" | "cigarette"; unlit?: boolean };   // ember 0-1 = glows (a puff); nose 0-1 = smoke out of the nose
  // cigar in the corner of the mouth: t = frame (moves the smoke), ang = pitch (rad), smoke = 0-1
  look?: [number, number];                                    // "big" eyes: pupil offset (−1..1)
}

export interface Pose3 {
  hips: V3;                   // bottom centre of the bean (shirt hem)
  turn: number;               // body turn (rad); 0 = faces +z
  lean?: [number, number];    // rad, torso lean towards world +x and towards world +z
  bend?: [number, number];    // D, spine bend (world x, z)
  head?: { turn?: number; tilt?: number; dx?: number; dy?: number; faceY?: number; hatY?: number; hatTilt?: number; swing?: number }; // hatY/hatTilt: the bandana is redrawn higher or pushed back
  footR: Foot; footL: Foot;   // R = the character's right, L = left
  handR: V3; handL: V3;
  coat?: number;              // −1..1: sideways swing of the coat tail and fur collar (what the motion drags)
  hook?: number;              // rad: spin of the hook around the forearm (style with `hook`)
  /** RUBBER arm: that side's arm leaves the shoulder and passes through these points (D); the last one is the hand. When missing = normal IK arm. */
  rubber?: { R?: V3[]; L?: V3[]; /** fist scale at the end of the rubber arm (1 if missing) */ fist?: number; /** rubber stroke thickness (× normal; 1.12 if missing) */ r?: number };
  elbowPoleR?: V3; elbowPoleL?: V3; kneePoleR?: V3; kneePoleL?: V3;
  face: Face;
}

/** Measurements in D (sheet §1-§5). */
export const DIM = {
  spineLen: 1.28,  // length of the bean's spine (the top part stays inside the head)
  chin: 1.08,      // from the shirt hem to the chin (sheet §2)
  rmax: 0.365, rtop: 0.31, sb: 0.3, st: 1.06, // bean profile: 0.73 D at the bottom (round seat) and 0.57 D under the chin
  headR: 0.5, headH: 0.93,
  thigh: 0.65, shin: 0.65,        // leg 1.30 D (sheet §4: 1.05-1.4)
  upperArm: 0.66, forearm: 0.46,  // arm 1.12 D (sheet §4: 1.1-1.5); short forearm: the arm bends in a J
  stroke: 0.031,   // stroke radius: thickness 0.062 D (sheet §3: 0.055-0.065)
  hand: 0.08,      // hand-ball radius: 0.16 D (sheet §5: 0.13-0.2)
  foot: 0.22,      // hook (sheet §4: 0.15-0.25)
  inkHead: 0.055, inkTorso: 0.045,
  shoulderS: 0.97, shoulderX: 0.235, hipS: 0.07, hipX: 0.13,
};

const v = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);

/** Analytic two-bone IK (law of cosines) with a pole vector. Constant lengths; never fully straight (capped at 98.5 %). */
export function ik2(root: THREE.Vector3, target: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3) {
  const d = target.clone().sub(root);
  let L = d.length();
  const dir = L > 1e-5 ? d.clone().divideScalar(L) : new THREE.Vector3(0, -1, 0);
  L = Math.min(Math.max(L, Math.abs(l1 - l2) + 0.02), (l1 + l2) * 0.985);
  const tip = root.clone().addScaledVector(dir, L);
  const cosA = (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L);
  const m = l1 * cosA, h = l1 * Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const perp = pole.clone().addScaledVector(dir, -pole.dot(dir));
  if (perp.lengthSq() < 1e-8) perp.set(dir.y, -dir.x, 0.3);
  perp.normalize();
  const joint = root.clone().addScaledVector(dir, m).addScaledVector(perp, h);
  return { joint, tip };
}

export interface Joints {
  spine: (t: number) => { p: THREE.Vector3; tan: THREE.Vector3 };
  front: THREE.Vector3; right: THREE.Vector3;
  chin: THREE.Vector3; head: THREE.Vector3; headAxis: THREE.Vector3;
  shoulderR: THREE.Vector3; shoulderL: THREE.Vector3; elbowR: THREE.Vector3; elbowL: THREE.Vector3; handR: THREE.Vector3; handL: THREE.Vector3;
  hipR: THREE.Vector3; hipL: THREE.Vector3; kneeR: THREE.Vector3; kneeL: THREE.Vector3; ankleR: THREE.Vector3; ankleL: THREE.Vector3;
  toeR: THREE.Vector3; toeL: THREE.Vector3;
}

export function solvePose(pose: Pose3, toCam: THREE.Vector3): Joints {
  const M = DIM;
  const P0 = v(pose.hips);
  const [ax, az] = pose.lean ?? [0, 0];
  const dir = new THREE.Vector3(Math.sin(ax), Math.cos(ax) * Math.cos(az), Math.sin(az) * Math.cos(ax)).normalize();
  const [cx, cz] = pose.bend ?? [0, 0];
  const P2 = P0.clone().addScaledVector(dir, M.spineLen);
  const P1 = P0.clone().addScaledVector(dir, M.spineLen / 2).add(new THREE.Vector3(cx, 0, cz));
  const spine = (t: number) => {
    const u = 1 - t;
    const p = P0.clone().multiplyScalar(u * u).addScaledVector(P1, 2 * u * t).addScaledVector(P2, t * t);
    const tan = P1.clone().sub(P0).multiplyScalar(2 * u).addScaledVector(P2.clone().sub(P1), 2 * t).normalize();
    return { p, tan };
  };
  const g = pose.turn;
  const front = new THREE.Vector3(Math.sin(g), 0, Math.cos(g));
  const right = new THREE.Vector3(-Math.cos(g), 0, Math.sin(g));
  const chin = spine(M.chin / M.spineLen).p;
  const c = pose.head ?? {};
  // the head tilts with the torso (sheet §1) plus its own tilt, seen from the camera (+ = towards screen left)
  const headAxis = spine(1).tan.clone().multiplyScalar(0.8).add(new THREE.Vector3(0, 0.2, 0)).normalize().applyAxisAngle(toCam, c.tilt ?? 0);
  // the bottom edge of the ink ring sits 1.08-1.10 D above the shirt hem (sheet §2)
  const head = chin.clone().addScaledVector(headAxis, 0.455).add(new THREE.Vector3(c.dx ?? 0, c.dy ?? 0, 0));
  const es = spine(M.shoulderS / M.spineLen), eh = spine(M.hipS / M.spineLen);
  const shoulderR = es.p.clone().addScaledVector(right, M.shoulderX), shoulderL = es.p.clone().addScaledVector(right, -M.shoulderX);
  const hipR = eh.p.clone().addScaledVector(right, M.hipX), hipL = eh.p.clone().addScaledVector(right, -M.hipX);
  const down = new THREE.Vector3(0, -0.4, 0);
  const poleER = pose.elbowPoleR ? v(pose.elbowPoleR) : front.clone().multiplyScalar(-0.7).addScaledVector(right, 0.6).add(down);
  const poleEL = pose.elbowPoleL ? v(pose.elbowPoleL) : front.clone().multiplyScalar(-0.7).addScaledVector(right, -0.6).add(down);
  const poleKR = pose.kneePoleR ? v(pose.kneePoleR) : front.clone().addScaledVector(right, 0.3);
  const poleKL = pose.kneePoleL ? v(pose.kneePoleL) : front.clone().addScaledVector(right, -0.3);
  const aR = ik2(shoulderR, v(pose.handR), M.upperArm, M.forearm, poleER), aL = ik2(shoulderL, v(pose.handL), M.upperArm, M.forearm, poleEL);
  const lR = ik2(hipR, v(pose.footR.p), M.thigh, M.shin, poleKR), lL = ik2(hipL, v(pose.footL.p), M.thigh, M.shin, poleKL);
  const toe = (t: THREE.Vector3, foot: Foot) => {
    const k = foot.toe ?? 0;
    return t.clone().add(new THREE.Vector3(Math.sin(foot.heading) * Math.cos(k), -Math.sin(k), Math.cos(foot.heading) * Math.cos(k)).multiplyScalar(M.foot));
  };
  return {
    spine, front, right, chin, head, headAxis,
    shoulderR, shoulderL, elbowR: aR.joint, elbowL: aL.joint, handR: aR.tip, handL: aL.tip,
    hipR, hipL, kneeR: lR.joint, kneeL: lL.joint, ankleR: lR.tip, ankleL: lL.tip,
    toeR: toe(lR.tip, pose.footR), toeL: toe(lL.tip, pose.footL),
  };
}

/** Point relative to the body: to the character's right, up and forward, measured from the shirt hem. */
export function local(hips: V3, turn: number, right: number, up: number, front: number): V3 {
  return [hips[0] - Math.cos(turn) * right + Math.sin(turn) * front, hips[1] + up, hips[2] + Math.sin(turn) * right + Math.cos(turn) * front];
}
```
</file>

<file path="kit/cloth.ts">
```typescript
// KIT · CLOTH: sails and flags with wind. Four corners in the local XY plane (z = belly), a canvas drawing
// (cloths with seams, reef points, bolt rope and anything painted on top), a photo weave (normals of `rough_linen`) and a wind wave in the shader.
//   const s = cloth({ corners: [[0,0],[6,0],[5.4,8],[0,7]], drawing: sailDrawing({ ...}), belly: 0.9 });  s.update(t, sun, sunCol, cam)
// With the sun BEHIND the cloth (seen from the camera) the cloth glows: light passing through it (backlit sails at sunset).
import * as THREE from "three";
import { pbrSet } from "./materials";

export type Drawing = (g: CanvasRenderingContext2D, W: number, H: number) => void;
export type Cloth = THREE.Mesh & { update: (t: number, sun: THREE.Vector3, sunCol: THREE.Color, cam: THREE.Camera, strength?: number) => void };

/** sail of cloths: cream with vertical seams every cloth, a different tone per cloth, reef points, bolt rope and wear at the bottom */
export const sailDrawing = (o: { color?: string; seam?: string; cloths?: number; reefs?: number[]; over?: Drawing; overAlpha?: number; /** tears (torn sail): number of transparent holes */ tears?: number } = {}): Drawing => (g, W, H) => {
  const n = o.cloths ?? 10, col = new THREE.Color(o.color ?? "#efe2c4");
  for (let i = 0; i < n; i++) { const k = 0.94 + 0.09 * Math.abs(Math.sin(i * 12.9898) * 1.7 % 1); const c = col.clone().multiplyScalar(k); g.fillStyle = `#${c.getHexString()}`; g.fillRect((i * W) / n, 0, W / n + 1, H); }
  // soft shading at the bottom and the edge (wear), no dirty stains
  const gr = g.createLinearGradient(0, H, 0, 0); gr.addColorStop(0, "rgba(120,90,50,0.16)"); gr.addColorStop(0.25, "rgba(120,90,50,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = o.seam ?? "rgba(150,120,80,0.55)"; g.lineWidth = Math.max(2, W / 400);
  for (let i = 1; i < n; i++) { const x = (i * W) / n; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); g.beginPath(); g.moveTo(x + 5, 0); g.lineTo(x + 5, H); g.stroke(); }
  for (const r of o.reefs ?? [0.2, 0.32]) { const y = H * (1 - r); g.strokeStyle = "rgba(150,120,80,0.6)"; g.lineWidth = W / 300; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
    g.fillStyle = "#c7a46a"; for (let x = W / 24; x < W; x += W / 12) { g.fillRect(x - 3, y - 2, 6, H / 30); } }
  // painted wrinkles: soft folds coming out of the corners (shadow on one side and light on the other) and a sewn patch
  for (let k = 0; k < 7; k++) { const h = (i: number) => { const v = Math.sin((k + 1) * 57.3 + i * 9.1) * 43758.5; return v - Math.floor(v); };
    const left = k % 2 === 0, x0 = left ? 0 : W, y0 = H * (k < 4 ? 1 : 0), x1 = W * (left ? 0.25 + 0.5 * h(1) : 0.75 - 0.5 * h(1)), y1 = H * (k < 4 ? 0.85 - 0.6 * h(2) : 0.15 + 0.5 * h(2));
    for (const [dx, col] of [[0, "rgba(120,88,52,0.13)"], [W / 110, "rgba(255,250,235,0.2)"]] as const) { g.strokeStyle = col; g.lineWidth = W / 130; g.lineCap = "round"; g.beginPath(); g.moveTo(x0 + dx, y0);
      g.quadraticCurveTo((x0 + x1) / 2 + dx + W * 0.06 * (h(3) - 0.5), (y0 + y1) / 2 + H * 0.05, x1 + dx, y1); g.stroke(); } }
  { const px = W * 0.58, py = H * 0.52, pw = W * 0.11, ph = H * 0.07; g.fillStyle = "rgba(196,170,128,0.55)"; g.fillRect(px, py, pw, ph); g.strokeStyle = "rgba(120,88,52,0.7)"; g.lineWidth = Math.max(2, W / 350); g.setLineDash([W / 90, W / 120]); g.strokeRect(px, py, pw, ph); g.setLineDash([]); }
  if (o.over) { g.save(); g.globalAlpha = o.overAlpha ?? 0.4; o.over(g, W, H); g.restore(); }
  // tears: irregular rips with a frayed edge (transparent; the material uses alphaTest)
  for (let k = 0; k < (o.tears ?? 0); k++) { const h = (i: number) => { const v = Math.sin((k + 1) * 91.7 + i * 12.3) * 43758.5; return v - Math.floor(v); };
    const cx = W * (0.15 + 0.7 * h(1)), cy = H * (0.1 + 0.6 * h(2)), rx = W * (0.08 + 0.12 * h(3)), ry = H * (0.12 + 0.25 * h(4));
    g.save(); g.globalCompositeOperation = "destination-out"; g.beginPath();
    for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2, j = 0.55 + 0.45 * h(10 + i); const x = cx + Math.cos(a) * rx * j, y = cy + Math.sin(a) * ry * (0.6 + 0.4 * h(40 + i)) * (a > Math.PI ? 1.6 : 1); if (i) g.lineTo(x, y); else g.moveTo(x, y); }
    g.closePath(); g.fill(); g.restore();
    g.strokeStyle = "rgba(150,115,70,0.9)"; g.lineWidth = W / 220; g.beginPath(); for (let i = 0; i < 18; i++) { const a = h(70 + i) * Math.PI * 2; g.moveTo(cx + Math.cos(a) * rx * 0.9, cy + Math.sin(a) * ry * 0.9); g.lineTo(cx + Math.cos(a) * rx * 1.15, cy + Math.sin(a) * ry * 1.3); } g.stroke(); }
  g.strokeStyle = "rgba(140,105,60,0.85)"; g.lineWidth = W / 90; g.strokeRect(0, 0, W, H);
};

/** cloth with corners [bottom-left, bottom-right, top-right, top-left] (m, local XY plane). belly = max bulge (m, +z), wind 0-1 = how much it flaps */
export const cloth = (o: { corners: [number, number][]; drawing?: Drawing; belly?: number; wind?: number; seg?: [number, number]; px?: [number, number]; /** bolt rope: a rope sewn on the edge (gives thickness), radius in m; 0 = none */ boltRope?: number; /** cuts out the transparent parts of the drawing (torn sails) */ cutout?: boolean; droop?: number; side?: THREE.Side }): Cloth => {
  const [A, B, C, D] = o.corners, [nu, nv] = o.seg ?? [24, 24], pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv;
    const x0 = A[0] + (B[0] - A[0]) * u, y0 = A[1] + (B[1] - A[1]) * u, x1 = D[0] + (C[0] - D[0]) * u, y1 = D[1] + (C[1] - D[1]) * u;
    pos.push(x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, 0); uv.push(u, v); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, d, a, d, c); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const width = Math.max(Math.hypot(B[0] - A[0], B[1] - A[1]), Math.hypot(C[0] - D[0], C[1] - D[1])), height = Math.max(Math.hypot(D[0] - A[0], D[1] - A[1]), Math.hypot(C[0] - B[0], C[1] - B[1]));
  const [W, H] = o.px ?? [1024, Math.round(1024 * Math.min(2, height / width))], cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d")!; (o.drawing ?? sailDrawing())(g, W, H);
  const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const J = pbrSet("rough_linen"), nor = J.nor.clone(); nor.repeat.set(width / 0.6, height / 0.6); nor.needsUpdate = true;
  const mat = new THREE.MeshStandardMaterial({ map, normalMap: nor, roughness: 0.92, alphaTest: o.cutout ? 0.5 : 0, side: o.side ?? THREE.DoubleSide, shadowSide: THREE.DoubleSide });
  mat.normalScale.setScalar(0.15);   // smooth cloth as in the target style: the weave barely shows
  const U = { uT: { value: 0 }, uBe: { value: o.belly ?? 0.6 }, uWi: { value: o.wind ?? 0.5 }, uW: { value: width }, uH: { value: height }, uTrans: { value: new THREE.Color(0, 0, 0) }, uDroop: { value: o.droop ?? 0 } };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = "uniform float uT, uBe, uWi, uW, uH, uDroop;\n" + sh.vertexShader
      .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
        float su = uv.x, sv = uv.y;   // PI is already a three.js macro
        float wave = 1.0 + uWi * 0.07 * sin(uT * 1.6 + su * 4.0 + sv * 2.0);
        float fl = uWi * 0.05 * sin(uT * 8.5 - su * 14.0 + sv * 5.0) * pow(su, 3.0);
        float zz = uBe * sin(PI * su) * sin(PI * mix(0.15, 1.0, sv)) * wave + fl;
        float dzu = uBe * PI * cos(PI * su) * sin(PI * mix(0.15, 1.0, sv)) * wave + uWi * 0.05 * (-14.0 * cos(uT * 8.5 - su * 14.0 + sv * 5.0) * pow(su, 3.0));
        float dzv = uBe * PI * 0.85 * sin(PI * su) * cos(PI * mix(0.15, 1.0, sv)) * wave;
        objectNormal = normalize(vec3(-dzu / uW, -dzv / uH, 1.0));`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        transformed.z += zz; transformed.y -= uDroop * zz * 0.3;`);
    sh.fragmentShader = "uniform vec3 uTrans;\n" + sh.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        totalEmissiveRadiance += uTrans * diffuseColor.rgb;`);
  };
  mat.customProgramCacheKey = () => "cloth";
  const m = new THREE.Mesh(geo, mat) as unknown as Cloth; m.castShadow = true; m.receiveShadow = true;
  if (o.boltRope) { // edge with the same shape as the belly (without the wind wave): left, bottom (bulging), right and top
    const be = o.belly ?? 0.6, P = (u: number, v: number) => { const x0 = A[0] + (B[0] - A[0]) * u, y0 = A[1] + (B[1] - A[1]) * u, x1 = D[0] + (C[0] - D[0]) * u, y1 = D[1] + (C[1] - D[1]) * u;
      return new THREE.Vector3(x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, be * Math.sin(Math.PI * u) * Math.sin(Math.PI * (0.15 + 0.85 * v))); };
    const pts: THREE.Vector3[] = []; for (let i = 0; i <= 12; i++) pts.push(P(0, 1 - i / 12)); for (let i = 1; i <= 24; i++) pts.push(P(i / 24, 0)); for (let i = 1; i <= 12; i++) pts.push(P(1, i / 12)); for (let i = 1; i <= 23; i++) pts.push(P(1 - i / 24, 1));
    const rel = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 140, o.boltRope, 6, true), new THREE.MeshStandardMaterial({ color: "#b8955f", roughness: 0.9 })); rel.castShadow = true; m.add(rel); }
  const n = new THREE.Vector3(), wp = new THREE.Vector3(), q = new THREE.Quaternion(), vc = new THREE.Vector3();
  m.update = (t, sun, sunCol, cam, strength = 0.5) => {
    U.uT.value = t;
    m.getWorldPosition(wp); m.getWorldQuaternion(q); n.set(0, 0, 1).applyQuaternion(q);
    const lc = Math.sign(n.dot(vc.copy(cam.position).sub(wp))), ls = n.dot(sun);
    // sun on the other side of the cloth from the camera: the cloth lights up (more the more it faces it)
    const k = lc * ls < 0 ? Math.abs(ls) * strength : 0; U.uTrans.value.copy(sunCol).multiplyScalar(k);
  };
  return m;
};
```
</file>

<file path="kit/ink.ts">
```typescript
// KIT · INK. The target style's LINE on the set: every piece (barrel, cannon, rail, hull, pillar)
// gets a dark outline with an almost constant on-screen width, just like the characters. No compositor: an "inverted hull" — the same mesh
// painted on the inside (BackSide) and pushed outwards on screen along a SMOOTHED normal (the average of the normals of the vertices
// that share a position, so hard-edged boxes do not split open at the corners).
//   inkOutline(ship.g, { width: 0.014 });                       // once, after building; anything added later is not inked
//   inkOutline(pillars, { width: 0.25, max: 3 });               // far pieces: width in m, with a cap in px
//   INK.color.set("#070a14")                                     // per time of day (shared by every outline)
// Width: `width` m in the world, clamped between `min` and `max` px (px of a 1920-high frame; it scales with the canvas).
// Not inked: transparent things, sprites, points, lines, custom shader materials, nor anything marked with userData.noInk (nor its children).
import * as THREE from "three";

export const INK = { color: new THREE.Color("#2e1a10") };
export type InkOpts = { width?: number; min?: number; max?: number; filter?: (m: THREE.Mesh) => boolean };

const VERT = /* glsl */ `attribute vec3 nInk; uniform float uG, uMin, uMax; uniform vec2 uRes;
#include <common>
#include <fog_pars_vertex>
#include <clipping_planes_pars_vertex>
void main(){
  vec4 mvPosition = vec4(position, 1.0); vec3 n = nInk;
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition; n = mat3(instanceMatrix) * n;
  #endif
  mvPosition = modelViewMatrix * mvPosition; n = normalMatrix * n;
  gl_Position = projectionMatrix * mvPosition;
  vec2 d = n.xy; float l = length(d); d = l > 1e-5 ? d / l : vec2(0.0);
  float k = uRes.y / 1920.0, px = clamp(uG * projectionMatrix[1][1] * uRes.y * 0.5 / max(gl_Position.w, 1e-3), uMin * k, uMax * k);
  gl_Position.xy += d * px * 2.0 / uRes * gl_Position.w;
  #include <clipping_planes_vertex>
  #include <fog_vertex>
}`;
const FRAG = /* glsl */ `uniform vec3 uColor;
#include <common>
#include <fog_pars_fragment>
#include <clipping_planes_pars_fragment>
void main(){
  #include <clipping_planes_fragment>
  gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

const done = new WeakSet<THREE.BufferGeometry>();
/** adds the nInk attribute to the geometry: the average normal of all the vertices that share a position */
export const inkNormals = (g: THREE.BufferGeometry) => {
  if (done.has(g) || !g.attributes.position) return; done.add(g);
  if (!g.attributes.normal) g.computeVertexNormals();
  const p = g.attributes.position as THREE.BufferAttribute, nn = g.attributes.normal as THREE.BufferAttribute, N = p.count, out = new Float32Array(N * 3), map = new Map<string, number[]>();
  for (let i = 0; i < N; i++) { const k = `${Math.round(p.getX(i) * 2000)},${Math.round(p.getY(i) * 2000)},${Math.round(p.getZ(i) * 2000)}`; const a = map.get(k); if (a) a.push(i); else map.set(k, [i]); }
  for (const ids of map.values()) { let x = 0, y = 0, z = 0; for (const i of ids) { x += nn.getX(i); y += nn.getY(i); z += nn.getZ(i); }
    const l = Math.hypot(x, y, z) || 1; for (const i of ids) { out[i * 3] = x / l; out[i * 3 + 1] = y / l; out[i * 3 + 2] = z / l; } }
  g.setAttribute("nInk", new THREE.BufferAttribute(out, 3));
};

const res = new THREE.Vector2();
const inkMat = (o: Required<Pick<InkOpts, "width" | "min" | "max">>, planes: THREE.Plane[] | null) => {
  const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.BackSide, fog: true, clipping: !!planes,
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uColor: { value: INK.color }, uG: { value: o.width }, uMin: { value: o.min }, uMax: { value: o.max }, uRes: { value: res } } });
  if (planes) m.clippingPlanes = planes;
  return m;
};

/** inks every opaque mesh under `root` (once). Returns the outlines it created (to hide them: c.visible = false) */
export const inkOutline = (root: THREE.Object3D, o: InkOpts = {}) => {
  const cfg = { width: o.width ?? 0.014, min: o.min ?? 1.4, max: o.max ?? 5 }, mats = new Map<THREE.Plane[] | null, THREE.ShaderMaterial>(), list: THREE.Mesh[] = [], out: THREE.Mesh[] = [];
  const walk = (ob: THREE.Object3D) => { if (ob.userData.noInk || ob.userData.isInk) return;
    const me = ob as THREE.Mesh; if (me.isMesh && !(ob as unknown as { isSprite?: boolean }).isSprite) list.push(me); ob.children.forEach(walk); };
  walk(root);
  for (const me of list) {
    const mt = (Array.isArray(me.material) ? me.material[0] : me.material) as THREE.Material & { isShaderMaterial?: boolean; isMeshBasicMaterial?: boolean };
    if (!mt || mt.transparent || mt.isShaderMaterial || mt.isMeshBasicMaterial || mt.side !== THREE.FrontSide || !me.visible) continue;
    if ((me as unknown as { isSkinnedMesh?: boolean }).isSkinnedMesh || (o.filter && !o.filter(me))) continue;
    inkNormals(me.geometry);
    const pl = mt.clippingPlanes && mt.clippingPlanes.length ? mt.clippingPlanes : null; let m = mats.get(pl); if (!m) { m = inkMat(cfg, pl); mats.set(pl, m); }
    const im = me as unknown as THREE.InstancedMesh;
    const c = im.isInstancedMesh ? (() => { const q = new THREE.InstancedMesh(me.geometry, m!, im.count); q.instanceMatrix = im.instanceMatrix; q.onBeforeRender = (r) => { q.count = im.count; r.getDrawingBufferSize(res); }; return q as THREE.Mesh; })() : new THREE.Mesh(me.geometry, m);
    if (!im.isInstancedMesh) c.onBeforeRender = (r) => { r.getDrawingBufferSize(res); };
    c.userData.isInk = true; c.castShadow = false; c.receiveShadow = false; c.frustumCulled = me.frustumCulled; c.renderOrder = me.renderOrder; me.add(c); out.push(c);
  }
  return out;
};
```
</file>

<file path="kit/light.ts">
```typescript
// KIT · LIGHT AND PALETTE — built once, used by every video.
// Strong sun with a crisp shadow (radius 1.5, 4096 map) and a LOW blue fill (dark blue shadows); L.fit(cam, far) every frame
// tightens the shadow box to the frame (≈1 cm per texel in a courtyard).
// NOTE: setSky removes the HDRI sun from the environment light (otherwise it lights everything with no shadow and the shadows vanish).
// Usage:
//   const PAL = palette("#f3f6fa", "#56657a", "#c62828");            // white, steel shadow, ONE accent
//   const L = mountLight(scene, gl, PAL, { sun: [-0.55, 0.62, 0.55] }); // sun with a soft shadow + blue fill + bounce
//   paintedSky(scene, PAL, L.sunDir); fog(scene, PAL, 14, 160);        // painted sky and air depth
//   contactShadow(parent, x, y, z, rx, rz, k, PAL)                      // pool of shadow under feet, wheels and legs
//   L.fit(cam, far) every frame: the shadow box follows the shot (crisp shadow near and far)
//   worldMat(color, { shine }) world material WITHOUT ink (standard material, slight sheen), with shadows.
import * as THREE from "three";

export type Palette = { white: THREE.Color; steel: THREE.Color; accent: THREE.Color; skyTop: THREE.Color; horizon: THREE.Color; shadow: THREE.Color; hex: { white: string; steel: string; accent: string } };

/** short three-colour palette per video; the rest is derived (sky, horizon, shadow colour) */
export const palette = (white: string, steel: string, accent: string): Palette => {
  const N = new THREE.Color(white), A = new THREE.Color(steel), R = new THREE.Color(accent);
  return {
    white: N, steel: A, accent: R,
    skyTop: new THREE.Color("#3f78c8"),
    horizon: new THREE.Color("#c9dcf0"),
    shadow: new THREE.Color("#3d63b0"),
    hex: { white, steel, accent },
  };
};

export type Light = { sun: THREE.DirectionalLight; sky: THREE.HemisphereLight; sunDir: THREE.Vector3; follow: (focus: THREE.Vector3, radius?: number) => void;
  fit: (cam: THREE.PerspectiveCamera, far?: number, ceiling?: number) => void;
  /** moves the sun to another direction (change of time of day inside a shot); call it BEFORE fit */
  move: (dir: THREE.Vector3) => void };

/** warm and STRONG sun with a crisp shadow (4096 map fitted to the frame with `fit`) + a low blue fill from the sky:
 *  shadows come out blue and dark and read like a drawing on the ground */
export const mountLight = (scene: THREE.Scene, gl: THREE.WebGLRenderer, P: Palette, o: { sun?: [number, number, number]; strength?: number; fill?: number; map?: number; warm?: string; soft?: number; skyCol?: string; groundCol?: string } = {}): Light => {
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = THREE.PCFShadowMap; // PCF respects shadow.radius: a defined edge with 1-2 px of smoothing
  const sunDir = new THREE.Vector3(...(o.sun ?? [-0.55, 0.62, 0.55])).normalize();
  const sun = new THREE.DirectionalLight(new THREE.Color(o.warm ?? "#ffd9a8"), o.strength ?? 3.1);
  const N = o.map ?? 4096;
  sun.castShadow = true;
  sun.shadow.mapSize.set(N, N);
  sun.shadow.radius = o.soft ?? 1.5; sun.shadow.blurSamples = 8;
  sun.shadow.bias = -0.00015; sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  const sky = new THREE.HemisphereLight(new THREE.Color(o.skyCol ?? "#8eb2ff"), new THREE.Color(o.groundCol ?? "#e4e9f6"), o.fill ?? 0.35);
  scene.add(sky);
  const follow = (focus: THREE.Vector3, radius = 12) => {
    sun.target.position.copy(focus);
    sun.position.copy(focus).addScaledVector(sunDir, 120);
    const c = sun.shadow.camera;
    c.left = -radius; c.right = radius; c.top = radius; c.bottom = -radius; c.near = 1; c.far = 260;
    c.updateProjectionMatrix();
    sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
  };
  // light basis (x, y perpendicular to the ray) to fit the shadow box to what the camera sees
  const ez = sunDir.clone(), ex = new THREE.Vector3(0, 1, 0).cross(ez).normalize(), ey = ez.clone().cross(ex).normalize();
  const tmp = new THREE.Vector3();
  /** FIT TO THE FRAME: the shadow box covers exactly what the camera sees up to `far` metres (and up to `ceiling` m high),
   *  rounded to the size of a texel so the shadow does not shimmer when the camera moves. Call it every frame. */
  const fit = (cam: THREE.PerspectiveCamera, far = 42, ceiling = 13) => {
    cam.updateMatrixWorld();
    const t = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (let i = 0; i <= 6; i++) {
      const d = Math.max(cam.near, 0.2) + (far - 0.2) * (i / 6) ** 1.5;
      tmp.set(sx * t * cam.aspect * d, sy * t * d, -d).applyMatrix4(cam.matrixWorld);
      for (const yy of [THREE.MathUtils.clamp(tmp.y, -0.5, ceiling), 0]) { const q = new THREE.Vector3(tmp.x, yy, tmp.z), lx = q.dot(ex), ly = q.dot(ey);
        x0 = Math.min(x0, lx); x1 = Math.max(x1, lx); y0 = Math.min(y0, ly); y1 = Math.max(y1, ly); }
    }
    // tall things cast shadow from outside the frame: margin towards the sun
    const hx = Math.ceil(((x1 - x0) / 2 + 1.5) * 2) / 2, hy = Math.ceil(((y1 - y0) / 2 + 1.5) * 2) / 2, tx = (2 * hx) / N, ty = (2 * hy) / N;
    const cx = Math.round((x0 + x1) / 2 / tx) * tx, cy = Math.round((y0 + y1) / 2 / ty) * ty;
    const focus = new THREE.Vector3().addScaledVector(ex, cx).addScaledVector(ey, cy);
    sun.target.position.copy(focus); sun.position.copy(focus).addScaledVector(sunDir, 200);
    const c = sun.shadow.camera;
    c.left = -hx; c.right = hx; c.top = hy; c.bottom = -hy; c.near = 80; c.far = 330; c.updateProjectionMatrix();
    sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
  };
  const move = (dir: THREE.Vector3) => { sunDir.copy(dir).normalize(); ez.copy(sunDir); ex.set(0, 1, 0).cross(ez).normalize(); ey.copy(ez).cross(ex).normalize(); };
  follow(new THREE.Vector3());
  return { sun, sky, sunDir, follow, fit, move };
};

/** painted sky: gradient from a milky horizon to steel blue, sun halo (HDR, it blooms with a bloom pass) */
export const paintedSky = (scene: THREE.Scene, P: Palette, sunDir: THREE.Vector3, o: { halo?: number } = {}) => {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uA: { value: P.skyTop }, uH: { value: P.horizon }, uS: { value: sunDir }, uK: { value: o.halo ?? 1 } },
    vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }",
    fragmentShader: `uniform vec3 uA; uniform vec3 uH; uniform vec3 uS; uniform float uK; varying vec3 vD;
      float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * ns(p); p *= 2.03; a *= 0.5; } return v; }
      void main(){ vec3 d = normalize(vD); float h = clamp(d.y, 0.0, 1.0); vec3 c = mix(uH, uA, pow(h, 0.45));
        float s = max(dot(d, normalize(uS)), 0.0);
        // clouds: painted cumulus, white with a blue-grey base, thinner towards the horizon; the sun gilds their edge
        vec2 uv = d.xz / max(d.y + 0.12, 0.05) * 1.3;
        float n = fbm(uv * 0.9 + vec2(3.1, 1.7)), m = smoothstep(0.52, 0.72, n) * smoothstep(0.0, 0.12, d.y);
        vec3 cloud = mix(vec3(0.62, 0.68, 0.82), vec3(1.05, 1.02, 0.98), smoothstep(0.55, 0.85, fbm(uv * 1.7 + 4.0)));
        cloud += vec3(0.6, 0.42, 0.2) * pow(s, 6.0) * 0.8;
        c = mix(c, cloud, m * 0.9);
        c += uK * (vec3(1.0, 0.85, 0.6) * (0.45 * pow(s, 6.0) + 0.9 * pow(s, 48.0)) + vec3(5.0, 4.2, 3.2) * smoothstep(0.9993, 0.9997, s));
        if (d.y < 0.0) c = uH; gl_FragColor = vec4(c, 1.0); }`,
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), m);
  s.frustumCulled = false; s.renderOrder = -10;
  scene.add(s);
  return s;
};

/** air depth: far things melt into the sky's horizon */
export const fog = (scene: THREE.Scene, P: Palette, near = 14, far = 160) => { scene.fog = new THREE.Fog(P.horizon.clone(), near, far); };

const blobTex = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d")!, gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.45, "rgba(255,255,255,0.75)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    t = new THREE.CanvasTexture(c); return t;
  };
})();
/** contact shadow: a soft dark bluish pool stuck to the ground (nobody floats) */
export const contactShadow = (parent: THREE.Object3D, x: number, y: number, z: number, rx: number, rz: number, k = 0.55, P?: Palette) => {
  const m = new THREE.MeshBasicMaterial({ color: P ? P.shadow.clone().multiplyScalar(0.35) : new THREE.Color("#1c2436"), alphaMap: blobTex(), transparent: true, opacity: k, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(2 * rx, 2 * rz), m);
  me.rotation.x = -Math.PI / 2; me.position.set(x, y + 0.006, z); me.renderOrder = 0;
  parent.add(me);
  return me;
};

/** world material: no ink, almost flat colour; with the HDRI sky (scene.environment) it gets the sky's blue fill
 *  and a soft reflection. shine 0 = matte (earth, wood), 1 = paint or polished metal */
export const worldMat = (color: string | THREE.Color, o: { shine?: number; map?: THREE.Texture | null; emissive?: string; e?: number } = {}) => {
  const b = o.shine ?? 0;
  return new THREE.MeshStandardMaterial({ color: new THREE.Color(color as THREE.ColorRepresentation), map: o.map ?? null, roughness: 0.92 - 0.6 * b, metalness: 0.12 * b,
    ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.e ?? 1 } : {}) });
};

// ---------------- HDRI SKY (Poly Haven CC0) + TIME-OF-DAY PRESETS ----------------
// A photo sky at 2k is the background and the environment light (blue fill in the shadows, soft reflections); the kit's
// directional sun still gives the crisp long shadow. The sky is rotated so its sun falls where the kit's sun is.
//   const L = mountLight(scene, gl, PAL, preset.light);  fog(scene, PAL, ...preset.fog)
//   await setSky(scene, gl, staticFile(preset.hdr), L.sunDir, preset)   (inside delayRender)
export type Preset = { hdr: string; light: { sun: [number, number, number]; strength: number; fill: number; warm: string; soft: number };
  env: number; bg: number; blur: number; fog: [number, number]; fogColor: string; shadow: string; satur: number };
/** loads the HDRI, rotates it to line its sun up with sunDir and sets it as background and environment light */
export const setSky = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, url: string, sunDir: THREE.Vector3, pre: Pick<Preset, "env" | "bg" | "blur"> & { envCap?: number }) => {
  const { RGBELoader } = await import("three/examples/jsm/loaders/RGBELoader.js");
  const tex = await new RGBELoader().setDataType(THREE.FloatType).loadAsync(url);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  // HDRI sun = brightest pixel (in the top half)
  const img = tex.image as unknown as { data: Float32Array; width: number; height: number };
  let best = -1, bi = 0;
  for (let i = 0; i < img.width * img.height; i++) { const l = img.data[i * 4] + img.data[i * 4 + 1] + img.data[i * 4 + 2]; if (l > best) { best = l; bi = i; } }
  const u = ((bi % img.width) + 0.5) / img.width;
  const azH = (u - 0.5) * 2 * Math.PI, azK = Math.atan2(sunDir.z, sunDir.x);
  const rot = new THREE.Euler(0, azH - azK, 0);
  // ENVIRONMENT LIGHT WITHOUT THE SUN: the HDRI sun disc (thousands of times brighter than the sky) lit everything WITHOUT shadow
  // and erased the shadows of the kit's sun. For the environment each pixel is capped at `envCap` (the sky's blue fill remains).
  const cap = (pre as { envCap?: number }).envCap ?? 3, d2 = new Float32Array(img.data.length);
  for (let i = 0; i < d2.length; i++) d2[i] = Math.min(img.data[i], cap);
  const noSun = new THREE.DataTexture(d2, img.width, img.height, THREE.RGBAFormat, THREE.FloatType); noSun.mapping = THREE.EquirectangularReflectionMapping; noSun.colorSpace = THREE.LinearSRGBColorSpace;
  noSun.minFilter = THREE.LinearFilter; noSun.magFilter = THREE.LinearFilter; noSun.flipY = tex.flipY; noSun.needsUpdate = true;
  const pm = new THREE.PMREMGenerator(gl); const env = pm.fromEquirectangular(noSun).texture; pm.dispose(); noSun.dispose();
  scene.environment = env; scene.environmentIntensity = pre.env; scene.environmentRotation.copy(rot);
  scene.background = tex; scene.backgroundIntensity = pre.bg; scene.backgroundBlurriness = pre.blur; scene.backgroundRotation.copy(rot);
  return { tex, env, rot };
};

// ---------------- SEVERAL LIGHTS OF ONE SET + TWO BLENDED SKIES ----------------
// skyBlend loads several HDRIs, keeps ONE as environment light (without its sun) and paints the background on a dome that blends two skies,
// each one rotated so its sun falls where the kit's sun is:  const C = await skyBlend(scene, gl, urls);  C.set(sideA, sideB, k).
export type SkySide = { url: string; sunDir: THREE.Vector3; bg: number; tint?: THREE.Color };
export type SkyBlend = { dome: THREE.Mesh; env: THREE.Texture; set: (a: SkySide, b: SkySide, k: number) => void };
export const skyBlend = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, urls: string[], o: { envCap?: number; envFrom?: number } = {}): Promise<SkyBlend> => {
  const { RGBELoader } = await import("three/examples/jsm/loaders/RGBELoader.js");
  const uniq = [...new Set(urls)];
  const tex = await Promise.all(uniq.map((u) => new RGBELoader().setDataType(THREE.FloatType).loadAsync(u)));
  const azH = tex.map((t) => { const img = t.image as unknown as { data: Float32Array; width: number; height: number }; let best = -1, bi = 0;
    for (let i = 0; i < img.width * img.height; i++) { const l = img.data[i * 4] + img.data[i * 4 + 1] + img.data[i * 4 + 2]; if (l > best) { best = l; bi = i; } }
    t.wrapS = THREE.RepeatWrapping; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true;
    return (((bi % img.width) + 0.5) / img.width - 0.5) * 2 * Math.PI; });
  // environment light: a single sky, without its sun disc (see setSky)
  const e = o.envFrom ?? 0, img = tex[e].image as unknown as { data: Float32Array; width: number; height: number }, cap = o.envCap ?? 3, d2 = new Float32Array(img.data.length);
  for (let i = 0; i < d2.length; i++) d2[i] = Math.min(img.data[i], cap);
  const noSun = new THREE.DataTexture(d2, img.width, img.height, THREE.RGBAFormat, THREE.FloatType); noSun.mapping = THREE.EquirectangularReflectionMapping; noSun.colorSpace = THREE.LinearSRGBColorSpace;
  noSun.minFilter = THREE.LinearFilter; noSun.magFilter = THREE.LinearFilter; noSun.flipY = tex[e].flipY; noSun.needsUpdate = true;
  const pm = new THREE.PMREMGenerator(gl); const env = pm.fromEquirectangular(noSun).texture; pm.dispose(); noSun.dispose();
  scene.environment = env; scene.background = null;
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { tA: { value: tex[0] }, tB: { value: tex[0] }, uOA: { value: 0 }, uOB: { value: 0 }, uCA: { value: new THREE.Vector3(1, 1, 1) }, uCB: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 } },
    vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }",
    fragmentShader: `uniform sampler2D tA; uniform sampler2D tB; uniform float uOA, uOB, uK; uniform vec3 uCA, uCB; varying vec3 vD;
      vec3 skyAt(sampler2D t, vec3 d, float o){ return texture2D(t, vec2((atan(d.z, d.x) + o) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5)).rgb; }
      void main(){ vec3 d = normalize(vD); vec3 a = skyAt(tA, d, uOA) * uCA; vec3 c = uK > 0.001 ? mix(a, skyAt(tB, d, uOB) * uCB, uK) : a; gl_FragColor = vec4(c, 1.0); }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), m); dome.frustumCulled = false; dome.renderOrder = -10; scene.add(dome);
  const az = (v: THREE.Vector3) => Math.atan2(v.z, v.x), U = m.uniforms;
  const set = (a: SkySide, b: SkySide, k: number) => {
    const ia = uniq.indexOf(a.url), ib = uniq.indexOf(b.url);
    U.tA.value = tex[Math.max(0, ia)]; U.tB.value = tex[Math.max(0, ib)]; U.uOA.value = azH[Math.max(0, ia)] - az(a.sunDir); U.uOB.value = azH[Math.max(0, ib)] - az(b.sunDir); U.uK.value = k;
    const ca = a.tint ?? new THREE.Color(1, 1, 1), cb = b.tint ?? new THREE.Color(1, 1, 1);
    U.uCA.value.set(ca.r, ca.g, ca.b).multiplyScalar(a.bg); U.uCB.value.set(cb.r, cb.g, cb.b).multiplyScalar(b.bg);
    // the environment turns with the sun (blend of the two azimuths)
    scene.environmentRotation.set(0, azH[e] - (az(a.sunDir) * (1 - k) + az(b.sunDir) * k), 0);
  };
  return { dome, env, set };
};
```
</file>

<file path="kit/materials.ts">
```typescript
// KIT · MATERIALS: rounded boxes and PHOTO PBR texture sets (Poly Haven CC0, downscaled to 1k).
// The example only uses one set (rough_linen, the sail weave); scripts/fetch_assets.mjs downloads it.
// Files are expected as <name>_{col,nor,rough}_1k.jpg inside the folder given to texBase().
//   texBase(staticFile("tex/"));  const J = pbrSet("rough_linen");  ...  await texturesReady()  (inside delayRender)
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** box with rounded edges (radius capped at a quarter of the smallest side) */
export const roundedBox = (w: number, h: number, d: number, r = 0.03) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, Math.min(w, h, d) * 0.25));

let BASE = "";
const PENDING: Promise<unknown>[] = [];
/** folder (URL) where the maps live; call it once before building the set */
export const texBase = (url: string) => { BASE = url.endsWith("/") ? url : url + "/"; };
/** promise that resolves when every map requested so far has loaded (await it inside delayRender) */
export const texturesReady = () => Promise.all(PENDING);
export type PBRSet = { col: THREE.Texture; nor: THREE.Texture; rough: THREE.Texture; lum: { value: number } };
const sets = new Map<string, PBRSet>();
const meanLum = (img: CanvasImageSource) => {
  const c = document.createElement("canvas"); c.width = c.height = 16; const g = c.getContext("2d")!; g.drawImage(img, 0, 0, 16, 16);
  const d = g.getImageData(0, 0, 16, 16).data; let s = 0; const lin = (v: number) => Math.pow(v / 255, 2.2);
  for (let i = 0; i < d.length; i += 4) s += 0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]);
  return Math.max(0.02, s / 256);
};
export const pbrSet = (name: string, res = "1k"): PBRSet => {
  const key = res === "1k" ? name : name + "@" + res;
  let j = sets.get(key); if (j) return j;
  const L = new THREE.TextureLoader(), lum = { value: 0.2 };
  const load = (kind: string, srgb: boolean) => {
    let ok: () => void = () => {}; PENDING.push(new Promise<void>((r) => { ok = r; }));
    const t = L.load(`${BASE}${name}_${kind}_${res}.jpg`, (tt) => { if (srgb) lum.value = meanLum(tt.image as CanvasImageSource); ok(); }, undefined, (e) => { console.error("missing texture (run scripts/fetch_assets.mjs):", name, kind, e); ok(); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  j = { col: load("col", true), nor: load("nor", false), rough: load("rough", false), lum };
  sets.set(key, j); return j;
};
```
</file>

<file path="kit/painted_wood.ts">
```typescript
// KIT · PAINTED WOOD. The target style's wood is not a photo: each plank is a clean, almost flat colour with a soft variation between planks,
// a few long soft darker grain lines, a marked dark seam, a lighter top edge (painted light), nails as dots and the odd
// simple knot. No dirt or fine noise. Everything is drawn on a canvas by code (deterministic by `seed`).
//   const m = paintedWood({ base: "#d9a768", width: 0.22, metres: 1.8 });             // honey deck (box projection)
//   const m = paintedWood({ base: "#a8703c", width: 0.1, vertical: true, box: false }); // barrel staves (UV in repeats)
//   const h = paintedMetal("#6b7686");                                                   // plain blue-grey iron, soft sheen
// Relief: only the seam (bumpMap of the same drawing), no photo normals.
import * as THREE from "three";

export type WoodOpts = {
  /** plank base colour (sRGB) */ base: string;
  /** plank width in m */ width?: number;
  /** length of each plank (between butt joints) in m; 0 = no butt joints */ len?: number;
  /** side of one repeat in m (adjusted so a whole number of planks fits) */ metres?: number;
  /** grain lines per plank (0 = plain; 1 ≈ 3 strokes) */ grain?: number;
  /** tone variation between planks (0-0.2) */ variation?: number;
  /** seam colour (default: base, much darker) */ seam?: string;
  /** seam width in m */ seamWidth?: number;
  /** light on the top edge (0-0.4) */ edge?: number;
  /** nails at the butt joints */ nails?: boolean;
  /** knots per repeat */ knots?: number;
  /** planks along v (instead of u) */ vertical?: boolean;
  /** false: use the mesh UVs (in repeats) instead of the box projection */ box?: boolean;
  rough?: number; /** strength of the seam relief */ relief?: number; seed?: number; px?: number;
};

const rnd = (s: number) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const hex = (c: THREE.Color) => `#${c.getHexString()}`;
const cache = new Map<string, { col: THREE.CanvasTexture; bump: THREE.CanvasTexture; metres: number }>();

/** draws one repeat: planks along x. Returns colour and relief (white = plank, black = seam) */
export const woodTex = (o: WoodOpts) => {
  const key = JSON.stringify({ ...o, box: 0, rough: 0, relief: 0 }); const hit = cache.get(key); if (hit) return hit;
  const W = o.px ?? 1024, M0 = o.metres ?? 2, n = Math.max(1, Math.round(M0 / (o.width ?? 0.2))), M = M0, a = W / n, ppm = W / M;
  const R = rnd(((o.seed ?? 7) * 7919) % 2147483646 || 1);
  const c = document.createElement("canvas"); c.width = c.height = W; const g = c.getContext("2d")!;
  const b = document.createElement("canvas"); b.width = b.height = W; const gb = b.getContext("2d")!;
  gb.fillStyle = "#fff"; gb.fillRect(0, 0, W, W);
  const base = new THREE.Color(o.base), sea = o.seam ? new THREE.Color(o.seam) : base.clone().multiplyScalar(0.26);
  const var_ = o.variation ?? 0.07, jA = Math.max(2, (o.seamWidth ?? 0.012) * ppm), edge = o.edge ?? 0.18, grain = o.grain ?? 1;
  const hsl = { h: 0, s: 0, l: 0 }; base.getHSL(hsl);
  // across (y) the planks; along (x) the butt joints, shifted per row; everything wraps (drawn at x, x±W)
  const plankLen = (o.len ?? 2.4) * ppm;
  const span = (x0: number, x1: number, y0: number, f: (x0: number, x1: number) => void) => { void y0; f(x0, x1); f(x0 - W, x1 - W); f(x0 + W, x1 + W); };
  for (let i = 0; i < n; i++) {
    const y0 = i * a, cuts: number[] = [];
    // butt joints: a whole number per repeat (so it wraps with no seam), with some jitter
    const m = plankLen > 0 ? Math.max(1, Math.round(W / plankLen)) : 0, off = R() * (W / Math.max(1, m));
    if (m) { for (let j = 0; j < m; j++) cuts.push(off + (j + (R() - 0.5) * 0.3) * (W / m)); cuts.push(cuts[0] + W); }
    else cuts.push(0, W);
    for (let k = 0; k < cuts.length - 1; k++) {
      const x0 = cuts[k], x1 = cuts[k + 1];
      const cl = base.clone().setHSL(hsl.h + (R() - 0.5) * 0.015, hsl.s * (0.92 + 0.12 * R()), Math.min(0.92, hsl.l * (1 + (R() - 0.5) * 2 * var_)));
      span(x0, x1, y0, (u0, u1) => {
        // almost flat plank with a very soft painted light along it
        const gr = g.createLinearGradient(u0, 0, u1, 0); gr.addColorStop(0, hex(cl.clone().multiplyScalar(0.97))); gr.addColorStop(0.5, hex(cl)); gr.addColorStop(1, hex(cl.clone().multiplyScalar(1.02)));
        g.fillStyle = gr; g.fillRect(u0, y0, u1 - u0, a);
        // lighter top edge and a thin painted shadow at the bottom
        g.fillStyle = `rgba(255,240,215,${edge})`; g.fillRect(u0, y0 + jA * 0.5, u1 - u0, Math.max(2, a * 0.07));
        g.fillStyle = `rgba(60,30,10,${edge * 0.45})`; g.fillRect(u0, y0 + a - jA * 0.5 - Math.max(2, a * 0.06), u1 - u0, Math.max(2, a * 0.06));
      });
      // grain: few long, soft, dark strokes following the plank with a slow wave
      const nv = Math.round(grain * (2 + R() * 2.5));
      for (let v = 0; v < nv; v++) {
        const yv = y0 + a * (0.18 + 0.64 * R()), amp = a * (0.04 + 0.08 * R()), phase = R() * 6.28, lam = (0.4 + 0.6 * R()) * W;
        const s0 = x0 + (x1 - x0) * R() * 0.4, s1 = x1 - (x1 - x0) * R() * 0.3, al = 0.26 + 0.2 * R();
        span(s0, s1, y0, (u0, u1) => {
          g.strokeStyle = `rgba(${Math.round(sea.r * 255 * 0.9)},${Math.round(sea.g * 255 * 0.9)},${Math.round(sea.b * 255 * 0.9)},${al})`;
          g.lineWidth = Math.max(1.5, W / 400) * (0.8 + 0.6 * R()); g.lineCap = "round"; g.beginPath();
          for (let x = u0; x <= u1; x += 8) { const y = yv + amp * Math.sin(((x - u0) / lam) * 6.28 + phase); if (x === u0) g.moveTo(x, y); else g.lineTo(x, y); }
          g.stroke();
        });
      }
      // butt joint + nails (two per end)
      if (m) span(x0, x1, y0, (u0) => {
        g.fillStyle = hex(sea); g.fillRect(u0 - jA * 0.5, y0, jA, a); gb.fillStyle = "#000"; gb.fillRect(u0 - jA * 0.5, y0, jA, a);
        g.fillStyle = `rgba(255,240,215,${edge * 0.8})`; g.fillRect(u0 + jA * 0.5, y0, Math.max(2, jA * 0.6), a);
        if (o.nails !== false) for (const f of [0.28, 0.72]) for (const dx of [-1, 1]) {
          const cx = u0 + dx * Math.max(jA * 2.2, a * 0.14), cy = y0 + a * f, r = Math.max(2, a * 0.035);
          g.fillStyle = hex(sea.clone().multiplyScalar(0.8)); g.beginPath(); g.arc(cx, cy, r, 0, 6.29); g.fill();
          g.fillStyle = "rgba(255,245,225,0.35)"; g.beginPath(); g.arc(cx - r * 0.3, cy - r * 0.3, r * 0.35, 0, 6.29); g.fill();
        }
      });
    }
    // long seam between planks (on top of each row; the one at y = W is closed by the next repeat)
    g.fillStyle = hex(sea); g.fillRect(0, y0 - jA * 0.5, W, jA); if (i === 0) g.fillRect(0, W - jA * 0.5, W, jA);
    gb.fillStyle = "#000"; gb.fillRect(0, y0 - jA * 0.5, W, jA); if (i === 0) gb.fillRect(0, W - jA * 0.5, W, jA);
  }
  // knots: simple elongated rings with a dark heart
  for (let k = 0; k < (o.knots ?? Math.round(n * 0.25)); k++) {
    const i = Math.floor(R() * n), cx = R() * W, cy = i * a + a * (0.3 + 0.4 * R()), rx = a * (0.25 + 0.2 * R()), ry = a * (0.12 + 0.06 * R());
    for (const dx of [0, -W, W]) {
      g.fillStyle = hex(sea.clone().lerp(base, 0.35)); g.beginPath(); g.ellipse(cx + dx, cy, ry * 0.45, ry * 0.35, 0, 0, 6.29); g.fill();
      for (let r = 1; r <= 2; r++) { g.strokeStyle = `rgba(${Math.round(sea.r * 230)},${Math.round(sea.g * 230)},${Math.round(sea.b * 230)},${0.3 - r * 0.07})`; g.lineWidth = Math.max(1.5, W / 600);
        g.beginPath(); g.ellipse(cx + dx, cy, rx * r * 0.7, ry * r * 0.7, 0, 0, 6.29); g.stroke(); }
    }
  }
  // the relief seam, softened (bevel)
  const bb = document.createElement("canvas"); bb.width = bb.height = W; const gbb = bb.getContext("2d")!; gbb.filter = `blur(${Math.max(1, jA * 0.6)}px)`; gbb.drawImage(b, 0, 0);
  const mk = (cv: HTMLCanvasElement, srgb: boolean) => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  let col = mk(c, true), bump = mk(bb, false);
  if (o.vertical) { for (const t of [col, bump]) { t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; t.matrixAutoUpdate = true; } }
  const r = { col, bump, metres: M }; cache.set(key, r); return r;
};

/** painted wood material; box projection by default (metres = side of one repeat), or the mesh UVs in repeats with box: false */
export const paintedWood = (o: WoodOpts) => {
  const T = woodTex(o);
  const m = new THREE.MeshStandardMaterial({ map: T.col, bumpMap: T.bump, bumpScale: o.relief ?? 1.2, roughness: o.rough ?? 0.78, metalness: 0 });
  const box = o.box !== false, U = { uScale: { value: 1 / T.metres } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    if (box) sh.vertexShader = "uniform float uScale;\n" + sh.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
      { vec3 an = abs(normal); vec2 q = an.x > an.y && an.x > an.z ? position.zy : (an.y > an.z ? position.xz : position.xy);
        q *= uScale; vMapUv = (mapTransform * vec3(q, 1.0)).xy; vBumpMapUv = (bumpMapTransform * vec3(q, 1.0)).xy; }`);
  };
  m.customProgramCacheKey = () => "woodp" + (box ? "c" : "u");
  return m;
};

/** painted iron: plain blue-grey with a soft sheen (cannons, hoops, fittings) */
export const paintedMetal = (color = "#6b7686", o: { rough?: number; metal?: number } = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.42, metalness: o.metal ?? 0.1 });

/** flat painted colour (plain hulls in bands): no texture, medium roughness */
export const flatPaint = (color: string, rough = 0.7) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 });

/** PAINTED STONE (sea stacks, cliffs): a clean almost flat colour, long darker vertical cracks, soft horizontal strata and
 *  light streaks of painted light; no photo noise. Box projection (metres = side of one repeat). */
export const paintedStone = (o: { base: string; metres?: number; cracks?: number; seed?: number; px?: number; rough?: number }) => {
  const W = o.px ?? 1024, R = rnd(((o.seed ?? 3) * 7919) % 2147483646 || 1), base = new THREE.Color(o.base), dark = base.clone().multiplyScalar(0.62), lite = base.clone().lerp(new THREE.Color("#fff1dc"), 0.35);
  const c = document.createElement("canvas"); c.width = c.height = W; const g = c.getContext("2d")!;
  g.fillStyle = hex(base); g.fillRect(0, 0, W, W);
  // strata: horizontal bands of a very soft tone, wrapped
  for (let i = 0; i < 9; i++) { const y = R() * W, h = W * (0.03 + 0.08 * R()), k = R() < 0.5 ? dark : lite; g.fillStyle = `rgba(${Math.round(k.r * 255)},${Math.round(k.g * 255)},${Math.round(k.b * 255)},${0.12 + 0.1 * R()})`;
    for (const dy of [0, -W, W]) g.fillRect(0, y + dy, W, h); }
  // cracks: long vertical winding strokes, with a light lip beside them (painted light)
  const ng = o.cracks ?? 14;
  for (let i = 0; i < ng; i++) { const x0 = R() * W, y0 = R() * W, L = W * (0.3 + 0.6 * R()), amp = W * 0.015 * (0.5 + R()), w = Math.max(2, W / 300) * (0.7 + 1.3 * R());
    for (const dx of [0, -W, W]) for (const dy of [0, -W, W]) {
      g.lineCap = "round"; g.lineWidth = w; g.strokeStyle = `rgba(${Math.round(dark.r * 230)},${Math.round(dark.g * 230)},${Math.round(dark.b * 230)},0.55)`; g.beginPath();
      for (let y = 0; y <= L; y += 10) { const x = x0 + dx + amp * Math.sin(y / (W * 0.07) + i); if (y === 0) g.moveTo(x, y0 + dy + y); else g.lineTo(x, y0 + dy + y); } g.stroke();
      g.lineWidth = w * 0.6; g.strokeStyle = `rgba(${Math.round(lite.r * 255)},${Math.round(lite.g * 255)},${Math.round(lite.b * 255)},0.35)`; g.beginPath();
      for (let y = 0; y <= L; y += 10) { const x = x0 + dx + w * 1.4 + amp * Math.sin(y / (W * 0.07) + i); if (y === 0) g.moveTo(x, y0 + dy + y); else g.lineTo(x, y0 + dy + y); } g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: o.rough ?? 0.9 }), U = { uScale: { value: 1 / (o.metres ?? 8) } };
  m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
    sh.vertexShader = "uniform float uScale;\n" + sh.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
      { vec3 an = abs(normal); vec2 q = an.x > an.y && an.x > an.z ? position.zy : (an.y > an.z ? position.xz : position.xy); vMapUv = q * uScale; }`); };
  m.customProgramCacheKey = () => "stonep";
  return m;
};
```
</file>

<file path="kit/rope.ts">
```typescript
// KIT · ROPE: rigging lines in a catenary, flat coils and ratlines. Merged into ONE mesh per material
// (one draw call for the whole rigging). The rope carries the twist of its strands painted in the shader (helix stripes).
//   const R = new Ropes();  R.rope(a, b, { sag: 0.05, r: 0.012 });  R.coil([x, y, z], 0.35, 6, 0.018);  group.add(R.mesh(ropeMat("#c9a46a")))
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type P3 = [number, number, number] | THREE.Vector3;
const v3 = (p: P3) => (p instanceof THREE.Vector3 ? p.clone() : new THREE.Vector3(...p));

/** points of a rope from a to b that hangs `sag` m in the middle (a parabola, which at this scale looks the same as a catenary) */
export const catenary = (a: P3, b: P3, sag = 0.05, n = 16) => { const A = v3(a), B = v3(b), out: THREE.Vector3[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n; out.push(A.clone().lerp(B, t).add(new THREE.Vector3(0, -4 * sag * t * (1 - t), 0))); } return out; };

/** rope material: helix stripes (strands) over the colour; uv.x = metres along, uv.y = around */
/** shared clock for the sway of the ropes (s): the shot sets ropeTime.value = t every frame */
export const ropeTime = { value: 0 };
/** sway = metres the middle of each rope swings (the ends stay still: attribute aS = sin(πu)) */
export const ropeMat = (color = "#c9a46a", o: { pitch?: number; contrast?: number; rough?: number; sway?: number } = {}) => {
  const m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.85 });
  const U = { uPitch: { value: o.pitch ?? 0.03 }, uCon: { value: o.contrast ?? 0.35 }, uSway: { value: o.sway ?? 0 }, uTC: ropeTime };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = "varying vec2 vUvC; attribute float aS; uniform float uSway, uTC;\n" + sh.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n vUvC = uv;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed += vec3(sin(uTC * 1.3 + position.y * 0.35 + position.x * 0.2), 0.25 * sin(uTC * 0.9 + position.z), cos(uTC * 1.05 + position.x * 0.3)) * uSway * aS;");
    sh.fragmentShader = "varying vec2 vUvC; uniform float uPitch, uCon;\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      { float h = fract(vUvC.x / uPitch + vUvC.y * 3.0); float cord = smoothstep(0.0, 0.18, h) * smoothstep(1.0, 0.7, h);
        diffuseColor.rgb *= mix(1.0 - uCon, 1.0, cord); }`);
  };
  m.customProgramCacheKey = () => "rope2";
  return m;
};

export class Ropes {
  private geos: THREE.BufferGeometry[] = [];
  /** rope through a list of points (or from a to b with a sag) with radius r */
  line(pts: THREE.Vector3[], r = 0.012, sides = 6) {
    if (pts.length < 2) return this;
    const curve = new THREE.CatmullRomCurve3(pts), L = curve.getLength(), seg = Math.max(2, Math.min(360, Math.ceil(L / 0.25) + pts.length));
    const g = new THREE.TubeGeometry(curve, seg, r, sides, false), uv = g.attributes.uv;
    const aS = new Float32Array(uv.count); for (let i = 0; i < uv.count; i++) { aS[i] = Math.sin(Math.PI * uv.getX(i)); uv.setX(i, uv.getX(i) * L); }
    g.setAttribute("aS", new THREE.BufferAttribute(aS, 1));
    this.geos.push(g); return this;
  }
  rope(a: P3, b: P3, o: { sag?: number; r?: number } = {}) { return this.line(catenary(a, b, o.sag ?? 0.04, 12), o.r ?? 0.012); }
  /** coil: rope wound flat on the floor (centre c, outer radius R, n turns, thickness r) with a loose end coming out */
  coil(c: P3, R = 0.35, n = 6, r = 0.018) {
    const C = v3(c), pts: THREE.Vector3[] = [];
    for (let i = 0; i <= n * 24; i++) { const a = (i / 24) * Math.PI * 2, rr = R - (i / (n * 24)) * (R - 2.4 * r * 1.2) * 0.85;
      pts.push(new THREE.Vector3(C.x + Math.cos(a) * rr, C.y + r + 0.002 * Math.sin(i * 0.7) + (i % 48 < 24 ? 0 : 0.6 * r) * 0.3, C.z + Math.sin(a) * rr)); }
    pts.reverse(); const e = pts[pts.length - 1].clone(); pts.push(e.clone().add(new THREE.Vector3(R * 0.5, 0, R * 0.25)), e.clone().add(new THREE.Vector3(R * 1.05, 0, R * 0.15)));
    return this.line(pts.reverse(), r, 7);
  }
  /** ratlines: rope rungs between two shrouds (every `step` m of height) */
  ratlines(a0: THREE.Vector3, a1: THREE.Vector3, b0: THREE.Vector3, b1: THREE.Vector3, step = 0.42, r = 0.008) {
    const n = Math.floor(a0.distanceTo(a1) / step);
    for (let i = 1; i < n; i++) { const t = i / n; this.rope(a0.clone().lerp(a1, t), b0.clone().lerp(b1, t), { sag: 0.012, r }); }
    return this;
  }
  mesh(mat: THREE.Material, shadow = true) {
    const m = new THREE.Mesh(this.geos.length ? mergeGeometries(this.geos, false) : new THREE.BufferGeometry(), mat);
    m.castShadow = shadow; m.receiveShadow = true; m.userData.noInk = true; this.geos = []; return m;   // no ink line: from afar the ratlines clog up
  }
}
```
</file>

<file path="kit/sea.ts">
```typescript
// KIT · SEA. Water with swell, reflected sky, a sun or moon path,
// PAINTED wave strokes in the target style (light commas on the crest and dark ones in the trough) over PBR water, and foam with masks
// (a ring around hulls and barrels, bow whisker, wake). Everything in metres, y = 0 = calm sea. Deterministic in time.
//   const sea = new Sea(root);  every frame:  sea.update(t, cam, { sun, sunCol, ...seaColors })
//   sea.height(x, z, t) = the same wave the shader paints (so ships and barrels float)
//   sea.foam = [{ a: [x, z], b: [x, z], r, k }]  (capsules: hull = bow-stern segment with r = half beam; barrel = a = b)
import * as THREE from "three";

export type Wave = { ang: number; len: number; amp: number; phase?: number };
/** long waves (they move the mesh and the ships): a calm groundswell */
export const WAVES: Wave[] = [
  { ang: 0.35, len: 23, amp: 0.2, phase: 0 }, { ang: -0.5, len: 13.5, amp: 0.12, phase: 1.7 }, { ang: 1.2, len: 8.2, amp: 0.07, phase: 4.1 }, { ang: -1.4, len: 5.1, amp: 0.04, phase: 2.4 },
];
export type SeaColors = { near: string; far: string; crest: string; sky: string; horizon: string; foam: string; stroke: number; sunGlint: number; fog: string; fogD: [number, number];
  /** low sun: the sea towards the sun warms up (less turquoise by day) and the painted golden path appears; 0 = none */ warm?: number };
export type Foam = { a: [number, number]; b: [number, number]; r: number; k?: number };
const MAXE = 8, MAXK = 4;

const VERT = /* glsl */ `
uniform float uT; uniform vec4 uWave[4]; uniform vec2 uCam, uDrift;
varying vec3 vW; varying float vDist;
void main(){
  vec3 p = position; p.xz += uCam;
  float fade = 1.0 - smoothstep(120.0, 420.0, length(p.xz - uCam));
  float h = 0.0;
  for (int i = 0; i < 4; i++) { vec4 o = uWave[i]; vec2 d = vec2(cos(o.x), sin(o.x)); float k = 6.2831853 / o.y; h += o.z * sin(k * dot(d, p.xz - uDrift) - sqrt(9.8 * k) * uT + o.w); }
  p.y = h * fade;
  vW = p; vDist = length(p.xz - uCam);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const FRAG = /* glsl */ `
uniform float uT; uniform vec4 uWave[4]; uniform vec3 uSun, uSunCol, uNear, uFar, uCrest, uSky, uHor, uFoam, uFog; uniform float uStroke, uGlint, uWarm; uniform vec2 uFD;
uniform vec4 uE[${MAXE}]; uniform float uEk[${MAXE}]; uniform int uNE;
uniform vec2 uDrift; uniform vec4 uK[${MAXK}]; uniform vec4 uKd[${MAXK}]; uniform int uNK;
varying vec3 vW; varying float vDist;
float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * ns(p); p = p * 2.07 + 3.1; a *= 0.5; } return v; }
// foam cells: big patches with round holes (bubbles)
float cells(vec2 p){ vec2 i = floor(p), f = fract(p); float m = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); vec2 o = vec2(hs(i + g), hs(i + g + 7.3)); m = min(m, length(g + o - f)); } return m; }
float dSeg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0); return length(pa - ba * h); }
void main(){
  vec2 p = vW.xz; vec2 pw = p - uDrift; float fade = 1.0 - smoothstep(120.0, 420.0, vDist);
  // normal: long waves (analytic) + a fine ripple that fades with distance before it aliases
  vec2 g = vec2(0.0);
  for (int i = 0; i < 4; i++) { vec4 o = uWave[i]; vec2 d = vec2(cos(o.x), sin(o.x)); float k = 6.2831853 / o.y; g += o.z * k * d * cos(k * dot(d, pw) - sqrt(9.8 * k) * uT + o.w); }
  g *= fade;
  float rz = 1.0 - smoothstep(25.0, 140.0, vDist);
  for (int i = 0; i < 6; i++) { float fi = float(i); float a = fi * 2.399 + 0.6; vec2 d = vec2(cos(a), sin(a)); float L = 0.55 + fi * 0.42; float k = 6.2831853 / L;
    g += 0.009 * k * d * cos(k * dot(d, pw) - sqrt(9.8 * k) * uT + fi * 1.3) * (0.35 + 0.65 * rz) * L * 0.6; }
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vW);
  float cr = clamp(0.5 + 0.5 * (vW.y / 0.32), 0.0, 1.0);                 // 0 trough, 1 crest
  vec3 base = mix(uNear, uFar, smoothstep(8.0, 260.0, vDist));
  // light passing through the crest (light turquoise towards the sun)
  float tr = pow(max(dot(-V, -uSun) * 0.5 + 0.5, 0.0), 3.0) * cr * fade;
  base = mix(base, uCrest, 0.35 * cr + 0.4 * tr);
  float dif = 0.72 + 0.36 * max(dot(N, uSun), 0.0);
  vec3 c = base * dif;
  // reflected sky (fresnel)
  vec3 R = reflect(-V, N); R.y = abs(R.y);
  vec3 sky = mix(uHor, uSky, pow(clamp(R.y, 0.0, 1.0), 0.55));
  float F = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  c = mix(c, sky, clamp(F, 0.0, 0.16));
  // sun or moon path: a narrow glint + a wide glow
  float sd = max(dot(R, uSun), 0.0);
  c += uSunCol * uGlint * (2.2 * pow(sd, 900.0) + 0.16 * pow(sd, 60.0));
  // low sun (uWarm): water facing the sun takes its colour and a golden path of strokes that runs from the sun to the camera
  if (uWarm > 0.0) { vec2 vh = normalize(vW.xz - cameraPosition.xz), sh = normalize(uSun.xz + 1e-5); float az = max(dot(vh, sh), 0.0), low = 1.0 - smoothstep(0.15, 0.6, uSun.y);
    float wm = uWarm * low * smoothstep(0.2, 0.97, az);
    c = mix(c, c * 0.7 + uSunCol * 0.2 + uHor * 0.05, wm * 0.4);
    float path = pow(az, 260.0) * low * uWarm; float glit = smoothstep(0.6, 0.95, cr + 0.35 * fbm(pw * vec2(0.9, 2.6) + uT * 0.15));
    c += uSunCol * uGlint * path * (0.06 + 0.55 * glit + 0.5 * pow(sd, 40.0)); }
  // painted strokes of the target style: light commas on the crest and dark ones in the trough, stretched along the main wave
  // two layers: near (commas of ~3 m) and far (3× bigger, up to 300 m); one in four light commas is a WHITE foam crest
  vec2 d0 = vec2(cos(uWave[0].x), sin(uWave[0].x)), t0 = vec2(-d0.y, d0.x);
  for (int layer = 0; layer < 2; layer++) {
    float sc = layer == 0 ? 1.0 : 0.34;
    float tz = uStroke * (layer == 0 ? 1.0 - smoothstep(25.0, 110.0, vDist) : smoothstep(30.0, 80.0, vDist) * (1.0 - smoothstep(180.0, 420.0, vDist)));
    if (tz <= 0.0) continue;
    vec2 q = vec2(dot(pw, t0) * 0.32, dot(pw, d0) * 1.25) * sc + vec2(fbm(pw * 0.21 * sc) * 2.0, 0.0) + float(layer) * 17.3;
    vec2 ci = floor(q); vec2 cf = fract(q) - 0.5; float rnd = hs(ci);
    vec2 off = vec2(hs(ci + 3.1) - 0.5, hs(ci + 5.7) - 0.5) * 0.45;
    vec2 e = (cf - off) * vec2(1.0, 4.2); e.y += 0.25 * e.x * e.x * 3.0;     // curved comma
    float comma = 1.0 - smoothstep(0.16, 0.24, length(e) + 0.12 * abs(cf.x));
    float lite = comma * step(0.45, rnd) * smoothstep(0.38, 0.62, cr);
    float dark = comma * step(rnd, 0.38) * smoothstep(0.62, 0.36, cr);
    float white = lite * step(0.64, rnd) * (0.6 + 0.4 * sin(uT * 1.3 + rnd * 40.0));   // the crest breaks and fades
    c = mix(c, uCrest * 1.35 + 0.08, lite * 0.85 * tz);
    c = mix(c, uFoam, clamp(white, 0.0, 1.0) * 0.95 * tz);
    c = mix(c, uNear * 0.5, dark * 0.75 * tz);
  }
  // sun (or moon) glints on the water: sparks that switch on and off along the light path
  { vec2 sc3 = floor(pw * 2.2); float on = hs(sc3 + floor(uT * 7.0 + hs(sc3) * 7.0) * 1.37);
    float lane = pow(sd, 18.0) * (1.0 - smoothstep(20.0, 260.0, vDist));
    vec2 fc = fract(pw * 2.2) - 0.5; float pt = 1.0 - smoothstep(0.05, 0.2, length(fc));
    c += uSunCol * uGlint * step(0.93, on) * pt * lane * 2.4; }
  float fo0 = smoothstep(uFD.x, uFD.y, vDist);
  // foam: capsules (hulls, barrel) with a ring, bubbles and wake; more foam on the crest
  float foam = 0.0;
  for (int i = 0; i < ${MAXE}; i++) { if (i >= uNE) break; vec4 e = uE[i]; float r = uEk[i];
    float d = dSeg(p, e.xy, e.zw) - r;
    float ring = (1.0 - smoothstep(0.0, 0.55 + 0.25 * ns(p * 1.7 + uT), d)) * step(-0.4, d);
    foam = max(foam, ring); }
  float cel = cells(pw * 2.3 + vec2(uT * 0.05, 0.0)), cel2 = cells(pw * 6.1 - vec2(0.0, uT * 0.08));
  float tex = smoothstep(0.15, 0.55, cel) * (0.55 + 0.45 * smoothstep(0.1, 0.4, cel2));
  float foamCr = smoothstep(0.8, 1.0, cr) * smoothstep(0.5, 0.7, fbm(pw * 0.9 + uT * 0.1)) * fade * 0.9;
  // WAKES: per hull, bow whisker, the arms of the V that open and fade, a turbulent wake behind the stern; churned water gets lighter
  float wk = 0.0, churn = 0.0;
  float farT = smoothstep(35.0, 140.0, vDist), texW = mix(tex, 0.55 + 0.45 * smoothstep(0.35, 0.65, fbm(pw * 0.35)), farT);
  for (int i = 0; i < ${MAXK}; i++) { if (i >= uNK) break; vec4 k = uK[i], kd = uKd[i];
    float hL = kd.x, hB = kd.y, s = clamp(kd.z / 3.2, 0.0, 1.6), Lw = kd.w; if (s <= 0.01) continue;
    vec2 d = p - k.xy; float u = dot(d, k.zw), av = abs(dot(d, vec2(-k.w, k.z)));
    float du = hL - u; if (du < -0.15 * hL - 1.0 || du > Lw * 4.0 + 2.0 * hL) continue;
    float hw = hB * sqrt(clamp(1.0 - pow(clamp(u / hL, -1.0, 1.0), 2.0), 0.04, 1.0));     // half beam at u (spindle-shaped hull)
    // bow whisker: a band that hugs the bow and widens with speed; a cushion of foam in front of the stem
    float bw = (0.35 + 0.15 * hB) * (0.6 + s) * (0.4 + 0.6 * smoothstep(-0.2 * hL, 0.9 * hL, u));
    float big = (1.0 - smoothstep(0.0, bw, av - hw)) * step(-0.3, av - hw) * smoothstep(-0.4 * hL, 0.6 * hL, u);
    float stem = (1.0 - smoothstep(0.0, 0.5 + 0.13 * hB, length(vec2(max(u - hL, 0.0), av)))) * step(0.85 * hL, u);
    // arms of the V from the bow: they open at ~19° and fade along Lw
    float arm = abs(av - (0.25 * hB + 0.33 * du)), w = 0.2 + 0.045 * du + 0.08 * hB;
    float fA = exp(-du / Lw) * smoothstep(0.15 * hL, 0.6 * hL, du);
    float armF = (1.0 - smoothstep(0.0, w, arm)) * fA * (0.55 + 0.45 * smoothstep(0.3, 0.7, fbm(pw * 0.6 + float(i) * 3.0)));
    // waves of the V (diagonal crests inside the arms), colour only
    float inside = smoothstep(0.0, 0.6 * w, (0.25 * hB + 0.33 * du) - av) * fA;
    // turbulent wake behind the stern
    float us = du - 2.0 * hL, ww = hB * 0.8 + 0.07 * max(us, 0.0);
    float turb = (1.0 - smoothstep(ww * 0.45, ww, av)) * exp(-max(us, 0.0) / (0.9 * Lw)) * smoothstep(-0.5 * hL, 0.0, us);
    // foam in STREAKS along the hull (not in dots): cells stretched along the bow axes, in water coordinates (they drift astern)
    vec2 ql = vec2(dot(pw, k.zw) * 0.28, dot(pw, vec2(-k.w, k.z)) * 1.6);
    float tx = mix(smoothstep(0.1, 0.5, cells(ql)) * (0.55 + 0.45 * smoothstep(0.08, 0.4, cells(ql * 2.6 + 5.0))), 0.55 + 0.45 * smoothstep(0.35, 0.65, fbm(pw * 0.35)), farT);
    wk = max(wk, s * max(max(big * 1.2, stem), max(armF, turb * 0.95)) * tx);
    churn = max(churn, s * max(turb, inside * 0.5)); }
  c = mix(c, uCrest * 1.15 + 0.04, clamp(churn, 0.0, 1.0) * 0.35 * (1.0 - fo0));
  float E = clamp(foam * tex * 1.25 + foamCr * tex + wk * 1.35, 0.0, 1.0);
  c = mix(c, uFoam * (0.75 + 0.35 * max(dot(N, uSun), 0.0)), E);
  // air: far things melt into the sky fog
  float fo = smoothstep(uFD.x, uFD.y, vDist);
  c = mix(c, uFog, fo);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const lin = (h: string) => new THREE.Color(h);

export class Sea {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; foam: Foam[] = [];
  /** flowing water: displacement of the water (m, [x, z]) at time t; waves, foam and strokes go with it (relative motion) */
  drift: ((t: number) => [number, number]) | null = null;
  /** hull wakes: c centre, dir bow direction, L length, B beam, vel m/s relative to the water */
  wakes: { c: [number, number]; dir: [number, number]; L: number; B: number; vel: number }[] = [];
  /** pitch and roll: ×roll on top of what the waves give */
  roll = 1;
  constructor(parent: THREE.Object3D, private waves: Wave[] = WAVES, o: { rings?: number; sides?: number; radius?: number } = {}) {
    // radial mesh centred on the camera: dense near (rings of ~0.25 m) and open up to the horizon
    const A = o.rings ?? 260, S = o.sides ?? 256, R = o.radius ?? 3000, pos: number[] = [], idx: number[] = [];
    const rr = (i: number) => (i === 0 ? 0 : 0.25 * (Math.pow(R / 0.25, i / A)));
    for (let i = 0; i <= A; i++) for (let j = 0; j < S; j++) { const a = (j / S) * Math.PI * 2, r = rr(i); pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); }
    for (let i = 0; i < A; i++) for (let j = 0; j < S; j++) { const a = i * S + j, b = i * S + ((j + 1) % S), c = (i + 1) * S + j, d = (i + 1) * S + ((j + 1) % S); idx.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx);
    const U: Record<string, THREE.IUniform> = {
      uT: { value: 0 }, uCam: { value: new THREE.Vector2() }, uWave: { value: waves.slice(0, 4).map((w) => new THREE.Vector4(w.ang, w.len, w.amp, w.phase ?? 0)) },
      uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uNear: { value: new THREE.Color() }, uFar: { value: new THREE.Color() }, uCrest: { value: new THREE.Color() },
      uSky: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uFoam: { value: new THREE.Color() }, uFog: { value: new THREE.Color() }, uStroke: { value: 1 }, uGlint: { value: 1 }, uWarm: { value: 0 }, uFD: { value: new THREE.Vector2(200, 2000) },
      uE: { value: Array.from({ length: MAXE }, () => new THREE.Vector4()) }, uEk: { value: new Array(MAXE).fill(0) }, uNE: { value: 0 },
      uDrift: { value: new THREE.Vector2() }, uK: { value: Array.from({ length: MAXK }, () => new THREE.Vector4()) }, uKd: { value: Array.from({ length: MAXK }, () => new THREE.Vector4()) }, uNK: { value: 0 },
    };
    this.mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.frustumCulled = false; this.mesh.receiveShadow = false; this.mesh.renderOrder = -1;
    parent.add(this.mesh);
  }
  /** the wave at (x, z) at time t (s): the same sum as the shader */
  height(x: number, z: number, t: number) {
    const dr = this.drift ? this.drift(t) : [0, 0]; x -= dr[0]; z -= dr[1];
    let h = 0; for (const o of this.waves.slice(0, 4)) { const k = (Math.PI * 2) / o.len; h += o.amp * Math.sin(k * (Math.cos(o.ang) * x + Math.sin(o.ang) * z) - Math.sqrt(9.8 * k) * t + (o.phase ?? 0)); } return h;
  }
  /** pitch and roll of a hull of length L and beam B centred at (x, z) with heading ry: { y, rx, rz } */
  floatHull(x: number, z: number, ry: number, L: number, B: number, t: number) {
    const c = Math.cos(ry), s = Math.sin(ry), h = (dx: number, dz: number) => this.height(x + c * dx + s * dz, z - s * dx + c * dz, t);
    const bow = h(L / 2, 0), stern = h(-L / 2, 0), stb = h(0, B / 2), port = h(0, -B / 2);
    return { y: (bow + stern + stb + port) / 4, rz: this.roll * Math.atan2(bow - stern, L), rx: -this.roll * Math.atan2(stb - port, B) };
  }
  update(t: number, cam: THREE.Camera, o: SeaColors & { sun: THREE.Vector3; sunCol: THREE.Color | string }) {
    const U = this.mat.uniforms; U.uT.value = t;
    U.uCam.value.set(Math.round(cam.position.x / 4) * 4, Math.round(cam.position.z / 4) * 4);
    U.uSun.value.copy(o.sun).normalize(); (U.uSunCol.value as THREE.Color).set(o.sunCol as THREE.Color);
    (U.uNear.value as THREE.Color).copy(lin(o.near)); (U.uFar.value as THREE.Color).copy(lin(o.far)); (U.uCrest.value as THREE.Color).copy(lin(o.crest));
    (U.uSky.value as THREE.Color).copy(lin(o.sky)); (U.uHor.value as THREE.Color).copy(lin(o.horizon)); (U.uFoam.value as THREE.Color).copy(lin(o.foam)); (U.uFog.value as THREE.Color).copy(lin(o.fog));
    U.uStroke.value = o.stroke; U.uGlint.value = o.sunGlint; U.uWarm.value = o.warm ?? 0; U.uFD.value.set(...o.fogD);
    const dr = this.drift ? this.drift(t) : [0, 0]; U.uDrift.value.set(dr[0], dr[1]);
    const K = this.wakes.slice(0, MAXK); U.uNK.value = K.length;
    K.forEach((k, i) => { (U.uK.value as THREE.Vector4[])[i].set(k.c[0], k.c[1], k.dir[0], k.dir[1]); (U.uKd.value as THREE.Vector4[])[i].set(k.L / 2, k.B / 2, k.vel, Math.max(6, k.L * 1.6)); });
    const E = this.foam.slice(0, MAXE); U.uNE.value = E.length;
    E.forEach((e, i) => { (U.uE.value as THREE.Vector4[])[i].set(e.a[0], e.a[1], e.b[0], e.b[1]); (U.uEk.value as number[])[i] = e.r; });
  }
}
```
</file>

================================================================================
# SECTION: QUALITY CHECKERS (Camera, Contacts, Flaw Scan, Hit Scan)
================================================================================

<file path="checkers/cam_dump.cjs">
```javascript
#!/usr/bin/env node
// Dump the camera of every video frame (basis + the world frame it shows) so hit_scan.py can keep only the
// collisions the lens actually sees.
const path = require("path");
const fs = require("fs");
const { pathToFileURL } = require("url");

const HELP = `usage: node cam_dump.cjs <camera source> [--out cam.json] [--fps 30] [--width 1080] [--height 1920]

<camera source> is ONE of:

  1) a JavaScript module (.cjs / .js CommonJS, or .mjs ES module), e.g. your story/camera code bundled with
     esbuild:  npx esbuild src/camera.ts --bundle --platform=node --format=cjs --outfile=out/camera.cjs
     It must export either
       cameraAt(f) -> { pos: [x,y,z], look: [x,y,z], fov: vertical degrees, sf?: world frame }
     or the shot-based pair
       shotAt(f)          -> { id }                       the shot shown on video frame f
       camAt(shotId, f)   -> { pos: [x,y,z], look: [x,y,z], fov: vertical degrees }
     plus
       TOTAL (or TOTAL_REAL)   number of video frames
     and optionally
       canon(f)           -> the canonical frame for video frame f (when a second-language cut is retimed;
                             default: f itself)
       worldT(shotId, f)  -> the world time in seconds that shot is staged at (default: f / fps)

  2) a JSON file with the camera already sampled per video frame:
       [ { "f": 0, "pos": [x,y,z], "look": [x,y,z], "fov": 40, "sf": 0 }, ... ]
     or { "frames": [ ... ] }.  "sf" (world frame) defaults to "f".

Output (stdout or --out): a JSON array, one object per video frame
  { f, g, id, sf, pos, fw, rt, up, tv, th }
  f = video frame, g = canonical frame, id = shot id, sf = world frame (matches the f of the HIT log lines),
  fw/rt/up = unit forward/right/up vectors (world up = +Y), tv = tan(vertical fov / 2), th = tv * width / height.

examples:
  node cam_dump.cjs out/camera.cjs --out out/cam.json
  node cam_dump.cjs out/camera_track.json --out out/cam.json --width 1080 --height 1920
then:
  python hit_scan.py out/check_en.log --cam out/cam.json

requires: Node.js 18+ (no npm packages)`;

function parseArgs(argv) {
  const o = { src: null, out: null, fps: 30, width: 1080, height: 1920 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") { console.log(HELP); process.exit(0); }
    else if (a === "--out") o.out = argv[++i];
    else if (a === "--fps") o.fps = Number(argv[++i]);
    else if (a === "--width") o.width = Number(argv[++i]);
    else if (a === "--height") o.height = Number(argv[++i]);
    else if (a.startsWith("--")) { console.error(`unknown option ${a}\n\n${HELP}`); process.exit(2); }
    else if (!o.src) o.src = a;
    else { console.error(`unexpected argument ${a}`); process.exit(2); }
  }
  if (!o.src) { console.error(HELP); process.exit(2); }
  for (const k of ["fps", "width", "height"]) if (!(o[k] > 0)) { console.error(`--${k} must be a positive number`); process.exit(2); }
  return o;
}

const sub = (a, b) => a.map((v, i) => v - b[i]);
const nrm = (a) => { const n = Math.hypot(...a) || 1; return a.map((v) => v / n); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

function basis(c, aspect) {
  const fw = nrm(sub(c.look, c.pos)), rt = nrm(cross(fw, [0, 1, 0])), up = cross(rt, fw);
  const tv = Math.tan((c.fov * Math.PI) / 360);
  return { pos: c.pos, fw, rt, up, tv, th: tv * aspect };
}

async function loadModule(p) {
  if (p.endsWith(".mjs")) return await import(pathToFileURL(p).href);
  return require(p);
}

async function main() {
  const o = parseArgs(process.argv.slice(2));
  const src = path.resolve(o.src);
  if (!fs.existsSync(src)) { console.error(`not found: ${src}`); process.exit(2); }
  const aspect = o.width / o.height, out = [];

  if (src.toLowerCase().endsWith(".json")) {
    const j = JSON.parse(fs.readFileSync(src, "utf8"));
    const frames = Array.isArray(j) ? j : j.frames;
    if (!Array.isArray(frames)) { console.error("JSON must be an array of frames or { frames: [...] }"); process.exit(2); }
    frames.forEach((c, i) => {
      const f = c.f ?? i;
      out.push({ f, g: f, id: c.id ?? null, sf: c.sf ?? f, ...basis(c, aspect) });
    });
  } else {
    const m = await loadModule(src);
    const S = m.default && !m.camAt && !m.cameraAt ? m.default : m;
    const N = S.TOTAL_REAL ?? S.TOTAL;
    if (!(N > 0)) { console.error("the module must export TOTAL (or TOTAL_REAL): the number of video frames"); process.exit(2); }
    const CN = S.canon ?? ((f) => f);
    if (S.cameraAt) {
      for (let f = 0; f < N; f++) {
        const g = CN(f), c = S.cameraAt(g);
        out.push({ f, g, id: null, sf: c.sf ?? g, ...basis(c, aspect) });
      }
    } else if (S.shotAt && S.camAt) {
      const WT = S.worldT ?? ((_id, g) => g / o.fps);
      for (let f = 0; f < N; f++) {
        const g = CN(f), sh = S.shotAt(g), c = S.camAt(sh.id, g);
        out.push({ f, g, id: sh.id, sf: Math.round(WT(sh.id, g) * o.fps), ...basis(c, aspect) });
      }
    } else {
      console.error("the module must export cameraAt(f), or shotAt(f) + camAt(shotId, f) (see --help)");
      process.exit(2);
    }
  }

  const txt = JSON.stringify(out);
  if (o.out) { fs.mkdirSync(path.dirname(path.resolve(o.out)), { recursive: true }); fs.writeFileSync(o.out, txt); console.error(`wrote ${out.length} frames -> ${o.out}`); }
  else process.stdout.write(txt);
}

main().catch((e) => { console.error(e && e.stack ? e.stack : String(e)); process.exit(1); });
```
</file>

<file path="checkers/camera_check.ts">
```typescript
// CHECKER · CAMERA, without rendering: measures a camera path frame by frame and says PASS / FAIL with its number.
// It only WARNS: it never changes your camera. Feed it the same pure function your scene uses (camera = f(frame)).
//   import { checkCamera } from "../../checkers/camera_check";
//   const r = checkCamera({ frames: 300, shot: (F) => ({ pos, target, fov, roll }), cuts: [120] });  console.log(r.lines.join("\n"));
// What it measures (at the output height, 1920 px by default):
//  · NaN       : any non-finite number in the path.
//  · CUTS      : jumps from one frame to the next (position > jumpMetres or view > jumpDegrees) outside the declared fast sweeps.
//                They must be exactly the cuts you declared, and no more than maxCuts.
//  · STILL     : % of frames whose on-screen motion (view turn + parallax of the position at the distance of the target + zoom) is < stillPx px/f.
//                A camera that stands still looks dead; keep it ≤ maxStillPct and report the longest still run.
//  · ROLL      : |roll| ≤ maxRoll degrees and no change faster than maxRollStep degrees per frame.
//  · FIELD     : the vertical field of view never above maxFov (wider looks like a fish-eye; use it on purpose, not by accident).
//  · WIDE      : (optional) share of frames with a very wide lens (wideFov range), if your style asks for a minimum.
//  · LOOP      : (optional) the last frame flows into the first one with no jump (for looping shorts).
//  · PACE      : median on-screen motion per shot (between cuts), in px/f, to compare shots with each other.

export type V3 = [number, number, number];
export type CamFrame = { pos: V3; target: V3; fov: number; roll?: number };
export type CameraLimits = { maxCuts: number; jumpMetres: number; jumpDegrees: number; stillPx: number; maxStillPct: number; maxRoll: number; maxRollStep: number; maxFov: number;
  wideFov?: [number, number]; minWidePct?: number; loop?: boolean };
export type CameraSpec = {
  /** number of frames (the path is sampled at 0 … frames) */ frames: number;
  /** output height in px (motion is measured in px of this height) */ height?: number;
  shot: (F: number) => CamFrame;
  /** frames where a cut is declared (the jump between F-1 and F is allowed) */ cuts?: number[];
  /** declared fast sweeps (whip pans): jumps inside (f0, f1] are allowed */ sweeps?: { f0: number; f1: number }[];
  limits?: Partial<CameraLimits>;
};
export const CAMERA_DEFAULTS: CameraLimits = { maxCuts: 12, jumpMetres: 3, jumpDegrees: 20, stillPx: 0.5, maxStillPct: 8, maxRoll: 18, maxRollStep: 2, maxFov: 112 };

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = (a: number[]) => Math.hypot(a[0], a[1], a[2]);
const dir = (t: CamFrame): V3 => { const d = sub(t.target, t.pos), l = len(d) || 1; return [d[0] / l, d[1] / l, d[2] / l]; };
const ang = (a: V3, b: V3) => (Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) * 180) / Math.PI;
const ok = (b: boolean) => (b ? "PASS" : "FAIL"), n1 = (x: number) => x.toFixed(1);

/** on-screen motion between two frames, in px/f: view turn + lateral parallax at the target distance + zoom (fov change and dolly towards the target) */
export function screenMotion(a: CamFrame, b: CamFrame, height = 1920) {
  const pxDeg = height / b.fov, turn = ang(dir(a), dir(b)) * pxDeg;
  const d = len(sub(b.target, b.pos)), v = dir(b), p = sub(b.pos, a.pos), fr = p[0] * v[0] + p[1] * v[1] + p[2] * v[2];
  const per = len([p[0] - fr * v[0], p[1] - fr * v[1], p[2] - fr * v[2]]);
  const lateral = (per / Math.max(0.3, d)) * (180 / Math.PI) * pxDeg * 0.5, zoom = (Math.abs(b.fov - a.fov) / b.fov + Math.abs(fr) / Math.max(0.3, d)) * (height / 4);
  return turn + lateral + zoom;
}

export function checkCamera(spec: CameraSpec): { lines: string[]; pass: boolean } {
  const L = { ...CAMERA_DEFAULTS, ...spec.limits }, N = spec.frames, H = spec.height ?? 1920, cuts = spec.cuts ?? [], sweeps = spec.sweeps ?? [];
  const T: CamFrame[] = []; for (let F = 0; F <= N; F++) T.push(spec.shot(F));
  const out: string[] = [], verdicts: boolean[] = [], line = (s: string, pass?: boolean) => { out.push(pass === undefined ? s : `${s} → ${ok(pass)}`); if (pass !== undefined) verdicts.push(pass); };

  const nan = T.findIndex((t) => ![...t.pos, ...t.target, t.fov, t.roll ?? 0].every(Number.isFinite));
  line(`NaN: ${nan < 0 ? "none" : `at f${nan}`}`, nan < 0);
  if (nan >= 0) return { lines: out, pass: false };

  // ---- cuts ----
  const inSweep = (F: number) => sweeps.some((s) => F > s.f0 && F <= s.f1);
  const jumps: number[] = [];
  for (let F = 1; F < N; F++) { if (inSweep(F)) continue; const a = T[F - 1], b = T[F]; if (len(sub(b.pos, a.pos)) > L.jumpMetres || ang(dir(a), dir(b)) > L.jumpDegrees) jumps.push(F); }
  const same = jumps.length === cuts.length && jumps.every((f) => cuts.includes(f));
  line(`CUTS: ${jumps.length} jumps measured (${jumps.join(" ") || "-"}); declared ${cuts.length} (${cuts.join(" ") || "-"}); limit ${L.maxCuts}`, jumps.length <= L.maxCuts && same);

  // ---- still ----
  const px: number[] = []; for (let F = 1; F < N; F++) if (!jumps.includes(F)) px.push(screenMotion(T[F - 1], T[F], H));
  const still = px.filter((x) => x < L.stillPx).length, pct = (100 * still) / Math.max(1, px.length), sorted = [...px].sort((a, b) => a - b);
  line(`STILL: ${n1(pct)} % of frames < ${L.stillPx} px/f (limit ${L.maxStillPct} %); median ${n1(sorted[sorted.length >> 1] ?? 0)} px/f, p90 ${n1(sorted[Math.floor(sorted.length * 0.9)] ?? 0)}`, pct <= L.maxStillPct);
  let run = 0, worst = 0, where = 0; for (let F = 1; F < N; F++) { if (jumps.includes(F)) { run = 0; continue; } if (screenMotion(T[F - 1], T[F], H) < L.stillPx) { run++; if (run > worst) { worst = run; where = F; } } else run = 0; }
  line(`   longest still run: ${worst} f${worst ? ` (ends at f${where})` : ""}`);

  // ---- roll ----
  let rMax = 0, dMax = 0, dF = 0; for (let F = 0; F < N; F++) { const r = T[F].roll ?? 0; rMax = Math.max(rMax, Math.abs(r)); if (F && !jumps.includes(F)) { const d = Math.abs(r - (T[F - 1].roll ?? 0)); if (d > dMax) { dMax = d; dF = F; } } }
  line(`ROLL: max ${n1(rMax)}° (≤ ${L.maxRoll}) · fastest change ${dMax.toFixed(2)}°/f at f${dF} (≤ ${L.maxRollStep})`, rMax <= L.maxRoll && dMax <= L.maxRollStep);

  // ---- field of view ----
  const fovMax = Math.max(...T.slice(0, N).map((t) => t.fov)), fovMin = Math.min(...T.slice(0, N).map((t) => t.fov));
  line(`FIELD: ${n1(fovMin)}°-${n1(fovMax)}° vertical (limit ${L.maxFov})`, fovMax <= L.maxFov + 0.01);
  if (L.wideFov && L.minWidePct !== undefined) { const [a, b] = L.wideFov, w = (100 * T.slice(0, N).filter((t) => t.fov >= a && t.fov <= b).length) / N;
    line(`WIDE: ${n1(w)} % of frames with a ${a}-${b}° lens (goal ≥ ${L.minWidePct} %)`, w >= L.minWidePct); }

  // ---- loop ----
  if (L.loop) { const gap = len(sub(T[N].pos, T[0].pos)) + ang(dir(T[N]), dir(T[0])) / 100; line(`LOOP: camera(${N}) vs camera(0) differ by ${gap.toFixed(4)}`, gap < 1e-3); }

  // ---- pace per shot ----
  const edges = [0, ...jumps, N], pace: string[] = [];
  for (let i = 0; i < edges.length - 1; i++) { const v: number[] = []; for (let F = edges[i] + 1; F < edges[i + 1]; F++) v.push(screenMotion(T[F - 1], T[F], H)); v.sort((a, b) => a - b); pace.push(`f${edges[i]}-${edges[i + 1]}: ${n1(v[v.length >> 1] ?? 0)}`); }
  line(`PACE (median px/f per shot): ${pace.join(" · ")}`);
  return { lines: out, pass: verdicts.every(Boolean) };
}
```
</file>

<file path="checkers/contacts.ts">
```typescript
// CHECKER · CONTACTS, without rendering: every support is MEASURED, frame by frame, and gets PASS / FAIL with its worst number.
//  · TOUCH   : a hand (a ball of radius r) resting on a surface: gap ≤ maxGap (1 cm) and it never sinks in more than maxBite (3 mm).
//  · PLANTED : a foot declared planted sits on the ground (± tol) for the whole span (or at least minOnGround of it) and does not slide (≤ maxSlide per frame).
//              A foot that never reaches the ground FAILS (it floats); so does a span with no frames.
//  · CLEAR   : two things that must not touch (bodies, props, the mast…) keep at least minAir between them.
// Measure the surface on the REAL shape (the same function or mesh the scene draws), never by eye: an anchor placed by hand is usually
// off by several cm, and that is exactly the hand that floats or the barrel that sinks into the rail in the final video.
// An empty spec FAILS: "nothing checked" is never a PASS.
// It only WARNS: it never moves anything. Units: metres.
import * as THREE from "three";

export type P3 = [number, number, number];
/** signed distance from a point to a surface (m): + outside, − inside */
export type Surface = (p: P3) => number;

// ---------- shapes (signed distance) ----------
/** horizontal plane at height y0 (a floor or a deck) */
export const plane = (y0 = 0): Surface => (p) => p[1] - y0;
export const sphere = (c: P3, r: number): Surface => (p) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r;
/** upright solid of revolution standing at `base` (barrel, post, column): radius r(h) at height h above the base, flat top at `top` */
export const lathe = (base: P3, top: number, radiusAt: (h: number) => number): Surface => (p) => {
  const h = p[1] - base[1], rho = Math.hypot(p[0] - base[0], p[2] - base[2]);
  if (h >= 0 && h <= top) { const side = rho - radiusAt(h), cap = Math.max(-h, h - top); return side > 0 ? side : Math.max(side, cap); }
  const y = h < 0 ? 0 : top, edge = radiusAt(y), off = Math.max(0, rho - edge); return Math.hypot(off, h < 0 ? h : h - top);
};
/** upright capsule (a character's body seen from above, a mast…): axis at (x, z) from y0 to y1, radius r */
export const capsuleY = (x: number, z: number, y0: number, y1: number, r: number): Surface => (p) => {
  const y = Math.min(y1, Math.max(y0, p[1])); return Math.hypot(p[0] - x, p[1] - y, p[2] - z) - r; };
/** air (m) from a ball (a head, a hand) to any surface: use it for a head near a seat back, a beam or a door frame */
export const airTo = (surface: Surface, center: P3, r: number) => surface(center) - r;
/** air (m) between two upright capsules: horizontal distance minus both radii (if their heights overlap) */
export const capsuleAir = (a: { x: number; z: number; y0: number; y1: number; r: number }, b: { x: number; z: number; y0: number; y1: number; r: number }) =>
  a.y1 < b.y0 || b.y1 < a.y0 ? Infinity : Math.hypot(a.x - b.x, a.z - b.z) - a.r - b.r;

/** highest point of a set of meshes under (x, z), measured with a ray from above (for rails, roofs, uneven decks).
 *  `frame` = matrix of the local space you work in (e.g. the deck), so x/z/y are local; the meshes must have their world matrices updated. */
export function topByRay(meshes: THREE.Object3D[], x: number, z: number, frame = new THREE.Matrix4(), from = 50) {
  const inv = frame.clone().invert(), down = new THREE.Vector3(0, -1, 0).transformDirection(frame), rc = new THREE.Raycaster();
  rc.set(new THREE.Vector3(x, from, z).applyMatrix4(frame), down); const h = rc.intersectObjects(meshes, true)[0];
  return h ? h.point.clone().applyMatrix4(inv).y : null;
}

// ---------- what to check ----------
type Span = { from?: number; to?: number };
export type Touch = Span & { name: string; point: (F: number) => P3; radius?: number; surface: Surface; maxGap?: number; maxBite?: number };
export type Planted = Span & { name: string; foot: (F: number) => P3; ground?: number; tol?: number; maxSlide?: number; minOnGround?: number };
export type Clear = Span & { name: string; air: (F: number) => number; minAir?: number };
export type ContactSpec = { frames: number; touches?: Touch[]; feet?: Planted[]; clear?: Clear[] };

const ok = (b: boolean) => (b ? "PASS" : "FAIL"), cm = (m: number) => `${(m * 100).toFixed(1)} cm`, mm = (m: number) => `${(m * 1000).toFixed(1)} mm`;
const span = (s: Span, N: number) => [s.from ?? 0, Math.min(N - 1, s.to ?? N - 1)];
const noFrames = (kind: string, name: string, a: number, b: number) => `${kind} ${name} (f${a}-${b}): the span has no frames → FAIL`;

export function checkContacts(spec: ContactSpec): { lines: string[]; pass: boolean } {
  const out: string[] = [], verdicts: boolean[] = [], N = spec.frames;
  for (const t of spec.touches ?? []) {
    const [a, b] = span(t, N);
    if (b < a) { verdicts.push(false); out.push(noFrames("TOUCH", t.name, a, b)); continue; }
    const r = t.radius ?? 0, gapMax = t.maxGap ?? 0.01, biteMax = t.maxBite ?? 0.003;
    let worstGap = -Infinity, gapF = a, worstBite = 0, biteF = a;
    for (let F = a; F <= b; F++) { const d = t.surface(t.point(F)) - r; if (d > worstGap) { worstGap = d; gapF = F; } if (-d > worstBite) { worstBite = -d; biteF = F; } }
    const pass = worstGap <= gapMax && worstBite <= biteMax; verdicts.push(pass);
    out.push(`TOUCH ${t.name} (f${a}-${b}): widest gap ${cm(worstGap)} at f${gapF} (≤ ${cm(gapMax)}) · deepest bite ${mm(worstBite)} at f${biteF} (≤ ${mm(biteMax)}) → ${ok(pass)}`);
  }
  for (const p of spec.feet ?? []) {
    const [a, b] = span(p, N);
    if (b < a) { verdicts.push(false); out.push(noFrames("PLANTED", p.name, a, b)); continue; }
    const g = p.ground ?? 0, tol = p.tol ?? 0.005, slideMax = p.maxSlide ?? 0.002, need = Math.ceil((p.minOnGround ?? 1) * (b - a + 1));
    let sink = 0, sinkF = a, slide = 0, slideF = a, planted = 0, lift = 0, liftF = a, prev: P3 | null = null;
    for (let F = a; F <= b; F++) { const q = p.foot(F), dy = q[1] - g; if (-dy > sink) { sink = -dy; sinkF = F; } if (dy > lift) { lift = dy; liftF = F; }
      const on = Math.abs(dy) <= tol; if (on) planted++;
      if (on && prev) { const s = Math.hypot(q[0] - prev[0], q[2] - prev[2]); if (s > slide) { slide = s; slideF = F; } }
      prev = on ? q : null; }
    const pass = planted >= need && sink <= tol && slide <= slideMax; verdicts.push(pass);
    out.push(`PLANTED ${p.name} (f${a}-${b}): on the ground ${planted}/${b - a + 1} f (≥ ${need}) · highest lift ${mm(Math.max(0, lift))} at f${liftF} · fastest slide ${mm(slide)}/f at f${slideF} (≤ ${mm(slideMax)}) · sinks ${mm(sink)} at f${sinkF} (≤ ${mm(tol)}) → ${ok(pass)}`);
  }
  for (const c of spec.clear ?? []) {
    const [a, b] = span(c, N);
    if (b < a) { verdicts.push(false); out.push(noFrames("CLEAR", c.name, a, b)); continue; }
    const min = c.minAir ?? 0.03; let worst = Infinity, wf = a;
    for (let F = a; F <= b; F++) { const d = c.air(F); if (d < worst) { worst = d; wf = F; } }
    const pass = worst >= min; verdicts.push(pass);
    out.push(`CLEAR ${c.name} (f${a}-${b}): least air ${Number.isFinite(worst) ? cm(worst) : "∞"} at f${wf} (≥ ${cm(min)}) → ${ok(pass)}`);
  }
  if (!verdicts.length) { out.push("NOTHING CHECKED: the spec has no touches, feet or clearances → FAIL"); verdicts.push(false); }
  return { lines: out, pass: verdicts.every(Boolean) };
}
```
</file>

<file path="checkers/flaw_scan.py">
```python
"""Scan a rendered short for local flicker and sudden pops, the kind whole-frame checks miss.

  flicker: a small region goes up then back down (or down then up) within 1-2 frames while the frame around it is steady
  pop:     a small region jumps and stays (something appears or vanishes in one frame) while the frame around it is steady

The video is analysed as 216x384 greyscale in 12x12 blocks (18x32 blocks; made for vertical 9:16 video).
Writes OUTDIR/flaws.json and OUTDIR/flaw_XX.jpg sheets for the worst events (crops of frames t-1, t, t+1, t+2 around
each event at full resolution, the block boxed in magenta). Look at every sheet: some events are intended motion.

--meta JSON (optional) marks frames where a sudden change is expected, so they are skipped:
  {"shots":   [{"a": 0}, {"a": 95}, ...],      cut frames (skips a-2 .. a+2)
   "xfade":   [[310, 322], ...],               cross-fades  (skips a-2 .. b+2)
   "planned": [[540, 548], ...]}               intended pops/flashes (skips a-2 .. b+2)

Exit code: 0 = PASS (no event), 1 = FAIL (events found, see the sheets).
"""
import argparse
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw

W, H, BS = 216, 384, 12


def probe_size(src):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                        "-of", "csv=p=0:s=x", src], capture_output=True, text=True)
    try:
        w, h = r.stdout.strip().split("x")[:2]
        return int(w), int(h)
    except ValueError:
        raise SystemExit(f"ffprobe could not read the video size of {src}")


def main():
    ap = argparse.ArgumentParser(
        description="Detect local flicker and one-frame pops in a rendered video.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=__doc__ + """
examples:
  python flaw_scan.py out/final_en.mp4 qa/flaws
  python flaw_scan.py out/final_en.mp4 qa/flaws --meta qa/shots.json --sheets 12

requires: ffmpeg and ffprobe on the PATH; pip install numpy pillow""")
    ap.add_argument("video", help="rendered video (mp4 or anything ffmpeg reads)")
    ap.add_argument("outdir", help="folder for flaws.json and the flaw_XX.jpg sheets")
    ap.add_argument("--meta", help="JSON with cuts / cross-fades / planned pops to skip (format above)")
    ap.add_argument("--sheets", type=int, default=24, help="how many of the worst events get a sheet (default 24)")
    ap.add_argument("--print", dest="nprint", type=int, default=30, help="how many events to print (default 30)")
    a = ap.parse_args()

    src, out = a.video, a.outdir
    meta = {}
    if a.meta:
        with open(a.meta, encoding="utf-8") as fh:
            meta = json.load(fh)
    os.makedirs(out, exist_ok=True)
    vw, vh = probe_size(src)

    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-"],
                         capture_output=True, check=True).stdout
    F = np.frombuffer(raw, np.uint8).reshape(-1, H, W)
    N = len(F)
    B = F.reshape(N, H // BS, BS, W // BS, BS).astype(np.float32).mean(axis=(2, 4)) / 255.0  # block means (N, 32, 18)
    D = np.diff(B, axis=0)                                                                   # D[t] = B[t+1] - B[t]
    G = np.median(np.abs(D).reshape(len(D), -1), axis=1)                                    # how much the whole frame moves

    skip = set()
    for s in meta.get("shots", []):
        skip.update(range(s["a"] - 2, s["a"] + 3))
    for x0, x1 in meta.get("xfade", []) + meta.get("planned", []):
        skip.update(range(x0 - 2, x1 + 3))

    ev = []
    for t in range(2, N - 3):
        if t in skip:
            continue
        g = max(G[t - 1], G[t], G[t - 2] if t >= 2 else 0)
        da, db, dc = D[t - 1], D[t], D[t + 1]                  # into t, out of t, out of t+1
        # one-frame spike at t, or two-frame spike t..t+1
        m1 = np.minimum(np.abs(da), np.abs(db))
        flick1 = (da * db < 0) & (m1 > 0.05) & (np.abs(da + db) < 0.4 * m1)
        m2 = np.minimum(np.abs(da), np.abs(dc))
        flick2 = (da * dc < 0) & (m2 > 0.06) & (np.abs(db) < 0.3 * m2) & (np.abs(da + db + dc) < 0.4 * m2)
        pop = (np.abs(da) > 0.14) & (np.abs(D[t - 2]) < 0.02) & (np.abs(db) < 0.02)
        for kind, m in (("flicker", flick1 | flick2), ("pop", pop)):
            n = int(m.sum())
            if n == 0 or n > 40:                             # >40 blocks = a whole-area change, not a local fault
                continue
            if g > 0.035:                                    # the frame itself is moving fast (whip pan, shake)
                continue
            ys, xs = np.nonzero(m)
            sev = float(np.abs(da)[m].mean()) * (1 + 0.15 * n) / (1 + 20 * g)
            ev.append({"f": t, "kind": kind, "blocks": n, "sev": round(float(sev), 4),
                       "box": [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]})

    # merge events on neighbouring frames in the same place
    ev.sort(key=lambda e: e["f"])
    merged = []
    for e in ev:
        if (merged and e["f"] - merged[-1]["f"] <= 3 and e["kind"] == merged[-1]["kind"]
                and abs(e["box"][0] - merged[-1]["box"][0]) <= 3 and abs(e["box"][1] - merged[-1]["box"][1]) <= 3):
            merged[-1]["sev"] = max(merged[-1]["sev"], e["sev"])
            merged[-1]["n"] = merged[-1].get("n", 1) + 1
            continue
        merged.append(dict(e))
    merged.sort(key=lambda e: -e["sev"])
    with open(os.path.join(out, "flaws.json"), "w", encoding="utf-8") as fh:
        json.dump({"frames": N, "events": merged}, fh, indent=0)
    nf = sum(e["kind"] == "flicker" for e in merged)
    print(f"{N} frames, {len(merged)} events ({nf} flicker, {len(merged) - nf} pop)")
    for e in merged[: a.nprint]:
        print(f"  f{e['f']} {e['kind']} blocks={e['blocks']} sev={e['sev']} box={e['box']}")

    # sheets of the worst events: full-res crops around the box at t-1, t, t+1, t+2
    def frame(i):
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-vf", f"select=eq(n\\,{i})", "-frames:v", "1",
                            "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
        return Image.frombytes("RGB", (vw, vh), r)

    kx, ky = vw / W, vh / H
    for j, e in enumerate(merged[: a.sheets]):
        x0, y0, x1, y1 = e["box"]
        cx, cy = (x0 + x1 + 1) / 2 * BS * kx, (y0 + y1 + 1) / 2 * BS * ky
        half = min(max(160, (max(x1 - x0, y1 - y0) + 3) * BS * max(kx, ky) / 2), min(vw, vh) / 2)
        L = int(max(0, min(vw - 2 * half, cx - half)))
        T = int(max(0, min(vh - 2 * half, cy - half)))
        tiles = []
        for i in (e["f"] - 1, e["f"], e["f"] + 1, e["f"] + 2):
            im = frame(i).crop((L, T, L + int(2 * half), T + int(2 * half))).resize((320, 320))
            d = ImageDraw.Draw(im)
            s = 320 / (2 * half)
            d.rectangle([(x0 * BS * kx - L) * s, (y0 * BS * ky - T) * s, ((x1 + 1) * BS * kx - L) * s,
                         ((y1 + 1) * BS * ky - T) * s], outline=(255, 0, 255), width=2)
            d.text((4, 4), f"{i}", fill=(255, 255, 0))
            tiles.append(im)
        sheet = Image.new("RGB", (4 * 324, 340), (30, 30, 30))
        for q, im in enumerate(tiles):
            sheet.paste(im, (q * 324, 20))
        ImageDraw.Draw(sheet).text((4, 3), f"#{j} f{e['f']} {e['kind']} blocks={e['blocks']} sev={e['sev']}",
                                   fill=(255, 255, 255))
        sheet.save(os.path.join(out, f"flaw_{j:02d}.jpg"), quality=85)

    if merged:
        print(f"FAIL {len(merged)} flicker/pop event(s): look at {os.path.join(out, 'flaw_XX.jpg')} "
              "(mark intended ones as 'planned' in --meta)")
        sys.exit(1)
    print("PASS no local flicker or pop")


if __name__ == "__main__":
    main()
```
</file>

<file path="checkers/hit_scan.py">
```python
"""Sum up the HIT warnings of a debug render log (a set piece inside a character's body column) and group them into
frame runs per character + piece. With a camera dump (cam_dump.cjs) only hits on characters SEEN by the lens are kept
(inside the frame, 0.3..16 m in front of the camera), reported in video frames.

Expected log lines (anything else in the log is ignored), one per character, piece and frame, e.g. printed with
console.warn by the render in debug/check mode:
  HIT f<frame> <who> @<x>,<y>,<z> <- <piece tag> [<minx>,<miny>,<minz>]..[<maxx>,<maxy>,<maxz>]
    frame   = the world (story) frame the scene was staged at: round(world_time_s * fps)
    x,y,z   = the character's feet position in metres (the body centre is taken 0.9 m above it)
    [..]..[..] = the piece's world-space bounding box
  e.g.  HIT f412 farmer @1.20,0.00,-3.40 <- fence_07 [0.80,0.00,-3.60]..[1.90,1.10,-3.30]

--cam: the JSON written by cam_dump.cjs, one object per video frame:
  {"f": video frame, "sf": world frame, "pos": [x,y,z], "fw": [..], "rt": [..], "up": [..],
   "tv": tan(vertical fov / 2), "th": tan(horizontal fov / 2)}

Exit code: 0 = PASS (no run of hits as long as --min-run), 1 = FAIL.
"""
import argparse
import json
import re
import sys
from collections import defaultdict

PAT = re.compile(r"HIT f(-?\d+) (\S+) @(-?[\d.]+),(-?[\d.]+),(-?[\d.]+) <- (\S+) "
                 r"\[(-?[\d.]+),(-?[\d.]+),(-?[\d.]+)\]\.\.\[(-?[\d.]+),(-?[\d.]+),(-?[\d.]+)\]")


def main():
    ap = argparse.ArgumentParser(
        description="Group collision (HIT) warnings from a debug render log into runs, optionally only what the camera sees.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=__doc__ + """
examples:
  python hit_scan.py out/check_en.log
  python hit_scan.py out/check_en.log --cam out/cam.json --min-run 3
  python hit_scan.py out/check_en.log --cam out/cam.json --drop-local-space

requires: Python 3 only (no pip packages)""")
    ap.add_argument("log", help="render log containing HIT lines")
    ap.add_argument("--min-run", type=int, default=3, help="report only runs of at least this many frames (default 3)")
    ap.add_argument("--cam", help="camera dump from cam_dump.cjs: keep only hits seen by the lens")
    ap.add_argument("--drop-local-space", action="store_true",
                    help="drop boxes centred on x = 0 near the origin (pieces logged in a parent's local space "
                         "instead of world space: |x0+x1| < 0.1, z0 > -1.5, z1 < 8, |x0| < 9)")
    ap.add_argument("--max-rows", type=int, default=400, help="max runs to print (default 400)")
    a = ap.parse_args()

    bysf = defaultdict(list)
    if a.cam:
        with open(a.cam, encoding="utf-8") as fh:
            for c in json.load(fh):
                bysf[c["sf"]].append(c)

    def seen(sf, x, y, z):
        out = []
        for c in bysf.get(sf, []):
            d = [x - c["pos"][0], y + 0.9 - c["pos"][1], z - c["pos"][2]]
            zf = sum(p * q for p, q in zip(d, c["fw"]))
            if not 0.3 < zf < 16:
                continue
            sx = sum(p * q for p, q in zip(d, c["rt"])) / zf / c["th"]
            sy = sum(p * q for p, q in zip(d, c["up"])) / zf / c["tv"]
            if abs(sx) < 1.0 and abs(sy) < 1.05:
                out.append(c["f"])
        return out

    runs = defaultdict(set)
    kept = dropped = 0
    with open(a.log, encoding="utf8", errors="ignore") as fh:
        for line in fh:
            m = PAT.search(line)
            if not m:
                continue
            f, who = int(m[1]), m[2]
            x0, y0, z0, x1, y1, z1 = map(float, m.groups()[6:12])
            if a.drop_local_space and abs(x0 + x1) < 0.1 and -1.5 < z0 and z1 < 8 and abs(x0) < 9:
                dropped += 1
                continue
            fs = seen(f, float(m[3]), float(m[4]), float(m[5])) if a.cam else [f]
            if not fs:
                dropped += 1
                continue
            kept += 1
            runs[(who, m[6], f"[{x0:.1f},{y0:.1f},{z0:.1f}]..[{x1:.1f},{y1:.1f},{z1:.1f}]")].update(fs)
    print(f"kept {kept}, dropped {dropped} (" + ("local-space or " if a.drop_local_space else "") + "unseen)")

    rows = []
    for key, fs in runs.items():
        fs = sorted(fs)
        start = prev = fs[0]
        for f in fs[1:] + [None]:
            if f is not None and f - prev <= 2:
                prev = f
                continue
            if prev - start + 1 >= a.min_run:
                rows.append((key, start, prev))
            if f is not None:
                start = prev = f
    rows.sort(key=lambda r: r[1])
    by_who = defaultdict(int)
    for (who, _tag, _bb), _s, _e in rows:
        by_who[who] += 1
    print(f"{len(rows)} runs >= {a.min_run} f;", dict(sorted(by_who.items(), key=lambda kv: -kv[1])[:20]))
    for (who, tag, bb), s, e in rows[: a.max_rows]:
        print(f"f{s}-{e} {who} <- {tag} {bb}")
    if rows:
        print(f"FAIL {len(rows)} collision run(s) of {a.min_run}+ frames" + (" seen by the camera" if a.cam else ""))
        sys.exit(1)
    print("PASS no collision run" + (" seen by the camera" if a.cam else ""))


if __name__ == "__main__":
    main()
```
</file>

================================================================================
# SECTION: AUDIO PIPELINE (Loudness, SFX, Sound Mix, Voice Prep)
================================================================================

<file path="audio/loudness.py">
```python
"""Loudness and audio I/O helpers shared by sound.py, sfxlib.py and voice_prep.py (numpy + scipy only).

Loudness follows ITU-R BS.1770-4 / EBU R128:
  - K-weighting: a high-shelf (+4 dB above ~1.7 kHz) then a high-pass (~38 Hz), designed for any sample rate.
  - Integrated loudness: 400 ms blocks with 75 % overlap, absolute gate at -70 LUFS, relative gate 10 LU below the
    mean of the blocks that pass the absolute gate.
  - Momentary loudness: the same 400 ms window on a fine hop; its maximum is used to level short sound effects.
  - True peak: maximum absolute sample after 4x oversampling (polyphase), in dBTP.

Audio reading: WAV through the standard library / scipy; any other format (mp3, ogg, flac, m4a...) through the
`soundfile` package if installed, otherwise through `ffmpeg` on the PATH.

Run `python loudness.py FILE` to print the integrated loudness and true peak of a file.
"""
import os
import shutil
import subprocess
import sys
import wave

import numpy as np
from scipy import signal

SR = 48000


# ------------------------------------------------------------------ small helpers
def db_to_gain(db):
    return 10.0 ** (np.asarray(db, float) / 20.0)


def samples(seconds, sr=SR):
    return int(round(seconds * sr))


def stereo(x):
    """mono (n,) or (1, n) or (2, n) -> float array (2, n)"""
    x = np.asarray(x, float)
    if x.ndim == 1:
        return np.stack([x, x])
    if x.shape[0] == 1:
        return np.concatenate([x, x])
    return x[:2]


# ------------------------------------------------------------------ K-weighting
def k_weighting_coeffs(sr=SR):
    """the two BS.1770 biquads (shelf, high-pass) for sample rate sr -> [(b, a), (b, a)]"""
    # stage 1: high shelf
    f0, gain_db, q = 1681.974450955533, 3.999843853973347, 0.7071752369554196
    k = np.tan(np.pi * f0 / sr)
    vh = 10.0 ** (gain_db / 20.0)
    vb = vh ** 0.4996667741545416
    a0 = 1.0 + k / q + k * k
    b1 = np.array([(vh + vb * k / q + k * k) / a0, 2.0 * (k * k - vh) / a0, (vh - vb * k / q + k * k) / a0])
    a1 = np.array([1.0, 2.0 * (k * k - 1.0) / a0, (1.0 - k / q + k * k) / a0])
    # stage 2: high-pass (RLB)
    f0, q = 38.13547087602444, 0.5003270373238773
    k = np.tan(np.pi * f0 / sr)
    a0 = 1.0 + k / q + k * k
    b2 = np.array([1.0, -2.0, 1.0])
    a2 = np.array([1.0, 2.0 * (k * k - 1.0) / a0, (1.0 - k / q + k * k) / a0])
    return [(b1, a1), (b2, a2)]


def k_weight(x, sr=SR):
    y = np.asarray(x, float)
    for b, a in k_weighting_coeffs(sr):
        y = signal.lfilter(b, a, y, axis=-1)
    return y


def _block_powers(x, sr, window, hop):
    """mean-square power of each K-weighted block, summed over channels (L and R weight 1.0)"""
    z2 = k_weight(stereo(x), sr) ** 2
    w, h = samples(window, sr), max(1, samples(hop, sr))
    if z2.shape[1] < w:  # shorter than one block: treat it as one block padded with silence
        z2 = np.pad(z2, ((0, 0), (0, w - z2.shape[1])))
    c = np.concatenate([np.zeros((z2.shape[0], 1)), np.cumsum(z2, axis=-1)], axis=-1)
    starts = np.arange(0, z2.shape[1] - w + 1, h)
    return ((c[:, starts + w] - c[:, starts]) / w).sum(axis=0)


def _lufs(power):
    return -0.691 + 10.0 * np.log10(np.asarray(power, float) + 1e-30)


def integrated(x, sr=SR):
    """integrated loudness in LUFS (-inf for silence)"""
    p = _block_powers(x, sr, 0.4, 0.1)  # 400 ms blocks, 75 % overlap
    lev = _lufs(p)
    keep = lev > -70.0
    if not keep.any():
        return -np.inf
    rel_gate = _lufs(p[keep].mean()) - 10.0
    keep &= lev > rel_gate
    return float(_lufs(p[keep].mean()))


def momentary(x, sr=SR, hop=0.01):
    """momentary loudness curve (400 ms window) in LUFS"""
    return _lufs(_block_powers(x, sr, 0.4, hop))


def momentary_max(x, sr=SR):
    return float(momentary(x, sr).max())


def true_peak(x, sr=SR):
    """true peak in dBTP (4x oversampled)"""
    up = signal.resample_poly(stereo(x), 4, 1, axis=-1)
    return float(20.0 * np.log10(np.abs(up).max() + 1e-30))


def normalize(x, target_lufs, mode="integrated", sr=SR):
    """scale x so its integrated loudness (beds, voice) or max momentary loudness (short effects) hits target"""
    cur = integrated(x, sr) if mode == "integrated" else momentary_max(x, sr)
    if not np.isfinite(cur):
        return np.asarray(x, float)
    return np.asarray(x, float) * db_to_gain(target_lufs - cur)


# ------------------------------------------------------------------ audio I/O
def _read_wav(path):
    try:
        w = wave.open(path, "rb")
    except wave.Error:  # float or extensible WAV: scipy reads it
        from scipy.io import wavfile
        sr, x = wavfile.read(path)
        if x.dtype.kind == "i":
            x = x.astype(np.float64) / float(np.iinfo(x.dtype).max + 1)
        elif x.dtype.kind == "u":
            x = (x.astype(np.float64) - 128.0) / 128.0
        x = np.asarray(x, np.float64)
        return (x.T if x.ndim == 2 else x[None, :]), sr
    with w:
        n, ch, sw, sr = w.getnframes(), w.getnchannels(), w.getsampwidth(), w.getframerate()
        raw = w.readframes(n)
    if sw == 1:
        x = (np.frombuffer(raw, np.uint8).astype(np.float64) - 128.0) / 128.0
    elif sw == 2:
        x = np.frombuffer(raw, "<i2").astype(np.float64) / 32768.0
    elif sw == 3:
        b = np.frombuffer(raw, np.uint8).reshape(-1, 3).astype(np.int32)
        v = b[:, 0] | (b[:, 1] << 8) | (b[:, 2] << 16)
        x = np.where(v >= 1 << 23, v - (1 << 24), v).astype(np.float64) / float(1 << 23)
    elif sw == 4:
        x = np.frombuffer(raw, "<i4").astype(np.float64) / float(1 << 31)
    else:
        raise ValueError(f"unsupported WAV sample width {sw} in {path}")
    return x.reshape(-1, ch).T, sr


def _read_ffmpeg(path, sr):
    if not shutil.which("ffmpeg"):
        raise SystemExit(f"cannot read {path}: install the 'soundfile' pip package or put ffmpeg on the PATH "
                         "(or convert the file to WAV)")
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "2", "-ar", str(sr), "-f", "f32le", "-"],
                       capture_output=True)
    if r.returncode != 0:
        raise SystemExit(f"ffmpeg could not read {path}: {r.stderr.decode(errors='ignore').strip()[:300]}")
    return np.frombuffer(r.stdout, np.float32).astype(np.float64).reshape(-1, 2).T, sr


def read_audio(path, sr=SR):
    """read any audio file -> (channels, n) float64 resampled to sr"""
    if not os.path.isfile(path):
        raise SystemExit(f"file not found: {path}")
    ext = os.path.splitext(path)[1].lower()
    if ext in (".wav", ".wave"):
        x, r = _read_wav(path)
    else:
        try:
            import soundfile
            data, r = soundfile.read(path, dtype="float64", always_2d=True)
            x = data.T
        except ImportError:
            return _read_ffmpeg(path, sr)
    if r != sr:
        g = np.gcd(int(r), int(sr))
        x = signal.resample_poly(x, sr // g, int(r) // g, axis=-1)
    return x, sr


def audio_duration(path):
    """duration in seconds without decoding the whole file when possible"""
    ext = os.path.splitext(path)[1].lower()
    if ext in (".wav", ".wave"):
        try:
            with wave.open(path, "rb") as w:
                return w.getnframes() / float(w.getframerate())
        except wave.Error:
            pass
    try:
        import soundfile
        return float(soundfile.info(path).duration)
    except Exception:
        pass
    if shutil.which("ffprobe"):
        r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                           capture_output=True, text=True)
        try:
            return float(r.stdout.strip())
        except ValueError:
            pass
    x, r = read_audio(path)
    return x.shape[1] / float(r)


def write_wav(path, x, sr=SR, bits=24):
    """write (channels, n) or (n,) float audio as 16- or 24-bit PCM WAV"""
    x = np.asarray(x, float)
    if x.ndim == 1:
        x = x[None, :]
    ch, n = x.shape
    if bits == 24:
        q = np.clip(np.round(x.T * 8388607.0), -8388608, 8388607).astype("<i4")
        data = np.ascontiguousarray(q).view(np.uint8).reshape(n, ch, 4)[:, :, :3].tobytes()
        width = 3
    else:
        q = np.clip(np.round(x.T * 32767.0), -32768, 32767).astype("<i2")
        data = q.tobytes()
        width = 2
    d = os.path.dirname(os.path.abspath(path))
    os.makedirs(d, exist_ok=True)
    with wave.open(path, "wb") as w:
        w.setnchannels(ch)
        w.setsampwidth(width)
        w.setframerate(sr)
        w.writeframes(data)


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
        print(__doc__)
        print("usage: python loudness.py FILE [FILE ...]\nrequires: pip install numpy scipy  (optional: soundfile)")
        sys.exit(0)
    for p in sys.argv[1:]:
        a, r = read_audio(p)
        print(f"{p}: {a.shape[1] / r:.2f} s | integrated {integrated(a, r):.1f} LUFS | true peak {true_peak(a, r):.1f} dBTP")
```
</file>

<file path="audio/sfxlib.py">
```python
"""Find and load sound effects from YOUR OWN CC0 sound library.

The kit ships no sounds. Use your own CC0 sounds, e.g. from freesound.org filtered by CC0, or Kenney/OpenGameArt CC0
packs. Put them in one folder with one subfolder per category, then build the index once:

    my_sfx/
      impact/      wood_hit_heavy_01.wav  metal_clang.ogg ...
      whoosh/      swish_fast.wav ...
      footsteps/   step_dirt_01.wav ...

    python sfxlib.py build-index my_sfx          -> writes my_sfx/index.json

index.json is a list of entries {"id", "cat", "file", "dur", "tags"}:
    id   = "<category>__<file name>" (unique), cat = first subfolder, file = path relative to the library root,
    dur  = seconds, tags = words from the subfolders and the file name.

The library root is given with --lib or the SFX_LIB environment variable.

Use from Python (e.g. in your own mixing script):
    import sfxlib
    lib = sfxlib.Library("my_sfx")               # or sfxlib.default() to use $SFX_LIB
    lib.find("wood hit heavy")                   # entries whose category + id + tags contain every word
    x = lib.load("impact__wood_hit_heavy_01")    # float64 mono at 48 kHz, peak -1 dBFS
    x = lib.pick("whoosh", seed=3)               # one matching sound, seeded (a re-run gives the same one)
    x = sfxlib.vary(x, rate=0.94, gain_db=-3)    # pitch/speed variant so repeats never sound identical
"""
import argparse
import json
import os
import re
import sys

import numpy as np
from scipy.signal import resample_poly

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from loudness import SR, audio_duration, read_audio  # noqa: E402

AUDIO_EXT = (".wav", ".wave", ".ogg", ".flac", ".mp3", ".m4a", ".aif", ".aiff", ".opus")


class Library:
    def __init__(self, root):
        self.root = os.path.abspath(root)
        idx = os.path.join(self.root, "index.json")
        if not os.path.isfile(idx):
            raise SystemExit(f"no index.json in {self.root}: run  python sfxlib.py build-index {root}")
        with open(idx, encoding="utf-8") as fh:
            self.index = json.load(fh)
        self.by_id = {e["id"]: e for e in self.index}

    def find(self, query="", cat=None, max_dur=None):
        words = query.lower().split()
        out = []
        for e in self.index:
            if cat and e["cat"] != cat:
                continue
            if max_dur and e["dur"] > max_dur:
                continue
            hay = " ".join([e["cat"], e["id"], *e.get("tags", [])]).lower()
            if all(w in hay for w in words):
                out.append(e)
        return out

    def load(self, entry_or_id, sr=SR):
        """mono float64 at sr, peak normalised to -1 dBFS"""
        e = self.by_id[entry_or_id] if isinstance(entry_or_id, str) else entry_or_id
        x, _ = read_audio(os.path.join(self.root, e["file"]), sr)
        x = x.mean(axis=0)
        pk = np.abs(x).max()
        return x * (10 ** (-1 / 20) / pk) if pk > 0 else x

    def pick(self, query="", seed=0, cat=None, max_dur=None, sr=SR):
        found = self.find(query, cat, max_dur)
        if not found:
            raise KeyError(f"no sound matches '{query}' (cat={cat}) in {self.root}")
        return self.load(found[np.random.default_rng(seed).integers(len(found))], sr)

    def get(self, id_or_query, seed=0, sr=SR):
        """an exact id if it exists, otherwise a seeded pick among the matches of the words"""
        if id_or_query in self.by_id:
            return self.load(id_or_query, sr)
        return self.pick(id_or_query, seed=seed, sr=sr)


def vary(x, rate=1.0, gain_db=0.0):
    """rate < 1 = lower and longer (a bigger object), > 1 = higher and shorter; done by resampling"""
    if rate != 1.0:
        n = 1000
        x = resample_poly(x, n, int(round(n * rate)), axis=-1)
    return x * 10 ** (gain_db / 20)


_DEFAULT = None


def default():
    """the library at $SFX_LIB"""
    global _DEFAULT
    if _DEFAULT is None:
        root = os.environ.get("SFX_LIB")
        if not root:
            raise SystemExit("set the SFX_LIB environment variable to your sound library folder (or pass --lib)")
        _DEFAULT = Library(root)
    return _DEFAULT


def _words(s):
    return [w for w in re.split(r"[^a-z]+", s.lower()) if len(w) > 1]


def _slug(s):
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_") or "x"


def build_index(root, out=None):
    root = os.path.abspath(root)
    entries, seen, skipped = [], set(), 0
    for dirpath, dirnames, files in os.walk(root):
        dirnames.sort()
        rel_dir = os.path.relpath(dirpath, root)
        parts = [] if rel_dir == "." else rel_dir.replace("\\", "/").split("/")
        cat = parts[0] if parts else "misc"
        for name in sorted(files):
            stem, ext = os.path.splitext(name)
            if ext.lower() not in AUDIO_EXT:
                continue
            path = os.path.join(dirpath, name)
            try:
                dur = audio_duration(path)
            except (SystemExit, Exception) as err:  # unreadable file: report and go on
                print(f"skip {os.path.relpath(path, root)}: {err}")
                skipped += 1
                continue
            base = f"{_slug(cat)}__{_slug(stem)}"
            uid, k = base, 2
            while uid in seen:
                uid, k = f"{base}_{k}", k + 1
            seen.add(uid)
            tags = sorted(set(sum((_words(p) for p in parts[1:]), []) + _words(stem)))
            entries.append({"id": uid, "cat": cat, "file": os.path.relpath(path, root).replace("\\", "/"),
                            "dur": round(dur, 3), "tags": tags})
    out = out or os.path.join(root, "index.json")
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(entries, fh, indent=1, ensure_ascii=False)
    cats = {}
    for e in entries:
        cats[e["cat"]] = cats.get(e["cat"], 0) + 1
    print(f"indexed {len(entries)} sounds in {len(cats)} categories ({skipped} skipped) -> {out}")
    for c, n in sorted(cats.items()):
        print(f"  {c:20s} {n}")


def main():
    ap = argparse.ArgumentParser(
        description="Sound-effect library helper: build an index of your own CC0 sounds and search it.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""No sounds are included in the kit: use your own CC0 sounds, e.g. from freesound.org filtered by CC0,
or Kenney/OpenGameArt CC0 packs. One subfolder per category (impact/, whoosh/, footsteps/, ...).

examples:
  python sfxlib.py build-index my_sfx
  python sfxlib.py find wood hit --lib my_sfx
  SFX_LIB=my_sfx python sfxlib.py find whoosh --max-dur 0.6

required pip packages: numpy scipy   (optional: soundfile, to read ogg/flac/mp3 without ffmpeg)""")
    sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build-index", help="scan a folder (subfolders = categories) and write index.json")
    b.add_argument("folder", help="root folder of your sound library")
    b.add_argument("--out", help="where to write the index (default: <folder>/index.json)")
    f = sub.add_parser("find", help="list sounds whose category + id + tags contain every word")
    f.add_argument("words", nargs="*", help="search words (all must match)")
    f.add_argument("--lib", help="library root (default: $SFX_LIB)")
    f.add_argument("--cat", help="only this category")
    f.add_argument("--max-dur", type=float, help="only sounds shorter than this (seconds)")
    f.add_argument("--limit", type=int, default=60, help="max rows to print (default 60)")
    a = ap.parse_args()
    if a.cmd == "build-index":
        build_index(a.folder, a.out)
    else:
        lib = Library(a.lib) if a.lib else default()
        rows = lib.find(" ".join(a.words), a.cat, a.max_dur)
        for e in rows[: a.limit]:
            print(f"{e['cat']:18s} {e['dur']:6.2f}s  {e['id']}")
        print(f"{len(rows)} match(es)")


if __name__ == "__main__":
    main()
```
</file>

<file path="audio/sound.py">
```python
"""Final mix of a short: voice + timed sound effects + an optional music bed (and optional ambience).

  - The voice is not processed: one master gain for the whole mix, peaks limited at the end.
  - Every effect is placed on the exact frame of its movement and levelled against the voice
    (its loudest 400 ms sits `db` LU relative to the voice's integrated loudness; default -9).
  - Music is looped to the length of the voice, sits ~15 LU under the voice and ducks 8 dB while someone speaks,
    with 0.4 s fades at both ends. Ambience (optional) sits 26 LU under the voice.
  - Output: 48 kHz stereo 24-bit WAV at -14 LUFS integrated with a true-peak ceiling of -1 dBTP.
  - Report: loudness, true peak, how far under the voice the music sits, gaps longer than 4 s with no effect,
    and a warning when there is no hit on frame 0.

cues.json is a list of effects (one object each):
  {"f": 43, "sfx": "whoosh fast"}                 frame number at --fps   (or "t": seconds)
  {"t": 1.43, "sfx": "impact__wood_hit_01", "db": -10, "pan": -0.3, "seed": 2, "rate": 0.9, "max": 0.8}
  {"f": 120, "file": "sounds/my_special_hit.wav", "db": -6}
Keys:
  f | t   when (frame at --fps, or seconds)                   sfx   a library id, or search words (all must match)
  file    a sound file instead of the library (relative to cues.json)
  db      level relative to the voice in LU (default -9; use about -16 for footsteps and background details)
  pan     -1 left .. 1 right (default 0)       seed  which of the matches to use (default 0)
  rate    <1 lower/longer, >1 higher/shorter   max   cut the sound after this many seconds (10 ms fade)
"""
import argparse
import json
import os
import sys

import numpy as np
from scipy import signal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from loudness import SR, db_to_gain, integrated, normalize, read_audio, samples, stereo, true_peak, write_wav  # noqa: E402
import sfxlib  # noqa: E402

TARGET_LUFS = -14.0
CEILING_DBTP = -1.0
GAP_WARN_S = 4.0


def pan_mono(x, p=0.0):
    """constant-power pan of a mono signal; centre gives L = R = x"""
    th = (float(np.clip(p, -1, 1)) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)


def place(buf, x, t):
    """add x (mono or stereo) into buf (2, N) starting at time t (s); anything outside the buffer is dropped"""
    x = stereo(x)
    i = samples(t)
    a, b = max(0, i), min(buf.shape[1], i + x.shape[1])
    if b > a:
        buf[:, a:b] += x[:, a - i: b - i]


def lowpass(x, hz, order=2):
    sos = signal.butter(order, hz, btype="lowpass", fs=SR, output="sos")
    return signal.sosfiltfilt(sos, x, axis=-1)


def soft_limit(mix, thr_db=-2.0):
    """soft knee above 70 % of the threshold: gentle on transients, never a hard clip"""
    thr = db_to_gain(thr_db)
    k = thr * 0.7
    a = np.abs(mix)
    return np.where(a > k, np.sign(mix) * (k + thr * 0.3 * np.tanh((a - k) / (thr * 0.3))), mix)


def cue_time(c, fps):
    if "t" in c:
        return float(c["t"])
    if "f" in c:
        return float(c["f"]) / fps
    raise SystemExit(f"cue without 'f' or 't': {c}")


def load_cue(c, lib, base_dir):
    if "file" in c:
        p = c["file"] if os.path.isabs(c["file"]) else os.path.join(base_dir, c["file"])
        x, _ = read_audio(p, SR)
    elif "sfx" in c:
        if lib is None:
            raise SystemExit("cues use the sound library ('sfx'): pass --sfx-lib FOLDER or set SFX_LIB")
        try:
            x = lib.get(c["sfx"], seed=int(c.get("seed", 0)))
        except KeyError as err:
            raise SystemExit(f"cue at {c.get('f', c.get('t'))}: {err}")
    else:
        raise SystemExit(f"cue needs 'sfx' or 'file': {c}")
    x = np.nan_to_num(np.asarray(x, float))
    if c.get("rate", 1.0) != 1.0:
        x = sfxlib.vary(x, float(c["rate"]))
    if "max" in c:
        n = samples(float(c["max"]))
        x = x[..., :n].copy()
        f = min(samples(0.01), x.shape[-1])
        if f > 0:
            x[..., -f:] *= np.linspace(1, 0, f)
    return x


def main():
    ap = argparse.ArgumentParser(
        description="Mix voice + timed sound effects + music bed to -14 LUFS / -1 dBTP and report gaps.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=__doc__ + """
examples:
  python sound.py --voice voice_en.wav --cues cues.json --sfx-lib my_sfx --out mix_en.wav
  python sound.py --voice voice_en.wav --cues cues.json --music bed.mp3 --fps 30 --out mix_en.wav
  python sound.py --voice voice_en.wav --cues cues.json --music bed.wav --music-lu 20 --ambience birds.wav --out mix.wav

Sounds: the kit ships none. Use your own CC0 sounds (freesound.org filtered by CC0, Kenney/OpenGameArt CC0 packs)
indexed with  python sfxlib.py build-index FOLDER.
required pip packages: numpy scipy   (optional: soundfile; non-WAV inputs otherwise need ffmpeg on the PATH)""")
    ap.add_argument("--voice", required=True, help="the narration (wav, or mp3/ogg/flac with soundfile or ffmpeg)")
    ap.add_argument("--cues", required=True, help="cues.json: list of timed effects (format above)")
    ap.add_argument("--out", required=True, help="output WAV (48 kHz stereo 24-bit)")
    ap.add_argument("--sfx-lib", default=os.environ.get("SFX_LIB"), help="sound library root with index.json (default: $SFX_LIB)")
    ap.add_argument("--music", help="music bed file; looped to the voice length (optional)")
    ap.add_argument("--music-lu", type=float, default=15.0, help="music level under the voice in LU before ducking (default 15)")
    ap.add_argument("--duck-db", type=float, default=8.0, help="how much the music drops while someone speaks (default 8 dB)")
    ap.add_argument("--ambience", help="ambience bed file (birds, wind, crowd...); looped, 26 LU under the voice (optional)")
    ap.add_argument("--ambience-lu", type=float, default=26.0, help="ambience level under the voice in LU (default 26)")
    ap.add_argument("--fps", type=float, default=30.0, help="frame rate used for cues given in frames (default 30)")
    ap.add_argument("--target", type=float, default=TARGET_LUFS, help="integrated loudness of the mix (default -14 LUFS)")
    ap.add_argument("--ceiling", type=float, default=CEILING_DBTP, help="true-peak ceiling (default -1 dBTP)")
    a = ap.parse_args()

    voice, _ = read_audio(a.voice, SR)
    voice = stereo(voice.mean(axis=0))
    n = voice.shape[1]
    dur = n / SR
    lv = integrated(voice)
    if not np.isfinite(lv):
        raise SystemExit(f"the voice is silent: {a.voice}")

    # effects
    with open(a.cues, encoding="utf-8") as fh:
        cues = json.load(fh)
    for c in cues:
        c["_t"] = cue_time(c, a.fps)
    cues.sort(key=lambda c: c["_t"])
    lib = sfxlib.Library(a.sfx_lib) if a.sfx_lib and any("sfx" in c for c in cues) else None
    base_dir = os.path.dirname(os.path.abspath(a.cues))
    fx = np.zeros((2, n))
    for c in cues:
        x = load_cue(c, lib, base_dir)
        x = normalize(stereo(x), lv + float(c.get("db", -9.0)), "momentary")
        if np.allclose(x[0], x[1]):
            x = pan_mono(x[0], float(c.get("pan", 0.0)))
        place(fx, x, c["_t"])

    def bed(path, lu):
        m, _ = read_audio(path, SR)
        m = stereo(m)
        m = np.tile(m, (1, int(np.ceil(n / m.shape[1]))))[:, :n]
        return normalize(m, lv - lu, "integrated")

    # ambience (optional), very low
    amb = np.zeros((2, n))
    if a.ambience:
        amb = bed(a.ambience, a.ambience_lu)
        k = min(samples(0.5), n // 2)
        amb[:, :k] *= np.linspace(0, 1, k)
        amb[:, n - k:] *= np.linspace(1, 0, k)

    # music (optional): ducked under the voice
    mus = np.zeros((2, n))
    if a.music:
        mus = bed(a.music, a.music_lu)
        env = lowpass(np.abs(voice[0]), 4.0)
        env = np.abs(env) / (np.percentile(np.abs(env), 95) + 1e-9)
        mus = mus * db_to_gain(-a.duck_db * np.clip(env * 2.0, 0, 1))[None, :]
        k = min(samples(0.4), n // 2)
        mus[:, :k] *= np.linspace(0, 1, k)
        mus[:, n - k:] *= np.linspace(1, 0, k)

    # level and peak: target LUFS and the true-peak ceiling
    mix = voice + fx + amb + mus
    for _ in range(6):
        mix = mix * db_to_gain(a.target - integrated(mix))
        if true_peak(mix) <= a.ceiling:
            break
        mix = soft_limit(mix, a.ceiling - 1.0)
    tp = true_peak(mix)
    if tp > a.ceiling:  # last resort: lower the whole mix (loudness ends a little under target)
        mix = mix * db_to_gain(a.ceiling - tp - 0.05)
    write_wav(a.out, mix)

    # report
    lm, tp = integrated(mix), true_peak(mix)
    lmus = integrated(mus) if a.music else float("nan")
    ts = [c["_t"] for c in cues]
    gaps = [(round(x0, 2), round(x1, 2)) for x0, x1 in zip([0.0] + ts, ts + [dur]) if x1 - x0 > GAP_WARN_S]
    print(f"duration {dur:.2f} s | {len(cues)} effects ({len(cues) / dur:.2f} per s) | voice {lv:.1f} LUFS")
    print(f"mix {lm:.1f} LUFS | true peak {tp:.1f} dBTP"
          + (f" | music {lv - lmus:.1f} LU under the voice (after ducking)" if a.music else " | no music"))
    ok = abs(lm - a.target) <= 0.5 and tp <= a.ceiling + 0.05
    print(("PASS" if ok else "FAIL") + f" loudness/peak (target {a.target:.0f} LUFS, ceiling {a.ceiling:.0f} dBTP)")
    print(("WARN gaps of more than 4 s with no effect: %s" % gaps) if gaps else "PASS no gap of more than 4 s without an effect")
    if not cues or cues[0]["_t"] > 0.1:
        print("WARN no hit on frame 0: the first frame should land with a sound")
    else:
        print("PASS hit on frame 0")
    print(f"wrote {a.out}")


if __name__ == "__main__":
    main()
```
</file>

<file path="audio/voice_prep.py">
```python
"""Prepare a narration take for the edit, one language at a time.

Chain (in this order):
  1. Fixed gain to -18 LUFS integrated: ONE gain for the whole take, never a per-take loudness normaliser
     (loudnorm pumps the level between phrases).
  2. Pause trimming: silences longer than --cut are shortened to --hold (pauses over 0.7 s keep --hold-long),
     with 4 ms fades on every cut. The head silence is cut so the voice starts ~20 ms in (the frame-0 hit lands
     with it); the tail keeps 0.25 s.
  3. Optional speed-up with ffmpeg `atempo` (WSOLA: same pitch, no artefacts). Never rubberband: it makes the
     voice sound strange. --speed sets the factor; with --text (or --words) and no --speed it is computed so the
     take reaches --wps words per second, never slower than the original and at most --tmax.
  4. Optional word timestamps with faster-whisper -> words_<lang>.json: [{"w": word, "a": start_s, "b": end_s}]
     (used for word-by-word subtitles and for anchoring hits to words).
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from scipy import signal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from loudness import integrated, read_audio, stereo, true_peak, write_wav  # noqa: E402

SR = 48000


def lufs_mono(z):
    return integrated(stereo(z), SR)


def trim_pauses(x, sil_db, cut, hold, hold_long):
    hop = int(0.01 * SR)
    rms = np.sqrt(np.convolve(x ** 2, np.ones(hop * 3) / (hop * 3), mode="same"))[::hop]
    silent = rms < 10 ** (sil_db / 20)
    keep = np.ones(len(x), bool)
    gaps = []
    i = 0
    while i < len(silent):
        if silent[i]:
            j = i
            while j < len(silent) and silent[j]:
                j += 1
            dur = (j - i) * 0.01
            if i == 0:  # head: the voice starts ~20 ms in
                keep[: int(max(0, j * 0.01 - 0.02) * SR)] = False
            elif j >= len(silent):  # tail: keep 0.25 s
                keep[int((i * 0.01 + 0.25) * SR):] = False
            elif dur > cut:
                h = hold_long if dur > 0.7 else hold
                a0 = int((i * 0.01 + h / 2) * SR)
                keep[a0:a0 + int((dur - h) * SR)] = False
                gaps.append(round(dur, 2))
            i = j
        else:
            i += 1
    fade = np.ones(len(x))
    f = int(0.004 * SR)
    for e in np.nonzero(np.diff(keep.astype(int)))[0]:
        if keep[e]:
            fade[max(0, e - f + 1):e + 1] *= np.linspace(1, 0, min(f, e + 1))
        else:
            seg = fade[e + 1:e + 1 + f]
            seg *= np.linspace(0, 1, len(seg))
    return (x * fade)[keep], gaps


def transcribe(y, lang, model_name, prompt):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        raise SystemExit("word timestamps need faster-whisper:  pip install faster-whisper   "
                         "(or run with --no-words to skip this step)")
    a16 = signal.resample_poly(y.astype(np.float32), 1, 3)  # 48 kHz -> 16 kHz
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    segs, _ = model.transcribe(a16, word_timestamps=True, initial_prompt=prompt or None, language=lang)
    return [{"w": w.word.strip(), "a": round(w.start, 3), "b": round(w.end, 3)} for s in segs for w in s.words]


def main():
    ap = argparse.ArgumentParser(
        description="Voice prep: fixed gain to -18 LUFS, pause trimming, optional atempo speed-up, optional "
                    "faster-whisper word timestamps.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=__doc__ + """
examples:
  python voice_prep.py take_en.mp3 --out voice_en.wav --lang en --text script_en.txt
  python voice_prep.py take_en.wav --out voice_en.wav --lang en --speed 1.12 --words-out words_en.json
  python voice_prep.py take_de.wav --out voice_de.wav --lang de --speed 1.0 --no-words

Pace: about 3.75 words per second for English; languages with longer words (e.g. Spanish) feel the same at ~3.95.
requires: ffmpeg on the PATH; pip install numpy scipy   (optional: faster-whisper for word timestamps)""")
    ap.add_argument("input", help="raw voice take (any format ffmpeg reads)")
    ap.add_argument("--out", required=True, help="output WAV (48 kHz mono float)")
    ap.add_argument("--lang", default="en", help="language code for whisper (default en)")
    ap.add_argument("--speed", type=float, help="fixed atempo factor (e.g. 1.1); default: automatic from --text/--words, else 1.0")
    ap.add_argument("--text", help="script text file: word count for the automatic speed and the whisper prompt")
    ap.add_argument("--words", type=int, help="word count of the script (instead of --text)")
    ap.add_argument("--wps", type=float, default=3.75, help="target words per second for the automatic speed (default 3.75)")
    ap.add_argument("--tmax", type=float, default=1.38, help="maximum automatic speed-up (default 1.38)")
    ap.add_argument("--sil-db", type=float, default=-38.0, help="silence threshold in dBFS after the gain (default -38)")
    ap.add_argument("--cut", type=float, default=0.22, help="pauses longer than this are shortened (default 0.22 s)")
    ap.add_argument("--hold", type=float, default=0.16, help="what a shortened pause keeps (default 0.16 s)")
    ap.add_argument("--hold-long", type=float, default=0.30, help="what a pause over 0.7 s keeps (default 0.30 s)")
    ap.add_argument("--fps", type=float, default=30.0, help="frame rate for the printed frame numbers (default 30)")
    ap.add_argument("--no-words", action="store_true", help="skip the faster-whisper word timestamps")
    ap.add_argument("--words-out", help="word timestamps JSON (default: words_<lang>.json next to --out)")
    ap.add_argument("--model", help="faster-whisper model (default small.en for English, small otherwise)")
    ap.add_argument("--prompt", help="whisper initial prompt (default: the start of --text, helps spelling)")
    a = ap.parse_args()

    if not shutil.which("ffmpeg"):
        raise SystemExit("ffmpeg is required on the PATH")
    x, _ = read_audio(a.input, SR)
    x = x.mean(axis=0)
    l0 = lufs_mono(x)
    if not np.isfinite(l0):
        raise SystemExit(f"the take is silent: {a.input}")
    g = 10 ** ((-18 - l0) / 20)
    x = x * g

    fit, gaps = trim_pauses(x, a.sil_db, a.cut, a.hold, a.hold_long)

    text = ""
    if a.text:
        with open(a.text, encoding="utf-8") as fh:
            text = fh.read()
    nw = a.words or len(text.replace("…", " ").split())
    if a.speed:
        tempo = a.speed
    elif nw:
        tempo = max(1.0, min(a.tmax, (len(fit) / SR) / (nw / a.wps)))
    else:
        tempo = 1.0

    out_dir = os.path.dirname(os.path.abspath(a.out))
    os.makedirs(out_dir, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        fit_p = os.path.join(td, "fit.wav")
        write_wav(fit_p, np.clip(fit, -1, 1)[None, :], SR, bits=24)
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", fit_p, "-af", f"atempo={tempo:.4f}", "-ar", str(SR),
                            "-ac", "1", "-c:a", "pcm_f32le", a.out], capture_output=True, text=True)
        if r.returncode != 0:
            raise SystemExit(f"ffmpeg atempo failed: {r.stderr.strip()[:300]}")
    y, _ = read_audio(a.out, SR)
    y = y.mean(axis=0)
    dur = len(y) / SR
    print(f"{a.lang}: raw {len(x) / SR:.2f} s, gain {20 * np.log10(g):+.1f} dB, {len(gaps)} pauses cut "
          f"(median {np.median(gaps) if gaps else 0:.2f} s), fit {len(fit) / SR:.2f} s, tempo {tempo:.3f}, "
          f"final {dur:.2f} s = {round(dur * a.fps)} f"
          + (f", {nw / dur:.2f} words/s" if nw else "")
          + f", {lufs_mono(y):.1f} LUFS, true peak {true_peak(stereo(y), SR):.1f} dBTP")
    print(f"wrote {a.out}")

    if a.no_words:
        return
    model = a.model or ("small.en" if a.lang == "en" else "small")
    prompt = a.prompt or " ".join(text.split()[:60])
    words = transcribe(y, a.lang, model, prompt)
    wp = a.words_out or os.path.join(out_dir, f"words_{a.lang}.json")
    with open(wp, "w", encoding="utf-8") as fh:
        json.dump(words, fh, indent=0, ensure_ascii=False)
    print(f"{len(words)} words -> {wp}")
    print(" ".join(f"{w['w']}@{w['a'] * a.fps:.0f}" for w in words[:40]) + (" ..." if len(words) > 40 else ""))


if __name__ == "__main__":
    main()
```
</file>

================================================================================
# SECTION: UTILITY SCRIPTS
================================================================================

<file path="scripts/fetch_assets.mjs">
```javascript
// Downloads the free CC0 assets the pirate ship example uses (Poly Haven, https://polyhaven.com, licence CC0) into public/.
// They are not shipped inside the kit: run this once after `npm install`.
//   node scripts/fetch_assets.mjs            (skips files that are already there)
//   node scripts/fetch_assets.mjs --help
// Total download: about 20 MB (three 2k HDRI skies + one 1k cloth texture set).
import { mkdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const PH = "https://dl.polyhaven.org/file/ph-assets";
const tex = (name, kind, as) => ({ url: `${PH}/Textures/jpg/1k/${name}/${name}_${kind}_1k.jpg`, to: `tex/${name}_${as}_1k.jpg` });
const sky = (name) => ({ url: `${PH}/HDRIs/hdr/2k/${name}_2k.hdr`, to: `sky/${name}_2k.hdr` });

/** what the example needs: the sail weave (normal map) and the three skies (afternoon, night, dawn) */
const ASSETS = [
  tex("rough_linen", "diff", "col"), tex("rough_linen", "nor_gl", "nor"), tex("rough_linen", "rough", "rough"),
  sky("kloppenheim_06_puresky"), sky("rogland_moonlit_night"), sky("spruit_sunrise"),
];

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(`fetch_assets.mjs: downloads ${ASSETS.length} CC0 files from Poly Haven into public/\n` + ASSETS.map((a) => `  ${a.to}  <-  ${a.url}`).join("\n"));
  process.exit(0);
}

const exists = async (p) => { try { return (await stat(p)).size > 0; } catch { return false; } };
let failed = 0;
for (const a of ASSETS) {
  const dest = join(ROOT, a.to);
  if (await exists(dest)) { console.log(`ok (already there)  ${a.to}`); continue; }
  try {
    const r = await fetch(a.url); if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer()); await mkdir(dirname(dest), { recursive: true }); await writeFile(dest, buf);
    console.log(`downloaded  ${a.to}  (${(buf.length / 1e6).toFixed(1)} MB)`);
  } catch (e) { failed++; console.log(`FAILED  ${a.to}  ${e.message}  (download it by hand from ${a.url})`); }
}
process.exit(failed ? 1 : 0);
```
</file>

================================================================================
# SECTION: COMPLETE REFERENCE EXAMPLE (Pirate Ship)
================================================================================

<file path="examples/pirate_ship/PirateShip.tsx">
```tsx
// Pirate ship example · THE SHOT: 10 s on the deck of a sloop at sea. Two characters, one continuous camera, word-by-word captions.
//   npx remotion studio examples/pirate_ship/index.ts                       (preview)
//   npx remotion still examples/pirate_ship/index.ts PirateShip out/test.png --frame=120 --scale=0.5 --gl=angle
// Order inside every frame: the ship floats → the camera rides on it → light, sea and sails with that camera → the characters.
// World in metres; the characters (in D) hang from the deck in a group scaled to D_SCALE (world.ts `chars`).
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacter, disposeCharacter, type Env } from "../../kit/character/build";
import { addSkeletonOverlay, skeletonDebugDefault } from "../../kit/character/debug";
import { mountWorld } from "./world";
import { POSES } from "./acting";
import { shipCam, WIDTH, HEIGHT, CAPTAIN_WORDS, DECKHAND_WORDS } from "./layout";
import type { Hour } from "./lights";

export type PirateShipProps = { hour?: Hour; skeleton?: boolean; /** false = no captions (for checkers/flaw_scan.py: every word change would count as a pop) */ captions?: boolean };

const Inner: React.FC<{ hour: Hour; skeleton: boolean }> = ({ hour, skeleton }) => {
  const F = useCurrentFrame();
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const W = useMemo(() => mountWorld(scene, gl), [scene, gl]);
  // hold the render until the skies (HDRI) and the textures are loaded
  const [handle] = useState(() => delayRender("skies and textures"));
  useEffect(() => { (async () => { try { await W.load(); } catch (e) { console.error(e); }
    advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); })(); }, [W, handle, advance]);

  // 1) the ship rides the waves; 2) the camera is placed in deck space, so it bobs with the ship (the horizon stays level: world up + a small roll)
  W.float(F);
  const s = shipCam(F), M = W.ship.deck.matrixWorld;
  const cp = new THREE.Vector3(...s.pos).applyMatrix4(M), tp = new THREE.Vector3(...s.target).applyMatrix4(M);
  const fwd = tp.clone().sub(cp).normalize(), up = new THREE.Vector3(0, 1, 0).applyAxisAngle(fwd, THREE.MathUtils.degToRad(s.roll));
  cam.position.copy(cp); cam.up.copy(up); cam.lookAt(tp); cam.fov = s.fov; cam.near = 0.05; cam.far = 2500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  // 3) light, sea, sails and lanterns with this camera
  const e = W.update(F, cam, { a: hour });

  // 4) the characters: camera and key light expressed in the group's space (D), then one build per frame (pure function of the frame)
  const camD = W.chars.worldToLocal(cam.position.clone()), qInv = W.chars.getWorldQuaternion(new THREE.Quaternion()).invert();
  const keyD = new THREE.Vector3(...e.character.key.dir).applyQuaternion(qInv);
  const env: Env = { cam: [camD.x, camD.y, camD.z], light: [keyD.x, keyD.y, keyD.z], shadow: e.character.shadow, shadowStrength: e.character.shadowStrength, shadowLength: e.character.shadowLength };
  useLayoutEffect(() => {
    const gs = POSES.map((c) => { const g = buildCharacter(c.pose(F), c.style, env); if (skeleton) addSkeletonOverlay(g); return g; });
    gs.forEach((g) => W.chars.add(g));
    W.siteLight(W.chars, e);   // the site light tints the characters: lit side the colour of the sun, shaded side blue, lanterns at night
    invalidate();
    return () => gs.forEach((g) => { W.chars.remove(g); disposeCharacter(g); });
  });
  return null;
};

/** word-by-word captions: the line being said, with the current word highlighted (always on, like every short) */
const LINES = [CAPTAIN_WORDS, DECKHAND_WORDS];
const Captions: React.FC = () => {
  const F = useCurrentFrame(), line = LINES.find((l) => F >= l[0].f0 - 2 && F < l[l.length - 1].f1 + 8);
  if (!line) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 520, pointerEvents: "none" }}>
      <div style={{ maxWidth: 900, textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", fontSize: 76, lineHeight: 1.15, fontWeight: 900, textTransform: "uppercase" }}>
        {line.map((w, i) => { const on = F >= w.f0 && F < w.f1 + 2, shown = F >= w.f0;
          return <span key={i} style={{ color: on ? "#ffd23a" : "#ffffff", opacity: shown ? 1 : 0, WebkitTextStroke: "10px #1a1010", paintOrder: "stroke", marginRight: 22,
            display: "inline-block", transform: `scale(${on ? 1.08 : 1})` }}>{w.t}</span>; })}
      </div>
    </AbsoluteFill>
  );
};

export const PirateShip: React.FC<PirateShipProps> = ({ hour = "afternoon", skeleton, captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#cfe3f2" }}>
    <ThreeCanvas width={WIDTH} height={HEIGHT} shadows gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 50, near: 0.05, far: 2500 }}>
      <Inner hour={hour} skeleton={skeleton ?? skeletonDebugDefault()} />
    </ThreeCanvas>
    {/* a soft dark vignette pulls the eye to the centre */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(40,20,10,0.28) 100%)", pointerEvents: "none" }} />
    {captions && <Captions />}
  </AbsoluteFill>
);
```
</file>

<file path="examples/pirate_ship/README.md">
````markdown
# Example: the pirate ship (one 10 s shot)

A sloop rides the waves in the afternoon. The captain leans on a barrel; the deckhand walks in from behind the mast.
The captain turns, points at the sea and gives the order; the deckhand grins, answers and salutes.
One continuous camera, mounted on the ship, pushes in slowly. Word-by-word captions on top.

| File | What it holds | Uses three.js / the browser? |
|---|---|---|
| `layout.ts` | every number: marks on the deck, barrel shape, timing, words, the camera path | no (pure) |
| `cast.ts` | the two characters: style and resting face | no (data) |
| `acting.ts` | the pose of each character as a function of the frame | no (pure) |
| `checks.ts` | camera and contact checks on all 300 frames | no (runs in node) |
| `ship.ts`, `props.ts` | the sloop (hull, deck, mast, sails, rigging, lanterns, flag) and the deck barrel | yes |
| `lights.ts` | afternoon, night and dawn presets and the blend between them | yes |
| `world.ts` | sea + lights + ship + deck props + ink; `float`, `update`, `siteLight` every frame | yes |
| `PirateShip.tsx`, `Root.tsx`, `index.ts` | the Remotion composition | yes |

Compositions: `PirateShip` (afternoon), `PirateShipNight`, `PirateShipNoCaptions` (for `checkers/flaw_scan.py`), `PirateShipSkeleton` (the skeleton drawn over the characters).

```
npm run fetch-assets     # once: CC0 skies and texture into public/
npm run check            # camera + contacts, PASS / FAIL
npm run still            # one frame at 540x960 → out/test.png
npm run render:test      # the whole shot at 540x960 → out/test.mp4
npm run studio           # preview in the browser
```
(On Windows PowerShell type `npm.cmd` instead of `npm`.)

Flicker and pop scan (needs Python with numpy, scipy, pillow and ffmpeg). Captions change on every word and would count
as pops, so scan the version without them. `flaw_meta.json` marks the two intended events (a step at f64-72 and a blink
at f225-229); the scan must end in `PASS`:
```
npm run render:clean     # the shot without captions → out/clean.mp4
python checkers/flaw_scan.py out/clean.mp4 out/flaws --meta examples/pirate_ship/flaw_meta.json
```

To make your own shot: copy this folder to `shorts/<name>/`, change `layout.ts` (where and when), `cast.ts` (who) and
`acting.ts` (what they do), run its checks until they pass, then one still. Replace the ship with your own set built the same way.
````
</file>

<file path="examples/pirate_ship/Root.tsx">
```tsx
// Pirate ship example · the compositions Remotion can see. Same shot in four versions: afternoon, night, afternoon without captions, and afternoon with the skeleton drawn on top.
import React from "react";
import { Composition } from "remotion";
import { PirateShip } from "./PirateShip";
import { FRAMES, FPS, WIDTH, HEIGHT } from "./layout";

export const Root: React.FC = () => (
  <>
    <Composition id="PirateShip" component={PirateShip} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: false }} />
    <Composition id="PirateShipNight" component={PirateShip} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "night" as const, skeleton: false }} />
    {/* the same shot without captions, to scan the render with checkers/flaw_scan.py */}
    <Composition id="PirateShipNoCaptions" component={PirateShip} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: false, captions: false }} />
    {/* debug: the solved skeleton (joints and bones) over the characters, to check feet, knees and hands */}
    <Composition id="PirateShipSkeleton" component={PirateShip} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ hour: "afternoon" as const, skeleton: true }} />
  </>
);
```
</file>

<file path="examples/pirate_ship/acting.ts">
```typescript
// Pirate ship example · THE ACTING: the pose of each character as a PURE function of the frame (no three.js scene, no browser).
// Same frame in → same pose out, so any frame renders on its own and the checkers can measure every frame without rendering.
// Everything here is in D (head widths), in the space of the characters' group, which hangs from the deck (x bow, y up, z starboard).
import { local, DIM, type Pose3, type V3, type Face } from "../../kit/character/skeleton";
import { stepWalk, talk, blinkAt, faceChange, ramp, mix, mix3, type StepPlan } from "../../kit/character/motion";
import { CAPTAIN, DECKHAND, DECKHAND_GRIN } from "./cast";
import { BARREL, barrelLid, CAPTAIN_AT, DECKHAND_FROM, DECKHAND_TO, BEATS, CAPTAIN_WORDS, DECKHAND_WORDS, shipCam, m2D, D_SCALE } from "./layout";

/** radius of the hand ball in metres (DIM.hand 0.08 D × D_SCALE) */
export const HAND_R = 0.08 * D_SCALE;
const D2 = (p: [number, number]): [number, number] => [m2D(p[0]), m2D(p[1])];
/** where the characters face: the camera in the middle of the shot (a fixed point, so bodies don't spin with the moving camera) */
const CAM_MID = shipCam(150).pos.map(m2D) as V3;
const towards = (p: [number, number], q: [number, number]) => Math.atan2(q[0] - p[0], q[1] - p[1]);
/** offset in the character's own frame (right, up, front) → group space, around the origin */
const dl = (turn: number, right: number, up: number, front: number): V3 => local([0, 0, 0], turn, right, up, front);

// ---------- a resting stance: weight on one leg, the free foot open and a little forward ----------
type Stance = { at: [number, number]; turn: number; weight?: 1 | -1; open?: number; lean?: [number, number]; bend?: [number, number]; head?: Pose3["head"];
  /** hands relative to the hips (right, up, front) … */ handR: V3; handL: V3;
  /** … or absolute (group space, D): a hand resting ON something */ handRAt?: V3; handLAt?: V3;
  elbowR?: V3; elbowL?: V3; face: Face };
/** the free foot rests on its toe: pitch FREE_TOE, and the ankle lifted exactly so the toe tip lands on the deck (foot hook = DIM.foot) */
const FREE_TOE = 0.45, FREE_TOE_LIFT = DIM.foot * Math.sin(FREE_TOE);
export function stance(o: Stance): Pose3 {
  const g = o.turn, w = o.weight ?? 1, c = local([o.at[0], 1.21, o.at[1]], g, 0.1 * w, 0, 0), floor: V3 = [o.at[0], 0.034, o.at[1]];
  const support = { p: local(floor, g, 0.3 * w, 0, 0), heading: g - 0.6 * w }, free = { p: local(floor, g, -(0.36 + (o.open ?? 0)) * w, FREE_TOE_LIFT, 0.22), heading: g + 0.55 * w, toe: FREE_TOE };
  const kneeA = dl(g, 0.9 * w, 0, 0.45), kneeB = dl(g, -0.25 * w, 0, 1);
  return { hips: c, turn: g, lean: o.lean, bend: o.bend, head: o.head, footR: w > 0 ? support : free, footL: w > 0 ? free : support, kneePoleR: w > 0 ? kneeA : kneeB, kneePoleL: w > 0 ? kneeB : kneeA,
    handR: o.handRAt ?? local(c, g, ...o.handR), handL: o.handLAt ?? local(c, g, ...o.handL), elbowPoleR: o.elbowR, elbowPoleL: o.elbowL, face: o.face };
}

/** the face with the mouth of the word being said (one mouth shape per syllable) */
const speaking = (base: Face, f: number, words: { t: string; f0: number; f1: number }[]): Face => {
  const s = talk(f, words); return s.talking ? { ...base, mouth: "talk", talk: s.mouth } : base; };

// ---------- the captain: leans his left hand on the barrel, turns to the deckhand, points at the sea and gives the order ----------
const CAP = D2(CAPTAIN_AT), CAP_TURN = towards(CAP, [CAM_MID[0], CAM_MID[2]]) + 0.25;
/** where his left hand rests: on the barrel lid, 12 cm in from the centre towards him, the ball just touching the lid */
export const CAPTAIN_HAND_ON_LID: V3 = (() => { const b = BARREL.at, d = [CAPTAIN_AT[0] - b[0], CAPTAIN_AT[1] - b[1]], l = Math.hypot(d[0], d[1]);
  return [m2D(b[0] + (d[0] / l) * 0.12), m2D(barrelLid() + HAND_R + 0.001), m2D(b[1] + (d[1] / l) * 0.12)]; })();

export function captainPose(f: number): Pose3 {
  const B = BEATS, look = ramp(f, B.captainTurns, B.captainTurns + 8);
  // point: anticipation (the hand dips and pulls back), the strike out, a hold, then back to rest
  const rest: V3 = [0.55, 0.4, 0.15], back: V3 = [0.5, 0.22, -0.08], out: V3 = [0.95, 1.35, 0.55];
  const a = ramp(f, B.point[0] - 8, B.point[0]), s = ramp(f, B.point[0], B.point[1]), r = ramp(f, B.captainTalks[1] - 6, B.captainTalks[1] + 10);
  const handR = mix3(mix3(mix3(rest, back, a), out, s), rest, r);
  const talking = f >= B.captainTalks[0] && f < B.captainTalks[1];
  const face = speaking({ ...CAPTAIN.face, blink: blinkAt(f, [40, 86, 178, 262]) }, f, CAPTAIN_WORDS);
  return stance({ at: CAP, turn: CAP_TURN, weight: 1, open: 0.1, lean: [-0.03, -0.04 + 0.03 * s * (1 - r)], bend: [0.03, -0.02],
    head: { turn: mix(0.2, -0.35, look), tilt: -0.05 + 0.06 * look, dy: talking ? 0.015 * Math.sin(f * 0.9) : 0 },
    handR, handL: [-0.52, 0.36, 0.1], handLAt: CAPTAIN_HAND_ON_LID,
    elbowR: dl(CAP_TURN, 1, -0.2, -0.3), elbowL: dl(CAP_TURN, -1, -0.2, -0.3), face });
}

// ---------- the deckhand: walks in from aft, stops, grins at the order, answers and salutes ----------
const FROM = D2(DECKHAND_FROM), TO = D2(DECKHAND_TO), HEADING = towards(FROM, TO), STEPS = 6;
/** stride so that the last step lands on TO (the walk ends ~5.07 strides after the start: see stepWalk) */
const STRIDE = (Math.hypot(TO[0] - FROM[0], TO[1] - FROM[1]) - 0.07) / (STEPS - 1);
export const DECKHAND_WALK: StepPlan = { f0: BEATS.walkStart, origin: FROM, heading: HEADING, L: STRIDE, width: 0.17, steps: STEPS, height: 1.21, drop: 0.12 };
export const WALK_END = BEATS.walkStart + Math.ceil(STEPS * 10.6);
const DH_FACE_TURN = mix(towards(TO, CAP), towards(TO, [CAM_MID[0], CAM_MID[2]]), 0.6);

export function deckhandPose(f: number): Pose3 {
  const B = BEATS, w = stepWalk(DECKHAND_WALK, f), turn = mix(HEADING, DH_FACE_TURN, ramp(f, WALK_END - 4, WALK_END + 10));
  // arms swing against the legs while walking; at rest they hang loose a little forward
  const sw = 0.28 * w.forwardR;
  let handR: V3 = local(w.hips, turn, 0.5, 0.3, 0.12 - sw), handL = local(w.hips, turn, -0.5, 0.3, 0.12 + sw);
  // salute: right hand up to the brow, hold, and down
  const up = ramp(f, B.salute[0], B.salute[1]), down = ramp(f, B.salute[1] + 22, B.salute[1] + 36), sal = up * (1 - down);
  handR = mix3(handR, local(w.hips, turn, 0.32, 1.78, 0.34), sal);
  // face: smile → grin (face change inside a blink) → talks with the grin; a nod when the order lands
  const q = ramp(f, B.deckhandGrins, B.deckhandGrins + 10);
  let face = faceChange(DECKHAND.face, DECKHAND_GRIN, q);
  face = { ...face, blink: Math.max(face.blink ?? 0, blinkAt(f, [8, 128, 268])) };
  face = speaking(face, f, DECKHAND_WORDS);
  const nod = Math.sin(Math.PI * ramp(f, B.deckhandGrins + 4, B.deckhandGrins + 18));
  return { hips: w.hips, turn, lean: [0, 0.04 * w.env], footR: w.footR, footL: w.footL, handR, handL,
    elbowPoleR: dl(turn, 1, -0.3, -0.4), elbowPoleL: dl(turn, -1, -0.3, -0.4), kneePoleR: dl(turn, 0.2, 0, 1), kneePoleL: dl(turn, -0.2, 0, 1),
    head: { turn: mix(0.1, 0.3, ramp(f, WALK_END, WALK_END + 12)), tilt: 0.05 * nod, dy: -0.06 * nod }, face };
}

export const POSES = [{ id: "captain", pose: captainPose, style: CAPTAIN.style }, { id: "deckhand", pose: deckhandPose, style: DECKHAND.style }];
```
</file>

<file path="examples/pirate_ship/cast.ts">
```typescript
// Pirate ship example · THE CAST: data only (styles and resting faces). The shape of the character is the kit's; here goes YOUR theme.
// Rule (references/character_sheet.md): 2-4 big saturated shapes per character, readable by the hat or the hair and one or two garments; at most ONE mark on the face.
// Invented designs: no names, logos or symbols from any existing series.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";

const SKIN = "#FFF3E3", SHIRT = "#F8EEDF";   // skin warmed by the afternoon light (the site light tints the whole character)
const BASE = { stripeA: "#E54826", stripeB: "#F9F0E7", bandana: "#E13525", dots: "#FBEDE6", skin: SKIN, skinShade: [0.82, 0.78, 0.94] as [number, number, number] };
const RED = "#E3352B", BLUE = "#2F62C9", NAVY = "#27409A", GOLD = "#F2B92E";

export interface CastMember { id: string; style: Style3; face: Face }

/** the CAPTAIN: navy coat open over a light shirt, gold buttons, red sash, tricorn with a gold trim and a big mustache */
export const CAPTAIN: CastMember = {
  id: "captain",
  style: {
    ...BASE, width: 1.14,
    clothes: [{ t: "plain", color: NAVY }, { t: "open", s0: 0.46, s1: 1.28, a0: 0.1, a1: 0.3, inner: SHIRT }, { t: "buttons", ang: 0.5, s0: 0.62, s1: 0.94, n: 3, r: 0.04, color: GOLD },
      { t: "buttons", ang: -0.5, s0: 0.62, s1: 0.94, n: 3, r: 0.04, color: GOLD }, { t: "band", s0: 0.28, s1: 0.46, color: RED }],
    hat: { t: "tricorn", color: "#22306B", trim: GOLD },
    hair: { color: "#3B2A26", theta: 0.75 },   // from the front it stays inside the tricorn; from behind it covers the head down to the nape
    mark: { t: "mustache" },
  },
  face: { eyes: "moon", lid: 0.42, mouth: "teeth", mouthTilt: -0.12, mouthScale: 1.05, brows: { ang: -0.14, height: 0 }, eyesY: 0.035 },
};

/** the DECKHAND: the kit's standard striped shirt in blue, a yellow polka-dot bandana, round eyes and a smile */
export const DECKHAND: CastMember = {
  id: "deckhand",
  style: { ...BASE, stripeA: BLUE, stripeB: "#F7F0E8", bandana: "#F5B72A", dots: "#FFF6E2" },
  face: { eyes: "O", mouth: "smile", eyesY: 0.02 },
};

/** the deckhand's face when he hears the order: a wide grin with raised brows */
export const DECKHAND_GRIN: Face = { eyes: "arc", mouth: "laugh", mouthOpen: 0.8, brows: { ang: 0.16, height: 0.05 }, eyesY: 0.02 };
```
</file>

<file path="examples/pirate_ship/checks.ts">
```typescript
// Pirate ship example · CHECKS WITHOUT RENDERING: the camera path and every contact of the shot, measured on all 300 frames in about a second.
//   npm run check        (= esbuild bundles this file for node, then runs it)
// Exit code 0 = all PASS, 1 = something FAILS. It only reports: fix the numbers in layout.ts / acting.ts and run it again.
import * as THREE from "three";
import { checkCamera } from "../../checkers/camera_check";
import { checkContacts, lathe, capsuleAir, plane, type P3 } from "../../checkers/contacts";
import { solvePose, DIM, type Pose3, type V3 } from "../../kit/character/skeleton";
import { shipCam, FRAMES, HEIGHT, BARREL, barrelRadius, barrelLid, D_SCALE, MAST_AT, MAST_R } from "./layout";
import { captainPose, deckhandPose, HAND_R, WALK_END } from "./acting";
import { CAPTAIN, DECKHAND } from "./cast";

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(`checks.ts: measures the pirate ship shot without rendering it.
  CAMERA  : cuts, still frames, roll, field of view and pace of the camera path (layout.ts shipCam)
  CONTACTS: the captain's hand on the barrel lid, planted feet on the deck, and air between bodies, barrels and the mast
Usage: npm run check   (exit 0 = all PASS, 1 = something FAILS)`);
  process.exit(0);
}

const m = (p: V3 | THREE.Vector3): P3 => (Array.isArray(p) ? [p[0] * D_SCALE, p[1] * D_SCALE, p[2] * D_SCALE] : [p.x * D_SCALE, p.y * D_SCALE, p.z * D_SCALE]);
/** the solved skeleton at frame F (the same solver and the same view direction the renderer uses: the camera rides in deck space, so deck-local = shipCam) */
const joints = (pose: Pose3, F: number) => { const c = shipCam(F).pos.map((v) => v / D_SCALE);
  return solvePose(pose, new THREE.Vector3(c[0] - pose.hips[0], c[1] - pose.hips[1] - 1.5, c[2] - pose.hips[2]).normalize()); };
/** a character seen from above, as two upright capsules (m): the torso, and the head, which is WIDER than the torso
 *  (head radius + its ink ring), so a head that pokes into a seat back, a beam or another head is caught too */
type Cap = { x: number; z: number; y0: number; y1: number; r: number };
const body = (pose: Pose3, width = 1): Cap[] => { const x = pose.hips[0] * D_SCALE, z = pose.hips[2] * D_SCALE, y = pose.hips[1];
  const hr = DIM.headR + DIM.inkHead;
  return [{ x, z, y0: y * D_SCALE, y1: (y + 1.3) * D_SCALE, r: 0.365 * width * D_SCALE },
          { x, z, y0: (y + 1.5) * D_SCALE, y1: (y + 2.2 - hr) * D_SCALE, r: hr * D_SCALE }]; };
/** least air between two characters / objects made of capsules */
const air = (A: Cap | Cap[], B: Cap | Cap[]) => { let w = Infinity; for (const a of [A].flat()) for (const b of [B].flat()) w = Math.min(w, capsuleAir(a, b)); return w; };
const barrelBody = { x: BARREL.at[0], z: BARREL.at[1], y0: 0, y1: BARREL.height, r: barrelRadius(BARREL.height / 2) };
const mast = { x: MAST_AT[0], z: MAST_AT[1], y0: 0, y1: 12, r: MAST_R };
const ANKLE = 0.034 * D_SCALE;

const cam = checkCamera({ frames: FRAMES, height: HEIGHT, shot: shipCam, cuts: [], limits: { maxCuts: 0 } });
const con = checkContacts({ frames: FRAMES,
  touches: [{ name: "captain's left hand on the barrel lid", point: (F) => m(joints(captainPose(F), F).handL), radius: HAND_R,
    surface: lathe([BARREL.at[0], 0, BARREL.at[1]], barrelLid(), (h) => barrelRadius(h)) },
    // the captain's free leg is relaxed: heel up, resting on the TOE, so its toe tip is what must touch the deck
    { name: "captain left toe on the deck", point: (F) => m(joints(captainPose(F), F).toeL), surface: plane(ANKLE), maxGap: 0.01 }],
  feet: [
    { name: "captain right foot (weight)", foot: (F) => m(captainPose(F).footR.p), ground: ANKLE },
    // walking: each foot lifts between steps, so during the walk it only has to be down at least half the time
    { name: "deckhand right foot, walking", to: WALK_END, minOnGround: 0.5, foot: (F) => m(deckhandPose(F).footR.p), ground: ANKLE },
    { name: "deckhand left foot, walking", to: WALK_END, minOnGround: 0.5, foot: (F) => m(deckhandPose(F).footL.p), ground: ANKLE },
    { name: "deckhand right foot, standing", from: WALK_END + 1, foot: (F) => m(deckhandPose(F).footR.p), ground: ANKLE },
    { name: "deckhand left foot, standing", from: WALK_END + 1, foot: (F) => m(deckhandPose(F).footL.p), ground: ANKLE },
  ],
  clear: [
    { name: "captain ↔ barrel", air: (F) => air(body(captainPose(F), CAPTAIN.style.width), barrelBody) },
    { name: "deckhand ↔ captain", air: (F) => air(body(deckhandPose(F), DECKHAND.style.width), body(captainPose(F), CAPTAIN.style.width)), minAir: 0.1 },
    { name: "deckhand ↔ barrel", air: (F) => air(body(deckhandPose(F), DECKHAND.style.width), barrelBody) },
    { name: "deckhand ↔ mast", air: (F) => air(body(deckhandPose(F), DECKHAND.style.width), mast) },
  ] });

console.log(["CAMERA", ...cam.lines, "", "CONTACTS", ...con.lines, "", `RESULT: ${cam.pass && con.pass ? "PASS" : "FAIL"}`].join("\n"));
process.exit(cam.pass && con.pass ? 0 : 1);
```
</file>

<file path="examples/pirate_ship/flaw_meta.json">
```json
{
  "planned": [[64, 72], [225, 229]]
}
```
</file>

<file path="examples/pirate_ship/index.ts">
```typescript
// Entry point of the example: `npx remotion studio examples/pirate_ship/index.ts`
import { registerRoot } from "remotion";
import { Root } from "./Root";

registerRoot(Root);
```
</file>

<file path="examples/pirate_ship/layout.ts">
```typescript
// Pirate ship example · LAYOUT: everything about WHERE things are and WHEN, as plain numbers and pure functions (no three.js, no browser).
// The scene reads it to place things; the checkers (checks.ts) read the SAME numbers to measure the shot without rendering it.
// Units: metres on the deck (x = towards the bow, y = up from the deck planks, z = to starboard). Characters work in D (head width): 1 D = D_SCALE m.

export const FPS = 30, FRAMES = 300, WIDTH = 1080, HEIGHT = 1920;
/** 1 D = 0.5 m: a standing character is ~3.3 D without a hat = 1.65 m; the hips (1.21 D) sit at 0.6 m and the bulwark (0.78 m) reaches the waist */
export const D_SCALE = 0.5;
export const m2D = (m: number) => m / D_SCALE;

// ---------- marks on the deck (m) ----------
/** the barrel the captain leans on: standing on the deck, height H, centre of its base at `at` */
export const BARREL = { at: [2.35, -1.25] as [number, number], height: 0.9 };
/** barrel profile: radius at height y above its base (staves bulge in the middle: 0.86 R at the ends, R in the middle, R = 0.34 H) */
export const barrelRadius = (y: number, H = BARREL.height) => { const u = Math.min(0.5, Math.max(-0.5, y / H - 0.5)), R = H * 0.34; return R * (1 - 0.56 * u * u); };
/** top of the lid (m above the deck): the lid sits 1.5 cm below the rim of the staves */
export const barrelLid = (H = BARREL.height) => H - 0.015;
/** radius of the lid you can put a hand on */
export const barrelLidRadius = (H = BARREL.height) => barrelRadius(H, H) * 0.85;

export const CAPTAIN_AT: [number, number] = [1.95, -0.8];
/** the deckhand walks in from aft (behind the mast) and stops near the captain */
export const DECKHAND_FROM: [number, number] = [-1.55, 1.0], DECKHAND_TO: [number, number] = [0.95, -0.02];
export const MAST_AT: [number, number] = [-0.75, 0], MAST_R = 0.17;

// ---------- timing (frames) ----------
export const BEATS = {
  walkStart: 18,          // the deckhand starts walking
  captainTurns: 70,       // the captain turns his head from the sea to the deckhand
  captainTalks: [92, 168] as [number, number],
  point: [112, 128] as [number, number],    // the captain raises his arm to point at the sea (anticipation before, hold after)
  deckhandGrins: 172,
  deckhandTalks: [196, 236] as [number, number],
  salute: [238, 252] as [number, number],
};
/** the captain's words (one word per entry, frames) */
export const CAPTAIN_WORDS = [
  { t: "The", f0: 92, f1: 97 }, { t: "wind", f0: 97, f1: 106 }, { t: "is", f0: 106, f1: 110 }, { t: "ours,", f0: 110, f1: 124 },
  { t: "lad!", f0: 126, f1: 138 }, { t: "Hoist", f0: 144, f1: 154 }, { t: "the", f0: 154, f1: 158 }, { t: "sail!", f0: 158, f1: 168 },
];
export const DECKHAND_WORDS = [{ t: "Aye,", f0: 196, f1: 208 }, { t: "aye,", f0: 208, f1: 218 }, { t: "captain!", f0: 218, f1: 236 }];

// ---------- the camera: ONE continuous move, mounted on the ship (it pitches and rolls with the deck) ----------
export type Shot = { pos: [number, number, number]; target: [number, number, number]; fov: number; roll: number };
const lerp3 = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] as [number, number, number];
/** deck-local camera at frame F: starts wide from the bow quarter and pushes in on the two characters while arcing a little to the left.
 *  It moves from the first frame and slows down a little towards the end, but never stops (the checker fails a camera that stands still). */
export const shipCam = (F: number): Shot => {
  const k = Math.min(1, Math.max(0, F / (FRAMES - 1))), e = k * (1.2 - 0.2 * k);
  // from the bow quarter (just over the starboard rail, 2 m above the deck) to 1.8 m from the barrel; a small sideways arc (sin) keeps parallax alive
  const pos = lerp3([5.7, 2.05, 1.45], [3.9, 1.7, 1.25], e); pos[2] += 0.3 * Math.sin(Math.PI * e);
  const target = lerp3([0.9, 0.75, -1.0], [1.35, 0.85, -0.6], e);
  return { pos, target, fov: 50 - 6 * e, roll: 1.2 * Math.sin(k * Math.PI) };
};
```
</file>

<file path="examples/pirate_ship/lights.ts">
```typescript
// Pirate ship example · THE THREE LIGHTS of the set: afternoon, night and dawn, plus the sea colours and what the characters read.
// One set, three lights; a light change in the script is a blend between two of them.
//   const L = mountLights(scene, gl);  await L.load(urls)  (inside delayRender);  every frame:  const e = L.blend("afternoon", "night", k)
//   e.character = { key: { dir, color, strength }, lamps, ... } → what the character system reads (applySiteLight)
// SCALE: characters are measured in D (head width). 1 D = D_SCALE m (layout.ts).
import * as THREE from "three";
import { palette, mountLight, skyBlend, paintedSky, type Light, type SkyBlend, type Preset } from "../../kit/light";
import type { SeaColors } from "../../kit/sea";

export type Hour = "afternoon" | "night" | "dawn";
export type ShipPreset = Preset & { skyTint: string; skyCol: string; groundCol: string; sea: SeaColors; expo: number;
  /** PAINTED sky (kit/light paintedSky: gradient + sun halo + golden clouds) over the HDRI background; the HDRI still gives the environment light. paint 0-1 = how much */
  painted: { top: string; hor: string; paint: number; halo: number };
  /** what the character reads: contact shadow colour, strength and length; colour of the lit side and of the shaded side (applySiteLight) */
  character: { shadow: string; strength: number; length: number; color: string; ambient: string } };

/** HDRI files (Poly Haven, CC0) expected in public/sky/ — scripts/fetch_assets.mjs downloads them */
export const PRESETS: Record<Hour, ShipPreset> = {
  /** CLEAN AFTERNOON: warm white sun at 32°, light fill, clean blue sky, turquoise sea; the sunset is only an ACCENT
   *  (a cream band on the horizon, clouds with a peach belly). No orange veil: the fog is pale blue. Tone mapping: Neutral (world.ts) */
  afternoon: { hdr: "sky/kloppenheim_06_puresky_2k.hdr", light: { sun: [0.646, 0.62, -0.747], strength: 3.5, fill: 1.45, warm: "#fff0d6", soft: 1.6 },
    env: 0.3, bg: 1.0, blur: 0, fog: [140, 1700], fogColor: "#cfe3f2", shadow: "#3a4e9a", satur: 0.14, skyTint: "#ffffff", skyCol: "#dbe6fa", groundCol: "#f3dcbc", expo: 1.0,
    sea: { near: "#0a93ac", far: "#22bcc6", crest: "#5fe6e0", sky: "#3aa4e4", horizon: "#a6e6ea", foam: "#ffffff", stroke: 1, sunGlint: 0.7, fog: "#c4e6ee", fogD: [320, 2200], warm: 0.12 },
    character: { shadow: "#2e3a78", strength: 0.5, length: 1.5, color: "#fff0e0", ambient: "#b4c2e2" }, painted: { top: "#3a8ee4", hor: "#ffe4c2", paint: 1, halo: 0.9 } },
  /** BRIGHT NIGHT: strong blue moon, high blue fill, deep blue sky, blue sea with reflections; the ship reads whole and nothing is black.
   *  The warm light comes from the lanterns (pools of light). Low moon in front, to the left */
  night: { hdr: "sky/rogland_moonlit_night_2k.hdr", light: { sun: [-0.918, 0.42, -0.313], strength: 1.15, fill: 1.0, warm: "#86a2ff", soft: 2.2 },
    env: 0.25, bg: 0.5, blur: 0, fog: [60, 900], fogColor: "#2c4a96", shadow: "#18264a", satur: 0.1, skyTint: "#cfdcff", skyCol: "#4670ea", groundCol: "#263c8c", expo: 1.0,
    sea: { near: "#1450a8", far: "#1f5cb4", crest: "#3f8fe0", sky: "#3566c4", horizon: "#5c8ee0", foam: "#d6e6ff", stroke: 0.9, sunGlint: 1.3, fog: "#3a5eb0", fogD: [160, 1500], warm: 0.3 },
    character: { shadow: "#0a1026", strength: 0.55, length: 1.0, color: "#c6d2f6", ambient: "#7284c0" }, painted: { top: "#14267a", hor: "#4a7ad8", paint: 1, halo: 0 } },
  /** dawn: a low clean cream-pink sun from the LEFT, light blue sky with a pinkish horizon as an accent */
  dawn: { hdr: "sky/spruit_sunrise_2k.hdr", light: { sun: [-0.188, 0.36, 0.976], strength: 3.6, fill: 1.35, warm: "#ffe6cc", soft: 1.8 },
    env: 0.25, bg: 1.0, blur: 0, fog: [120, 1400], fogColor: "#e4ecf6", shadow: "#43529e", satur: 0.3, skyTint: "#ffffff", skyCol: "#dce6fa", groundCol: "#f6e0d0", expo: 1.0,
    sea: { near: "#12a2b4", far: "#3cc8cc", crest: "#7cf0e4", sky: "#62b4ea", horizon: "#c4ecee", foam: "#ffffff", stroke: 1, sunGlint: 0.6, fog: "#dcecf2", fogD: [260, 1800], warm: 0.15 },
    character: { shadow: "#2e335c", strength: 0.5, length: 2.0, color: "#fff0e6", ambient: "#b0bce0" }, painted: { top: "#4f9ae8", hor: "#ffd9cc", paint: 1, halo: 0.8 } },
};

export type PointLamp = { pos: [number, number, number]; color: string; strength: number; reach: number };
/** what the set exposes to the characters every frame */
export type CharacterLight = { key: { dir: [number, number, number]; color: string; strength: number }; lamps: PointLamp[]; shadow: string; shadowStrength: number; shadowLength: number;
  /** for applySiteLight: colour of the lit side and of the shaded side */ color: string; ambient: string };

/** soft radial gradient for halos (sun, lanterns): white in the centre, long tail */
export const haloTex = (() => { let t: THREE.CanvasTexture | null = null; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.1, "rgba(255,255,255,0.62)"); gr.addColorStop(0.3, "rgba(255,255,255,0.26)"); gr.addColorStop(0.6, "rgba(255,255,255,0.08)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }; })();
const mixC = (a: string, b: string, k: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;
const mixN = (a: number, b: number, k: number) => a + (b - a) * k;

export type Lights = { light: Light; sky: SkyBlend | null; /** sun halo (follows scene.userData.camera) */ halo: THREE.Sprite; load: (url: (h: Hour) => string) => Promise<void>;
  blend: (a: Hour, b: Hour, k: number) => { sea: SeaColors; sun: THREE.Vector3; sunCol: THREE.Color; character: CharacterLight; expo: number } };

export const mountLights = (scene: THREE.Scene, gl: THREE.WebGLRenderer): Lights => {
  const P = palette("#efe2c4", "#1fb3bd", "#ffb050"), A0 = PRESETS.afternoon;
  const light = mountLight(scene, gl, P, { ...A0.light, map: 4096, skyCol: A0.skyCol, groundCol: A0.groundCol });
  scene.fog = new THREE.Fog(new THREE.Color(A0.fogColor), A0.fog[0], A0.fog[1]);
  let urlOf: (h: Hour) => string = () => "";
  const PP = palette("#efe2c4", "#1fb3bd", "#ffb050"); PP.skyTop = new THREE.Color(A0.painted.top); PP.horizon = new THREE.Color(A0.painted.hor);
  const paint = paintedSky(scene, PP, light.sunDir, { halo: A0.painted.halo }); paint.renderOrder = -9;
  const pm = paint.material as THREE.ShaderMaterial; pm.transparent = true;
  pm.fragmentShader = pm.fragmentShader.replace("gl_FragColor = vec4(c, 1.0); }", "gl_FragColor = vec4(c, uPaint); }")
    // three-step gradient (horizon → golden cream → light blue → top blue): a direct orange-blue mix came out pinkish grey
    .replace("vec3 c = mix(uH, uA, pow(h, 0.45));", "vec3 cr = mix(vec3(1.0, 0.95, 0.84), uH * 1.1, uNight), az = mix(vec3(0.50, 0.77, 0.99), mix(uH, uA, 0.5), uNight); vec3 c = h < 0.03 ? mix(uH, cr, h / 0.03) : (h < 0.13 ? mix(cr, az, smoothstep(0.03, 0.13, h)) : mix(az, uA, pow((h - 0.13) / 0.87, 0.75)));")
    // clean pink-gold clouds (not bluish grey)
    .replace("vec3(0.62, 0.68, 0.82)", "vec3(0.98, 0.82, 0.72)").replace("vec3(1.05, 1.02, 0.98)", "vec3(1.0, 0.99, 0.96)").replace("uniform float uK;", "uniform float uK; uniform float uPaint; uniform float uNight;")
    // at night: thin dark blue clouds (no pink-gold)
    .replace("c = mix(c, cloud, m * 0.9);", "c = mix(c, mix(cloud, uA * 2.2 + 0.02, uNight), m * 0.9 * (1.0 - 0.45 * uNight));")
    // a tighter, more orange sun halo (the wide one whitened half the sky against the light)
    .replace("vec3(1.0, 0.85, 0.6) * (0.45 * pow(s, 6.0) + 0.9 * pow(s, 48.0))", "vec3(1.0, 0.72, 0.42) * (0.2 * pow(s, 12.0) + 0.55 * pow(s, 120.0))"); pm.uniforms.uPaint = { value: 1 }; pm.uniforms.uNight = { value: 0 }; pm.needsUpdate = true;
  const envs: Partial<Record<Hour, { env: THREE.Texture; az: number }>> = {};
  // sun halo: an additive sprite with no tone mapping or fog
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: "#ffb060", blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false, transparent: true }));
  halo.renderOrder = -8; halo.frustumCulled = false; scene.add(halo);
  const L: Lights = { light, sky: null, halo,
    load: async (url) => { urlOf = url; const hs = ["afternoon", "night", "dawn"] as Hour[];
      L.sky = await skyBlend(scene, gl, hs.map(url), { envCap: 3 });
      // each hour has its OWN environment light: one PMREM per sky, without the sun disc
      const { RGBELoader } = await import("three/examples/jsm/loaders/RGBELoader.js");
      for (const h of hs) { const t = await new RGBELoader().setDataType(THREE.FloatType).loadAsync(url(h)); const img = t.image as unknown as { data: Float32Array; width: number; height: number };
        let best = -1, bi = 0; for (let i = 0; i < img.width * img.height; i++) { const l = img.data[i * 4] + img.data[i * 4 + 1] + img.data[i * 4 + 2]; if (l > best) { best = l; bi = i; } }
        const d2 = new Float32Array(img.data.length); for (let i = 0; i < d2.length; i++) d2[i] = Math.min(img.data[i], 3);
        const noSun = new THREE.DataTexture(d2, img.width, img.height, THREE.RGBAFormat, THREE.FloatType); noSun.mapping = THREE.EquirectangularReflectionMapping; noSun.flipY = t.flipY; noSun.minFilter = noSun.magFilter = THREE.LinearFilter; noSun.needsUpdate = true;
        const pm = new THREE.PMREMGenerator(gl); envs[h] = { env: pm.fromEquirectangular(noSun).texture, az: (((bi % img.width) + 0.5) / img.width - 0.5) * 2 * Math.PI }; pm.dispose(); noSun.dispose(); t.dispose(); } },
    blend: (a, b, k) => {
      const A = PRESETS[a], B = PRESETS[b];
      const sun = new THREE.Vector3(...A.light.sun).normalize().lerp(new THREE.Vector3(...B.light.sun).normalize(), k).normalize();
      light.move(sun); light.sun.color.set(mixC(A.light.warm, B.light.warm, k)); light.sun.intensity = mixN(A.light.strength, B.light.strength, k);
      light.sky.color.set(mixC(A.skyCol, B.skyCol, k)); light.sky.groundColor.set(mixC(A.groundCol, B.groundCol, k)); light.sky.intensity = mixN(A.light.fill, B.light.fill, k);
      scene.environmentIntensity = mixN(A.env, B.env, k);
      const f = scene.fog as THREE.Fog; f.color.set(mixC(A.fogColor, B.fogColor, k)); f.near = mixN(A.fog[0], B.fog[0], k); f.far = mixN(A.fog[1], B.fog[1], k);
      if (L.sky) {
        L.sky.set({ url: urlOf(a), sunDir: new THREE.Vector3(...A.light.sun), bg: A.bg, tint: new THREE.Color(A.skyTint) },
          { url: urlOf(b), sunDir: new THREE.Vector3(...B.light.sun), bg: B.bg, tint: new THREE.Color(B.skyTint) }, k); }
      { const h = k < 0.5 ? a : b, E = envs[h]; if (E) { scene.environment = E.env; const Ps = PRESETS[h].light.sun; scene.environmentRotation.set(0, E.az - Math.atan2(Ps[2], Ps[0]), 0); } }
      { const cam = scene.userData.camera as THREE.Camera | undefined, hk = mixN(A.painted.halo, B.painted.halo, k), lo = 1 - Math.min(1, Math.max(0, (sun.y - 0.12) / 0.4));
        halo.visible = !!cam && hk > 0.05; if (cam) { halo.position.copy(cam.position).addScaledVector(sun, 700); halo.scale.setScalar(700 * 0.22); }
        (halo.material as THREE.SpriteMaterial).opacity = Math.min(1, 0.3 * hk * (0.5 + 0.5 * lo)); (halo.material as THREE.SpriteMaterial).color.set(mixC(A.light.warm, B.light.warm, k)); }
      PP.skyTop.set(mixC(A.painted.top, B.painted.top, k)); PP.horizon.set(mixC(A.painted.hor, B.painted.hor, k)); pm.uniforms.uK.value = mixN(A.painted.halo, B.painted.halo, k);
      pm.uniforms.uPaint.value = mixN(A.painted.paint, B.painted.paint, k); pm.uniforms.uNight.value = mixN(a === "night" ? 1 : 0, b === "night" ? 1 : 0, k); paint.visible = pm.uniforms.uPaint.value > 0.01;
      const ma = A.sea, mb = B.sea;
      const sea: SeaColors = { near: mixC(ma.near, mb.near, k), far: mixC(ma.far, mb.far, k), crest: mixC(ma.crest, mb.crest, k), sky: mixC(ma.sky, mb.sky, k), horizon: mixC(ma.horizon, mb.horizon, k),
        foam: mixC(ma.foam, mb.foam, k), stroke: mixN(ma.stroke, mb.stroke, k), sunGlint: mixN(ma.sunGlint, mb.sunGlint, k), fog: mixC(ma.fog, mb.fog, k), fogD: [mixN(ma.fogD[0], mb.fogD[0], k), mixN(ma.fogD[1], mb.fogD[1], k)], warm: mixN(ma.warm ?? 0, mb.warm ?? 0, k) };
      const sunCol = light.sun.color.clone();
      const character: CharacterLight = { key: { dir: [sun.x, sun.y, sun.z], color: `#${sunCol.getHexString()}`, strength: light.sun.intensity }, lamps: [],
        shadow: mixC(A.character.shadow, B.character.shadow, k), shadowStrength: mixN(A.character.strength, B.character.strength, k), shadowLength: mixN(A.character.length, B.character.length, k), color: mixC(A.character.color, B.character.color, k), ambient: mixC(A.character.ambient, B.character.ambient, k) };
      return { sea, sun, sunCol, character, expo: mixN(A.expo, B.expo, k) };
    } };
  return L;
};
/** the urls of the three skies (staticFile) for L.load, so the dome knows which is which */
export const skyUrls = (sf: (p: string) => string) => (h: Hour) => sf(PRESETS[h].hdr);
```
</file>

<file path="examples/pirate_ship/props.ts">
```typescript
// Pirate ship example · small world props: flat-colour materials, a hanging lantern and the ship's own flag drawing.
// Simple shapes with flat colours; grip at the origin (the lantern hangs towards −y from its ring).
import * as THREE from "three";
import { worldMat } from "../../kit/light";
import { paintedWood, paintedMetal } from "../../kit/painted_wood";
import { BARREL, barrelRadius, barrelLid, barrelLidRadius } from "./layout";

const MATS = new Map<string, THREE.MeshStandardMaterial>();
/** cached flat world material (double-sided); shine 0 = matte, 1 = polished */
export const mt = (c: string, shine = 0, o: { trans?: number; map?: THREE.Texture } = {}) => {
  const k = `${c}|${shine}|${o.trans ?? 1}|${o.map?.uuid ?? ""}`; let m = MATS.get(k);
  if (!m) { m = worldMat(c, { shine, map: o.map ?? null }); m.side = THREE.DoubleSide; if (o.trans !== undefined && o.trans < 1) { m.transparent = true; m.opacity = o.trans; m.depthWrite = false; } MATS.set(k, m); }
  return m; };
export const COL = { wood: "#9a6a3e", woodDark: "#6e4526", woodLight: "#c49a62", iron: "#5c6068", ironLight: "#9aa0a8", brass: "#d9a93e", gold: "#e8b63a", lead: "#4a4c54" };

const msh = (geo: THREE.BufferGeometry, mat: THREE.Material, p: [number, number, number] = [0, 0, 0], r: [number, number, number] = [0, 0, 0]) => { const m = new THREE.Mesh(geo, mat); m.position.set(...p); m.rotation.set(...r); return m; };
const group = (...children: THREE.Object3D[]) => { const g = new THREE.Group(); g.add(...children); return g; };
const shadowed = <T extends THREE.Object3D>(g: T) => { g.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const cyl = (r0: number, r1: number, h: number, n = 16, open = false) => new THREE.CylinderGeometry(r0, r1, h, n, 1, open);
const torus = (R: number, r: number, n = 24) => new THREE.TorusGeometry(R, r, 8, n);

/** LANTERN: hangs from its ring (origin) downwards; `light(k)` turns the glass off or on (0-1). `withLight` adds an amber point light (costly: one per lantern) */
export type Lantern = THREE.Group & { light: (k: number) => void };
export const lantern = (withLight = false): Lantern => { const H = mt(COL.iron, 0.6), flame = new THREE.MeshStandardMaterial({ color: "#ffd27a", emissive: new THREE.Color("#ff9a2a"), emissiveIntensity: 2.2, roughness: 0.6 });
  const bars = [0, 1, 2, 3].map((i) => msh(cyl(0.005, 0.005, 0.2, 6), H, [0.062 * Math.cos(i * Math.PI / 2 + 0.78), -0.245, 0.062 * Math.sin(i * Math.PI / 2 + 0.78)]));
  const g = shadowed(group(msh(cyl(0.07, 0.085, 0.03, 12), H, [0, -0.36, 0]), msh(cyl(0.03, 0.08, 0.06, 12), H, [0, -0.115, 0]), msh(torus(0.045, 0.006), H, [0, -0.04, 0]), ...bars)) as Lantern;
  g.add(msh(cyl(0.058, 0.058, 0.2, 12), flame, [0, -0.245, 0]));   // the glass casts no shadow
  const pl = withLight ? new THREE.PointLight("#ffb050", 1.2, 4, 2) : null; if (pl) { pl.position.y = -0.245; g.add(pl); }
  g.light = (k: number) => { flame.emissiveIntensity = 2.2 * k; flame.color.set(k > 0.05 ? "#ffd27a" : "#5a544a"); if (pl) pl.intensity = 1.2 * k; }; return g; };

/** DECK BARREL standing on its base (origin = centre of the base): bulging staves with grain, four iron hoops and a plank lid.
 *  The shape is layout.ts `barrelRadius`, the same function the contact checker measures against. */
export const deckBarrel = (H = BARREL.height, tint = "#cc8c40") => {
  const g = new THREE.Group(), prof: THREE.Vector2[] = [];
  for (let i = 0; i <= 16; i++) { const y = (i / 16) * H; prof.push(new THREE.Vector2(barrelRadius(y, H), y)); }
  const geo = new THREE.LatheGeometry(prof, 40), uv = geo.attributes.uv, R = barrelRadius(H / 2, H);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * 2 * Math.PI * R) / 0.9, (uv.getY(i) * H) / 0.9);
  const staves = paintedWood({ base: tint, metres: 0.9, box: false, width: 0.1, len: 0, nails: false, grain: 1.5, edge: 0.2, seamWidth: 0.011, variation: 0.11 });
  g.add(msh(geo, staves));
  const hoopM = paintedMetal("#465060", { rough: 0.36, metal: 0.3 });
  for (const u of [0.08, 0.25, 0.75, 0.92]) { const y0 = u * H - 0.027, y1 = u * H + 0.027;
    g.add(msh(new THREE.CylinderGeometry(barrelRadius(y1, H) + 0.008, barrelRadius(y0, H) + 0.008, 0.054, 40, 1, true), hoopM, [0, u * H, 0])); }
  const lidM = paintedWood({ base: "#b87c3c", metres: 0.6, box: false, width: 0.1, len: 0, nails: false, grain: 1.2 });
  g.add(msh(new THREE.CylinderGeometry(barrelLidRadius(H), barrelLidRadius(H), 0.02, 28), lidM, [0, barrelLid(H) - 0.01, 0]));
  return shadowed(g);
};

/** the ship's own flag, drawn on a W×H canvas: a black cloth with a round skull (round eye sockets and a crooked toothy grin) over two crossed bones.
 *  An invented design: replace it with your own crew's emblem. */
export const paintFlag = (g: CanvasRenderingContext2D, W: number, H: number) => { g.save(); g.scale(W / 512, H / 340); { const W = 512, H = 340;
  const INK = "#17151b", BONE = "#f4efe2", cx = W / 2, cy = H * 0.52, R = 78; g.lineCap = "round"; g.lineJoin = "round";
  g.fillStyle = "#211f27"; g.fillRect(0, 0, W, H); g.strokeStyle = "#3a3742"; g.lineWidth = 6; g.strokeRect(9, 9, W - 18, H - 18);
  for (const s of [-1, 1]) { const x0 = cx - s * 150, y0 = cy + 92, x1 = cx + s * 150, y1 = cy - 58;
    for (const [col, lw, rr] of [[INK, 40, 25], [BONE, 26, 18]] as const) { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      for (const [x, y] of [[x0, y0], [x1, y1]]) for (const k of [-1, 1]) { g.beginPath(); g.arc(x + k * 5, y + k * s * 8, rr, 0, 7); g.fill(); } } }
  g.fillStyle = BONE; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 30, cy - 2, 17, 20, 0, 0, 7); g.fill(); }
  g.save(); g.translate(cx + 3, cy + 38); g.rotate(-0.08); g.beginPath(); g.moveTo(-44, -8); g.quadraticCurveTo(0, 12, 46, -14); g.quadraticCurveTo(40, 22, 0, 24); g.quadraticCurveTo(-36, 22, -44, -8); g.closePath();
  g.fillStyle = "#fffdf6"; g.fill(); g.lineWidth = 6; g.stroke(); g.clip(); g.lineWidth = 4; for (const x of [-26, -9, 8, 25]) { g.beginPath(); g.moveTo(x, -14); g.lineTo(x, 26); g.stroke(); } g.restore();
  } g.restore(); };
```
</file>

<file path="examples/pirate_ship/ship.ts">
```typescript
// Pirate ship example · THE SHIP: a parametric hull built from frames (a 15 m gaff-rigged sloop). Metres; x = length (bow +x), y = 0 waterline, z = beam.
//   const s = buildShip(SLOOP);  root.add(s.g);  every frame:  s.update(t, sun, sunCol, cam)
//   s.deck = a node at deck height (characters and props hang from here and pitch with the ship)
// Materials: wood and iron PAINTED by code (kit/painted_wood.ts); no photos on the ship (only the sail weave normals).
// Reduced from a bigger kit: no gun ports, stern gallery, cannons, galley or wheel. Add your own pieces with the Builder.
import * as THREE from "three";
import { paintedWood, paintedMetal } from "../../kit/painted_wood";
import { Builder } from "../../kit/builder";
import { Ropes, ropeMat } from "../../kit/rope";
import { cloth, sailDrawing, type Cloth } from "../../kit/cloth";
import { lantern, paintFlag, type Lantern } from "./props";

export type ShipOpts = {
  length: number; beam: number; depth: number; draft: number; bulwark: number; sheer: number;
  hull: { tint: string }; stripes: { y0: number; y1: number; color: string }[];
  bulwarkIn: string; rail: string; railR: number; sail: string;
  mast: { s: number; height: number }; bowsprit: number; /** rigging rope radius */ rigging: number;
  lanterns?: [number, number, number][]; lanternScale?: number; flag?: boolean;
};

export const SLOOP: ShipOpts = {
  length: 15, beam: 4.6, depth: 1.25, draft: 1.6, bulwark: 0.78, sheer: 0.55,
  hull: { tint: "#8a5630" }, stripes: [{ y0: 1.68, y1: 1.86, color: "#b8402e" }, { y0: -0.05, y1: 0.32, color: "#3e5a45" }],
  bulwarkIn: "#c9583a", rail: "#d09a58", railR: 0.075, sail: "#efe2c4",
  mast: { s: 0.45, height: 11.5 }, bowsprit: 5, rigging: 0.014,
  lanterns: [[-5.0, 1.75, 2.0], [0.2, 1.75, 2.1], [-6.9, 2.3, 0]], lanternScale: 1, flag: true,
};

const msh = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const me = new THREE.Mesh(g, m); me.castShadow = shadow; me.receiveShadow = true; return me; };

export type Ship = { g: THREE.Group; deck: THREE.Group; o: ShipOpts; sails: Cloth[]; lanterns: Lantern[];
  /** hull, bulwark and rail: a shot may switch their shadow off if a grazing sun would cover the deck (`sides.forEach(m => m.castShadow = false)`) */ sides: THREE.Mesh[];
  /** edge of the deck: half beam (m) at length x */ halfBeam: (x: number) => number; anchors: Record<string, THREE.Vector3>;
  update: (t: number, sun: THREE.Vector3, sunCol: THREE.Color, cam: THREE.Camera) => void };

export const buildShip = (o: ShipOpts): Ship => {
  const L = o.length, B = o.beam, g = new THREE.Group(), deckNode = new THREE.Group(); deckNode.position.y = o.depth; g.add(deckNode);
  // ---------- hull shape ----------
  const widthS = (s: number) => (s < 0.62 ? 0.84 + 0.16 * Math.sin((s / 0.62) * Math.PI / 2) : Math.pow(Math.max(0, Math.cos(((s - 0.62) / 0.38) * Math.PI / 2)), 0.72));
  const half = (s: number) => (B / 2) * widthS(s);
  const yTop = (s: number) => o.depth + o.bulwark + o.sheer * Math.pow(2 * s - 1, 2) * (s > 0.5 ? 1.2 : 0.75);
  const yKeel = (s: number) => -o.draft * (1 - 0.8 * Math.pow(Math.max(0, (s - 0.75) / 0.25), 1.5));
  const tumble = 0.07, fz = (t: number) => (t < 0.72 ? 1 - Math.pow(1 - t / 0.72, 2.3) : 1 - tumble * Math.pow((t - 0.72) / 0.28, 2));   // tumblehome of the topsides
  const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const xS = (s: number, t: number) => -L / 2 + s * L + sm(0.86, 1, s) * t * 0.07 * L - sm(0.05, 0, s) * t * 0.02 * L;
  const P = (s: number, t: number, side: number, inset = 0) => { const y = yKeel(s) + t * (yTop(s) - yKeel(s)); return new THREE.Vector3(xS(s, t), y, side * Math.max(0, half(s) * fz(t) - inset)); };
  const tOf = (s: number, y: number) => (y - yKeel(s)) / (yTop(s) - yKeel(s));
  const sOfX = (x: number) => Math.min(1, Math.max(0, (x + L / 2) / L));
  const halfBeam = (x: number) => { const s = sOfX(x); return half(s) * fz(tOf(s, o.depth)); };

  /** skin: grid (s, t) → point; uv in metres (u along, v up; `vertical` = the texture has its planks vertical) */
  const skin = (s0: number, s1: number, t0: (s: number) => number, t1: (s: number) => number, side: number, nx: number, ny: number, inset = 0, metres = 2, vertical = false, flip = false) => {
    const pos: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let i = 0; i <= nx; i++) { const s = s0 + ((s1 - s0) * i) / nx; for (let j = 0; j <= ny; j++) { const t = t0(s) + ((t1(s) - t0(s)) * j) / ny, p = P(s, t, side, inset);
      pos.push(p.x, p.y, p.z); const u = p.x / metres, v = p.y / metres; uv.push(vertical ? v : u, vertical ? u : v); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const a = i * (ny + 1) + j, b = a + 1, c = a + ny + 1, d = c + 1; const fl = (side > 0) !== flip; if (fl) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); return geo;
  };
  const NX = 64, PLANK = { width: 0.25, len: 3.2, grain: 0.6, edge: 0.16, seamWidth: 0.012, relief: 1.6 };
  const mHull = paintedWood({ base: o.hull.tint, metres: 2, box: false, vertical: true, ...PLANK });
  const sides: THREE.Mesh[] = [];
  for (const side of [1, -1]) { const m = msh(skin(0, 1, () => 0, () => 1, side, NX, 22, 0, 2, true), mHull); sides.push(m); g.add(m); }
  // painted stripes: strips stuck to the hull (1.5 cm outside)
  for (const f of o.stripes) { const mF = paintedWood({ base: f.color, metres: 2, box: false, vertical: true, ...PLANK, grain: 0.2, seed: 3 });
    for (const side of [1, -1]) g.add(msh(skin(0.004, 0.996, (s) => Math.max(0, tOf(s, f.y0)), (s) => Math.min(1, tOf(s, f.y1)), side, NX, 2, -0.015, 2, true), mF, false)); }
  // transom: closes the hull at s = 0
  { const pts: THREE.Vector2[] = []; for (let j = 0; j <= 16; j++) { const p = P(0, j / 16, 1); pts.push(new THREE.Vector2(p.z, p.y)); } for (let j = 16; j >= 0; j--) { const p = P(0, j / 16, -1); pts.push(new THREE.Vector2(p.z, p.y)); }
    const ge = new THREE.ShapeGeometry(new THREE.Shape(pts)); ge.rotateY(-Math.PI / 2); ge.translate(-L / 2 - 0.01, 0, 0); g.add(msh(ge, paintedWood({ base: o.hull.tint, metres: 2, vertical: true, width: 0.3 }))); }
  // inner face of the bulwark, and the deck
  const mBI = paintedWood({ base: o.bulwarkIn, metres: 1.5, box: false, vertical: true, width: 0.19, len: 0, nails: false }), thick = 0.12;
  for (const side of [1, -1]) { const m = msh(skin(0.004, 0.99, (s) => tOf(s, o.depth), () => 1, side, NX, 4, thick, 1.5, true, true), mBI); sides.push(m); g.add(m); }
  { const pts: THREE.Vector2[] = []; for (let i = 0; i <= 60; i++) { const s = i / 60, p = P(s, tOf(s, o.depth), 1, thick * 0.5); pts.push(new THREE.Vector2(p.x, p.z)); }
    for (let i = 60; i >= 0; i--) { const s = i / 60, p = P(s, tOf(s, o.depth), -1, thick * 0.5); pts.push(new THREE.Vector2(p.x, p.z)); }
    const gd = new THREE.ShapeGeometry(new THREE.Shape(pts)); gd.rotateX(-Math.PI / 2); gd.translate(0, o.depth, 0);
    g.add(msh(gd, paintedWood({ base: "#dcb27a", metres: 1.8, width: 0.24, len: 2.6, grain: 1, variation: 0.08, edge: 0.18, knots: 3 }), false)); }
  // rail: a rounded handrail on top of the bulwark
  { const mR = paintedWood({ base: o.rail, metres: 1.2, width: 0.15, len: 0, nails: false });
    for (const side of [1, -1]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const s = 0.005 + (i / 40) * 0.985; const p = P(s, 1, side, thick * 0.5); p.y += o.railR * 0.4; pts.push(p); }
      const m = msh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, o.railR, 8, false), mR); sides.push(m); g.add(m); } }
  const A = new Builder(), mWood = paintedWood({ base: "#a8703c", metres: 1.4, vertical: true, width: 0.35, len: 0, nails: false, grain: 0.7 }), mIron = paintedMetal("#6c727c");
  // stanchions inside the bulwark
  const step = 1.1;
  for (const side of [1, -1]) for (let x = -L / 2 + step; x < L / 2 - step * 1.5; x += step) { const s = sOfX(x), y0 = o.depth, y1 = yTop(s), p = P(s, tOf(s, (y0 + y1) / 2), side, thick + 0.04);
    A.box(0.09, y1 - y0, 0.08, mBI, p.x, (y0 + y1) / 2, p.z, 0.01); }
  // wales: ribbons along each high stripe, they give a line of light above and of shadow below (the hull stops reading as a flat box)
  { const rC = 0.035, mWale = paintedWood({ base: "#7a4a28", metres: 1.5, width: 0.5, len: 0, nails: false, grain: 0.3 });
    for (const f of o.stripes.filter((f) => f.y0 > 0.5)) for (const y of [f.y0, f.y1]) for (const side of [1, -1]) { const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) { const s = 0.006 + (i / 48) * 0.985; if (yTop(s) < y + 0.1) continue; pts.push(P(s, tOf(s, y), side, -rC * 0.6)); }
      if (pts.length > 3) g.add(msh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, rC, 8, false), mWale)); } }
  // ---------- mast, gaff, sails and rigging ----------
  const sails: Cloth[] = [], R = new Ropes(), r = o.rigging, mSpar = paintedWood({ base: "#b07a45", metres: 1.4, vertical: true, width: 0.35, len: 0, nails: false, grain: 0.8, seamWidth: 0.003 });
  const pl = o.mast, x = -L / 2 + pl.s * L, R0 = 0.17, H = pl.height, top = o.depth + H;
  A.cyl(R0 * 0.62, H, mSpar, x, o.depth + H / 2, 0, [0, 0, 0], 14, R0); for (let k = 1; k <= 4; k++) A.cyl(R0 * 1.08 - (k * R0 * 0.08), R0 * 0.25, mIron, x, o.depth + (H * k) / 6, 0, [0, 0, 0], 14);
  A.cyl(R0 * 2.4, R0 * 0.35, mWood, x, o.depth + H * 0.72, 0, [0, 0, 0], 14);   // masthead top
  { const gx = x - 0.2, boomY = o.depth + 2.45,   /* high boom: it passes over the crew's heads */ gaffY = o.depth + H * 0.66;
    A.cyl(0.07, 6.6, mSpar, gx - 3.3, boomY, 0, [0, 0, Math.PI / 2], 10);                                   // boom
    A.at([gx, gaffY, 0], [0, 0, Math.PI / 2 - 0.62], 1, () => A.cyl(0.06, 6.2, mSpar, 0, 3.1, 0, [0, 0, 0], 10));   // gaff
    const ang = 0.62, pX = gx - 6.2 * Math.cos(ang), pY = gaffY + 6.2 * Math.sin(ang);
    const v = cloth({ corners: [[0, 0], [-6.4, 0.05], [pX - gx, pY - boomY], [0, gaffY - boomY]], drawing: sailDrawing({ color: o.sail }), belly: 0.75, wind: 0.5, seg: [28, 28], boltRope: 0.025 });
    v.position.set(gx - 0.12, boomY + 0.1, 0.05); g.add(v); sails.push(v);
    // jib: from the bowsprit to the masthead
    const bx = L / 2 + o.bowsprit * 0.9, by = yTop(1) + o.bowsprit * 0.35;
    const d = bx - x - 0.4, hy = o.depth + H * 0.66 - (by - 0.2);   // luff along the stay: tack on the bowsprit, head up by the mast, clew aft and low
    const jib = cloth({ corners: [[0, 0], [-d * 0.62, 0.9], [-d * 0.96, hy], [-d * 0.965, hy + 0.01]], drawing: sailDrawing({ color: o.sail, cloths: 6, reefs: [] }), belly: 0.55, wind: 0.6, seg: [20, 20] });
    jib.position.set(bx - 0.3, by - 0.2, 0); g.add(jib); sails.push(jib);
    R.rope([bx, by, 0], [x, o.depth + H * 0.68, 0], { sag: 0.04, r });   // forestay
    R.rope([gx - 6.4, boomY, 0], [gx - 6.4, o.depth, 0.6], { sag: 0.02, r: r * 0.8 });   // sheet
    R.rope([pX, pY, 0], [x - 0.4, o.depth + H * 0.9, 0], { sag: 0.05, r: r * 0.8 });   // gaff topping lift
    R.rope([x - 0.3, o.depth + H * 0.7, 0.12], [x - 0.4, o.depth + 0.9, 0.35], { sag: 0.18, r: r * 0.9 });   // slack halyard
  }
  // shrouds: 3 per side, from the rail to the masthead, with ratlines
  const nS = 3;
  for (const side of [1, -1]) { const tops: THREE.Vector3[] = [], bots: THREE.Vector3[] = [];
    for (let k = 0; k < nS; k++) { const xb = x - 0.35 * (k - 0.5), s = sOfX(xb), pb = P(s, 1, side); pb.z += side * 0.25; pb.y -= 0.15;
      const pt = new THREE.Vector3(x, o.depth + H * 0.7, side * R0 * 1.5); R.rope(pb, pt, { sag: 0.01, r }); tops.push(pt); bots.push(pb);
      A.cyl(r * 4, r * 6, mWood, pb.x, pb.y + 0.12, pb.z, [0, 0, 0], 8);   // deadeye
      R.rope(pb, new THREE.Vector3(pb.x, pb.y - 0.35, pb.z - side * 0.04), { sag: 0, r: r * 0.9 }); }
    R.ratlines(bots[0], tops[0], bots[nS - 1], tops[nS - 1], 0.4, r * 0.6); }
  // masthead flag
  if (o.flag) { const f = cloth({ corners: [[0, 0], [1.5, 0], [1.5, 1.0], [0, 1.0]], drawing: paintFlag, belly: 0.12, wind: 1, seg: [16, 8], px: [512, 340] });
    f.position.set(x, top + 0.05, 0); f.rotation.y = Math.PI; f.castShadow = false; g.add(f); sails.push(f); A.cyl(0.025, 1.4, mSpar, x, top + 0.6, 0, [0, 0, 0], 8); }
  // bowsprit
  { const bx = L / 2, by = yTop(1); A.at([bx - 0.4, by - 0.1, 0], [0, 0, -Math.PI / 2 + 0.33], 1, () => A.cyl(0.1, o.bowsprit, mSpar, 0, o.bowsprit / 2, 0, [0, 0, 0], 10, 0.07)); }
  g.add(R.mesh(ropeMat("#a8845a", { pitch: 0.03, sway: 0.05 })));
  g.add(A.done());
  // lanterns: each hangs from an iron davit nailed to the rail (or a post on the centreline): nothing floats
  const lanterns: Lantern[] = (o.lanterns ?? []).map(([lx, y, z]) => { const e = o.lanternScale ?? 1, f = lantern(true); f.scale.setScalar(e); f.position.set(lx, y + 0.4 * e, z); g.add(f);
    const s = sOfX(lx), onRail = Math.abs(z) > 0.5, y0 = onRail ? yTop(s) - 0.35 * e : o.depth, yA = y + 0.55 * e, mP = new THREE.MeshStandardMaterial({ color: "#2b2a2c", roughness: 0.55, metalness: 0.4 });
    const zp = onRail ? Math.sign(z) * (halfBeam(lx) - thick * 0.5) : z - 0.25 * e;
    const post = msh(new THREE.CylinderGeometry(0.02 * e, 0.025 * e, yA - y0, 8), mP); post.position.set(lx, (y0 + yA) / 2, zp); g.add(post);
    const arm = msh(new THREE.CylinderGeometry(0.016 * e, 0.016 * e, Math.abs(zp - z) + 0.04, 6), mP); arm.rotation.x = Math.PI / 2; arm.position.set(lx, yA, (zp + z) / 2); g.add(arm);
    const hookM = msh(new THREE.CylinderGeometry(0.008 * e, 0.008 * e, 0.16 * e, 6), mP); hookM.position.set(lx, y + 0.475 * e, z); g.add(hookM);
    return f; });
  const anchors: Record<string, THREE.Vector3> = { bow: new THREE.Vector3(L / 2, yTop(1), 0), stern: new THREE.Vector3(-L / 2, yTop(0), 0) };
  const update = (t: number, sun: THREE.Vector3, sunCol: THREE.Color, cam: THREE.Camera) => { sails.forEach((v) => v.update(t, sun, sunCol, cam, 0.35)); };
  return { g, deck: deckNode, o, sails, lanterns, halfBeam, anchors, update, sides };
};
```
</file>

<file path="examples/pirate_ship/world.ts">
```typescript
// Pirate ship example · THE WORLD: sea + three lights + the sloop with a few deck props + ink lines. Metres.
//   const W = mountWorld(scene, gl);   await W.load();            (inside delayRender: skies and textures)
//   every frame:  W.float(F);  …place the camera on the ship…;  const e = W.update(F, cam, { a: "afternoon" });  W.siteLight(W.chars, e);
// W.chars is a group at the deck, scaled to D_SCALE: the characters (in D) go there and pitch and roll with the ship.
import * as THREE from "three";
import { staticFile } from "remotion";
import { Sea } from "../../kit/sea";
import { inkOutline, INK } from "../../kit/ink";
import { texBase, texturesReady } from "../../kit/materials";
import { Ropes, ropeMat, ropeTime } from "../../kit/rope";
import { applySiteLight, type Lamp } from "../../kit/character/paint";
import { mountLights, skyUrls, type Hour, type Lights } from "./lights";
import { buildShip, SLOOP } from "./ship";
import { deckBarrel } from "./props";
import { BARREL, D_SCALE } from "./layout";

export type HourMix = { a: Hour; b?: Hour; k?: number };
export type World = ReturnType<typeof mountWorld>;

export const mountWorld = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  texBase(staticFile("tex/"));
  gl.toneMapping = THREE.NeutralToneMapping;   // Neutral: painted colours come out as painted (ACES dulls and greys them)
  gl.toneMappingExposure = 1.0; gl.localClippingEnabled = true;
  const root = new THREE.Group(), L: Lights = mountLights(scene, gl), sea = new Sea(root);
  const ship = buildShip(SLOOP); root.add(ship.g); ship.sides.forEach((m) => { m.castShadow = false; });   // a grazing sun would cover the whole deck in the hull's shadow

  // deck props (local to the deck: y = 0 is the planking). 3-5 props with character in the foreground of every frame.
  const C = ship.deck;
  const barrel = deckBarrel(); barrel.position.set(BARREL.at[0], 0, BARREL.at[1]); barrel.rotation.y = 0.4; C.add(barrel);
  const small = deckBarrel(0.75, "#b97a38"); small.position.set(3.15, 0, -1.55); small.rotation.y = -2.0; C.add(small);
  const R = new Ropes(); R.coil([2.85, 0, 0.8], 0.42, 7, 0.02); R.coil([-2.2, 0, 1.0], 0.36, 6, 0.018); C.add(R.mesh(ropeMat("#c9a46a")));
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = true; });
  // ink line on the set: thick up close, thin far away (kit/ink.ts)
  inkOutline(ship.g, { width: 0.02, min: 3.2, max: 7 });
  scene.add(root);
  // the characters' group: hangs from the deck, 1 unit = 1 D
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); C.add(chars);

  /** foam capsule along the hull, in world x/z (the sea draws churned water there) */
  const hullFoam = () => { const a = new THREE.Vector3(-SLOOP.length / 2, 0, 0).applyMatrix4(ship.g.matrixWorld), b = new THREE.Vector3((SLOOP.length / 2) * 0.92, 0, 0).applyMatrix4(ship.g.matrixWorld);
    return { a: [a.x, a.z] as [number, number], b: [b.x, b.z] as [number, number], r: SLOOP.beam * 0.42 }; };
  const nightOf = (h: HourMix) => (h.a === "night" ? 1 - (h.k ?? 0) : 0) + (h.b === "night" ? (h.k ?? 0) : 0);

  return { root, L, sea, ship, chars, barrel,
    load: async () => { await L.load(skyUrls(staticFile)); await texturesReady(); },
    /** 1) the ship rides the waves at frame F (call it BEFORE placing a camera that is mounted on the ship) */
    float: (F: number) => {
      const t = 3 + F / 30, f = sea.floatHull(0, 0, 0, SLOOP.length, SLOOP.beam, t);
      ship.g.position.set(0, f.y - 0.05, 0); ship.g.rotation.set(f.rx, 0, f.rz, "YXZ"); root.updateMatrixWorld(true);
    },
    /** 2) everything that depends on the camera and the light: shadow frame, sea, sails, lanterns, ink colour. Returns the light mix (e.character for the characters) */
    update: (F: number, cam: THREE.PerspectiveCamera, h: HourMix) => {
      const t = 3 + F / 30, e = L.blend(h.a, h.b ?? h.a, h.k ?? 0), kN = nightOf(h);
      L.light.fit(cam, 26, 14); scene.userData.camera = cam;
      sea.foam = [hullFoam()];
      sea.update(t, cam, { ...e.sea, sun: e.sun, sunCol: e.sunCol });
      ship.update(t, e.sun, e.sunCol, cam); ropeTime.value = t;
      ship.lanterns.forEach((l) => l.light(kN));
      INK.color.set("#24120a").lerp(new THREE.Color("#070b1e"), kN);
      return { ...e, night: kN };
    },
    /** site light on a group of characters (scaled by D_SCALE): colour of the lit and shaded sides, and the 2 nearest lit lanterns, in D */
    siteLight: (group: THREE.Object3D, e: { character: { color: string; ambient: string }; night: number }) => {
      const lamps: Lamp[] = e.night < 0.01 ? [] : ship.lanterns.map((l) => { const p = group.worldToLocal(l.getWorldPosition(new THREE.Vector3()));
        return { pos: [p.x, p.y, p.z] as [number, number, number], color: "#ffb050", strength: 1.2 * e.night, reach: 4 / D_SCALE, d: p.length() }; })
        .sort((a, b) => a.d - b.d).slice(0, 2).map(({ d: _d, ...q }) => q);
      applySiteLight(group, { color: e.character.color, ambient: e.character.ambient, lamps });
    },
  };
};
```
</file>

================================================================================
# SECTION: METADATA & LICENSES
================================================================================

<file path="CHANGELOG.md">
```markdown
# Changelog

## 1.1 (2026-12-13)
Fixes reported by a viewer of the demo video. Thank you.

- **Contact checker no longer passes when nothing is checked.** An empty spec, or a check whose frame span is empty, now FAILS.
- **A floating foot now FAILS.** A foot declared planted must be on the ground for the whole span (or at least `minOnGround` of it, for walks). Before, a foot that never touched the ground passed, because only the frames on the ground were measured. The report now also prints the highest lift.
- **The head is checked too.** The example measures each character as two capsules, torso and head; the head is wider than the torso (head radius + ink ring), so a head that pokes into something is caught. New helper `airTo(surface, center, r)` for a head near a seat back, a beam or a door frame.
- **The stricter checker found a real flaw in the example:** the captain's relaxed foot hovered up to 2.9 cm above the deck. The free foot now rests exactly on its toe, and the check measures the toe tip.
- **Docs now say what the shadows really are:** soft blob contact shadows, not silhouette shadows.
- **README "Honest limits"** now lists what is not in the kit: no production layer (shot list, transitions, beats, captions), no interiors, city or crowd sets.

## 1.0 (2026-12-12)
First release.
```
</file>

<file path="LICENSE">
```
MIT License

Copyright (c) 2026 the cartoon-shorts-kit authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
</file>

<file path="LICENSE-mr-omi">
```
MIT License

Copyright (c) 2026 Mr omi

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files
(the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify,
merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR
IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
</file>

<file path="NOTICE.md">
```markdown
# Notice and credits

## Where this kit comes from
This kit started from **Claude Animated Shorts** (`claude-animated-shorts`, skill folder `cartoon-3d-short`) by **Mr omi**,
the free MIT-licensed skill from the video "How to Make Viral Animated Shorts Using Claude (Full Workflow)".
The first version of this kit was built from it, and the overall idea (three.js inside Remotion, 2D characters in a 3D world,
a skill that walks Claude through the pipeline) is his. Thank you, Mr omi.

His licence is included unchanged in [`LICENSE-mr-omi`](LICENSE-mr-omi) (MIT, Copyright (c) 2026 Mr omi).
Everything written for this kit since then is under our own MIT licence in [`LICENSE`](LICENSE)
(Copyright (c) 2026 the cartoon-shorts-kit authors).

What changed since that starting point: the character system (`kit/character/`: skeleton with IK and planted feet,
clothes on a cylinder, face shade that follows the light, staged face changes), the painted set toolkit (`kit/`),
the pirate ship example, the checkers and the audio tools were written from scratch afterwards.
The audio tools in `audio/` are our own and are not derived from his sound code.

## Third-party assets (not included: downloaded by `scripts/fetch_assets.mjs`)
All from **Poly Haven** (https://polyhaven.com), licence **CC0** (public domain, no attribution required; credited anyway).
The script downloads them from Poly Haven's own file server, `https://dl.polyhaven.org/file/ph-assets/`, and from nowhere else:

| Asset | Poly Haven page | Saved as |
|---|---|---|
| Rough Linen (texture: diffuse, normal GL, roughness, 1k) | https://polyhaven.com/a/rough_linen | `public/tex/rough_linen_{col,nor,rough}_1k.jpg` |
| Kloppenheim 06 (Pure Sky) (HDRI, 2k) | https://polyhaven.com/a/kloppenheim_06_puresky | `public/sky/kloppenheim_06_puresky_2k.hdr` |
| Rogland Moonlit Night (HDRI, 2k) | https://polyhaven.com/a/rogland_moonlit_night | `public/sky/rogland_moonlit_night_2k.hdr` |
| Spruit Sunrise (HDRI, 2k) | https://polyhaven.com/a/spruit_sunrise | `public/sky/spruit_sunrise_2k.hdr` |

## Software the kit uses (installed by `npm install`, not included)
- **Remotion** (https://www.remotion.dev): has its **own licence**. It is free for individuals and small companies; larger
  companies need a paid company licence. Read https://www.remotion.dev/license before you use it commercially.
- **three.js** (MIT), **React** and **React DOM** (MIT), **@react-three/fiber** (MIT), **TypeScript** (Apache-2.0), **esbuild** (MIT).
- Python tools use **numpy** and **scipy** (BSD), **Pillow** (MIT-CMU), optionally **soundfile** (BSD) and **faster-whisper** (MIT),
  and the **ffmpeg** command line (LGPL/GPL, installed by you).

## Downloaded automatically by the software above (not included)
- **Chrome Headless Shell**: on the first render Remotion downloads it once (about 125 MB on Windows) from Google's official
  Chrome for Testing server (`storage.googleapis.com/chrome-for-testing-public`) into `node_modules/.remotion/`.
  Chromium licence (BSD-style); the licence file comes inside the download (`LICENSE.headless_shell`).
- **Whisper speech model** (only if you use `audio/voice_prep.py` without your own word timings): faster-whisper downloads
  it on first use from Hugging Face (Systran's faster-whisper conversions of OpenAI Whisper, MIT).

## Optional font (not included)
- `references/sound_and_subtitles.md` suggests **Montserrat ExtraBold** for subtitles (SIL Open Font Licence, Google Fonts).
  The example does not need it: it uses the system fonts Arial Black / Arial.

## The one image in the kit
`docs/example_still.jpg` is frame 120 of the example, rendered by the kit itself (MIT, like the code). Its sky is the
Poly Haven HDRI above (CC0).

## What is NOT in the kit
- No voices, no sound effects and no music: bring your own (your voice or a voice tool you have the rights to use; a CC0 sound library).
- No frames, images or audio from any other channel. Characters, stories and designs in the example are invented.
```
</file>
