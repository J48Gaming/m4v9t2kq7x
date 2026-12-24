# Song scenes for J's CD Log site
A strip above his CD shelf normally shows a mountain meadow. While one of his favourite songs plays, the WHOLE strip becomes a scene made only for that song. You draw some of these on canvas.

Write `/tmp/s/sc/<yourfile>.js`. One entry per song:
  SC["<id>"] = { cd: "<cd id>", song: /^title start/i, back(g, W, H, u, k) {...}, move(g, W, H, u, k, t, p) {...} };
- `back` paints everything that holds still, once (fine up to about 60 ms). It must cover the full W x H. `move` draws only what moves, on a transparent canvas ON TOP of back, 30 times a second (aim under 1.5 ms: no blur or shadow filters, few gradients per call, no huge loops; prebuild sprites once on small canvases if needed).
- `t` = seconds. `p` = how far the song is, 0 to 1: let the scene CHANGE over the song when the idea allows it. Everything must be a pure function of t and p (no stored random state). Alpha never below 0 or above 1.
- Size: phone W 390, H 182, u 1. Wide screen W up to 1240, H 248, u 1.42. Multiply lengths by u, spread or repeat things across W so the wide one is not empty in the middle or stretched. The top k.top px (58 on a phone) sits behind the search bar and fades out: only sky or darkness there. The last 11 px at the bottom fade too. So the picture that counts is y from about 66 to 172 on a phone: a WIDE, LOW panorama.
- k: `k.col("#rrggbb", alpha)`, `k.mix(hexA, hexB, m, alpha)`, `k.rng(seed)` gives a repeatable random function, `k.glow(g, x, y, r, hex, a)` soft added light, `k.sky(g, W, H, [[0, color], ...])`, `k.beat(t, bpm)` gives { n, f, hit }, `k.cl`, `k.ease`, `k.top`.

## The bar (J is picky, and said earlier objects were ugly when they did not belong together)
- ONE place, one light source, one mood, 3 to 5 main colours. Every object belongs in that place, at the right size, standing on something, lit from the same side, with a contact shadow. Nothing floating without a reason, no collage of symbols.
- Depth: far, middle, near layers with air between them; a darker near edge to frame it. A clear focal point about a third in from one side. Refined flat illustration, like a film still from a beautiful animated short. Rich detail at 1 to 2 px, clean silhouettes, no outlines round everything.
- Movement that breathes: 3 to 6 things move, at different speeds, some on the beat where it suits the song. Nothing flashing hard or strobing (never more than 2 big brightness changes a second).
- ORIGINAL scenes. Refer to the song's subject, mood, or the setting of its video in your own way. NEVER redraw an album cover, logo, mascot, film or game character, or a real person. People only as tiny faceless silhouettes, or none. No text or lettering. No lyrics anywhere, also not in comments. No gore, no one harming themselves or falling.
- Put helpers inside a { } block so names do not clash. ASCII only. Aim under 7,000 characters per scene.

## Check
`python3 /tmp/s/sc/bench.py <yourfile>.js <yourfile>.png`, then LOOK at the picture with Read. Judge it like an art director: does it read in one second, is it beautiful, does everything belong? Redo the weakest scene. Look at least 3 times. The machine has 2 cores shared by several of you, so keep it to about 5 runs.
Touch no other files, do not push, no web needed. Report in under 90 words: file, scenes, the bench lines, errors line, the weakest scene and why.

## One scene each
You draw ONE scene, in `/tmp/s/sc/<id>.js`, preview `/tmp/s/sc/<id>.png`. About twenty of you run at once on a 2-core machine: a bench run can take a minute, so use it 3 times, 4 at most, and give it a 3 minute timeout. Put all your effort into making this one picture beautiful. Report in under 60 words.

## Finishing round
Earlier drafts exist; most are already beautiful. Edit the existing file in place, keep what works, change only what makes it clearly better, and never leave the file broken (run `node --check` after each edit). A copy of the draft is in /tmp/s/sc_backup. Look at the present picture first. Use the bench at most 3 times (3 minute timeout; the machine is shared). Time limit about 5 minutes.
Check these for your scene: reads in one second at phone size; looks right on the wide screen too (nothing stretched, repeated oddly, or empty); every object stands on something and is lit from one side; movement is smooth and still correct at any t and any p from 0 to 1, also when p jumps; alpha stays in 0..1; `move` is not heavy (time it with node or the bench; if it is over 1.5 ms when the machine is quiet, cache things on small canvases); no text or lettering, no logos, no recognisable character or person; no lyrics.
