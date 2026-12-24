# Motion and look guide (all builders). J: "make the animations look good, take inspiration from online"
Learned from Chrome's physics-easing guide, Josh Comeau on linear(), Bostock's bar chart race, ggextreme's notes on ranks, canvas firework pens, and CD / foil sheen pens. Use the ideas; write your own code, copy nobody's code or artwork.

## Feel
- Things have weight. Big and heavy starts slowly and settles; small and light is quick. Nothing moves at a constant speed except spinning and time itself.
- Three beats: a hint of anticipation (60 to 120 ms the other way), the action, then follow-through (one small overshoot, parts that trail by 30 to 60 ms).
- Travel in arcs, not straight lines. Things turn a little as they fly. Shadows follow: far and soft when lifted, tight when landed.
- Stagger groups by 20 to 40 ms from where the finger was. Vary size, angle and delay a little so nothing looks stamped.
- One star per moment. Everything else holds still or dims slightly. Leaving is about 70% of the time of arriving.
- Everyday actions (tap, log): felt within 100 ms, over within 900 ms. Rare moments (New Year, plastic, spider) may take 2 s or more.
- Interruptible: a second tap continues from the current position, never jumps back.

## Springs (Safari 17.2+). Always give the fallback line first
transition-timing-function: cubic-bezier(.2,.9,.3,1.15); then transition-timing-function: var(--x);
--sp-soft: linear(0, 0.0175, 0.0633, 0.128, 0.205, 0.288, 0.373, 0.457, 0.537, 0.611, 0.678, 0.739, 0.792, 0.838, 0.878, 0.911, 0.938, 0.96, 0.978, 0.992, 1, 1.01, 1.01, 1.02, 1.02, 1.02, 1.02, 1.02, 1.02, 1.02, 1.02, 1.01, 1.01, 1.01, 1.01, 1.01, 1.01, 1, 1, 1, 1);  /* use with 720 ms */
--sp-pop: linear(0, 0.0404, 0.143, 0.284, 0.442, 0.599, 0.745, 0.871, 0.972, 1.05, 1.1, 1.13, 1.14, 1.14, 1.13, 1.11, 1.09, 1.06, 1.04, 1.02, 1.01, 0.996, 0.988, 0.983, 0.98, 0.98, 0.981, 0.984, 0.987, 0.99, 0.993, 0.996, 0.998, 1, 1, 1, 1, 1, 1, 1, 1);  /* use with 745 ms */
--sp-drop: linear(0, 0.0604, 0.213, 0.414, 0.629, 0.829, 0.995, 1.12, 1.19, 1.23, 1.22, 1.2, 1.16, 1.11, 1.06, 1.02, 0.984, 0.962, 0.95, 0.947, 0.951, 0.96, 0.971, 0.982, 0.992, 1, 1.01, 1.01, 1.01, 1.01, 1.01, 1.01, 1.01, 1, 1, 0.999, 0.998, 0.997, 0.997, 0.997, 1);  /* use with 1040 ms */
Define them only inside your own block and only if missing. For motion that can be interrupted use a tiny JS spring step (k, c, velocity) in requestAnimationFrame.

## Materials
- CD: the printed photo turns; the LIGHT does not. Keep sheen, highlights and shadow in a still layer above the turning print: two opposite soft white wedges plus a faint rainbow conic sweep (soft-light or screen, 20 to 35%), very fine ring grooves, clear plastic hub, thin bright rim, 1 px dark edge. Sheen shifts slowly with tilt or scroll.
- Shrink wrap: a few sharp thin white streaks and soft folds near the corners, not an overall haze. A tear has a jagged edge that curls and catches light.
- Snow, sand: a soft irregular top edge, bluish (or warm) shade underneath, a few sparkles; it breaks into clumps, then powder.
- Webs, threads: hang and sag; when cut they snap back first, then drift down.
- Spider: moves in bursts with pauses, legs in alternating groups, body lags the legs, thread sways after it stops.
- Night: warm pool of light around the playing cover, light falls off with distance, never flat grey over everything.
- Fireworks (canvas): rocket slows as it climbs, a 1-frame flash, burst with drag (velocity x 0.96 to 0.975 per frame) then gravity, white-hot core cooling to the colour, trails by fading the last frame, a few crackles at the end, uneven timing with a finale. Additive blending. Cap particles, devicePixelRatio max 2.

## Data scenes
- Race: keyframes per day interpolated for values, but RANK rests and then swaps in one short eased move; labels count with the bar; the scale grows smoothly; hold 1.5 s on the final frame.
- Numbers count up with ease-out and tabular figures. Reveal one thing at a time.
- Type: one huge thing, one small thing, lots of empty space. No gradients behind text just for decoration, no glow on everything, no rounded card in a card.

## Check like a designer
Step the clock and save 8 to 10 frames of each animation as one contact sheet, look at it, and fix the weakest frame. Ask: does it look physical, does it look cheap anywhere, would he want to show it to a friend? Do this twice. Keep performance rules: transform and opacity only (canvas for many particles), nothing running off screen, reduced motion gets a simple fade.
