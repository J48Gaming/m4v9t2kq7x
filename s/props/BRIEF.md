# Props for the landscape on J's CD Log site
A small night/day landscape sits above his CD shelf. While a CD plays, ONE small object that refers to that album appears in the scene. You draw some of them on canvas.

Write `/tmp/s/props/<yourfile>.js`, one entry per id:
  P["cd-id"] = (g, k, t) => { ... };           // stands on the ground: origin = middle of its base, y goes UP as negative. Box: x -22..22, y -40..2
  P["cd-id"].sky = true;                        // for things in the air: origin = the middle. Box: x -26..26, y -15..15
- `t` is seconds, for gentle motion (sway, flicker, turn, drift). Called about 20 times a second: keep it cheap (under about 0.15 ms, no filters, no shadowBlur, no big loops, no allocation of images). Motion must be a pure function of t (no stored state, no Math.random; use sin of t and fixed numbers). Never let globalAlpha or an alpha go below 0 or above 1. Leave g as you found it (save/restore; the caller also wraps you).
- Colours: `k.T("#rrggbb", far?, alpha?)` gives a colour lit for the time of day (far 0 to .6 = hazier). `k.lit("#rrggbb", alpha?)` shines by itself (lamps, fire, screens). `k.glow(x, y, radius, "#rrggbb", alpha)` is a soft light. `k.night` 0..1, `k.snow` 0..1 (a little snow on top of things when > .3 is a nice touch where easy).
- Look: refined flat illustration, like a good picture book. 3 to 5 tones per object, light from the upper left, clear silhouette, small believable details at 1 px. It is seen at about 40 px, so the SHAPE must read at once. Not clip art, no outlines round everything, no text or lettering, no smiley faces. Look at demo.js for the format.
- ORIGINAL objects only: refer to a theme, a song subject or the mood, with a generic real-world object. NEVER redraw the album's cover, a logo, a mascot, a film or cartoon character, or a real person. If a suggested idea is too close to a cover, choose another.
- Check: `python3 /tmp/s/props/bench.py <yourfile>.js <yourfile>.png` (day, night with snow, light mode per prop), then LOOK at the png with Read and improve the weakest ones. Do this two or three times. Must print an empty error list.
- Code style: compact, one function per prop, short comment with what it refers to. ASCII only. Under 900 characters each if possible.
- Do not touch any other file, do not push, no web needed. Finish in about 7 minutes. Report in under 80 words: file, count, the bench line, any prop you are not happy with.

## Second round (songs): extra rules
- Song details are SMALL: box about 16 x 20 px unless said otherwise, quiet at on = 0, awake (glow, motion) at on = 1: P["song-..."] = (g, k, t, on) => {...}. bench.py draws on = undefined; test on = 1 with a wrapped copy.
- The object must point to what the song or album is really ABOUT, or to something famous in it, so that a fan smiles. Not just a pun on the title.
- The machine is busy: render the bench at most 3 times. Finish in 5 minutes.

## Third round (objects for his favourite songs)
- Full-size objects, FIRST round's box and format (ground -22..22 x -40..2, or .sky = true in -26..26 x -15..15). They take turns with the album objects and come in when that very song plays.
- Id: "fav-<short name>". After each drawing add one line: P["fav-..."].cd = "<cd id>"; P["fav-..."].song = /^start of the title/i;
- Give each one a CLEAR, always-running gentle motion (he wants the scenery more alive), a pure function of t.
- Put your helpers in a { } block so names do not clash. Bench at most 3 times, look at the picture, fix the weakest. 5 minutes.
