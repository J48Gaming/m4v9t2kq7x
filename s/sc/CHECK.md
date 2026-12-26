# Second pass: you are the fresh eye on ONE finished scene
Read /tmp/s/sc/BRIEF.md, /tmp/s/sc/ROUND2.md and your line in /tmp/s/sc/CONCEPTS.md. The scene is already good: keep its idea and look, make it clearly better, never leave the file broken. Make your own copy of the draft in /tmp/chk_<id>/ first. The whole picture shows on the page except the first 24 px (times u) and last 11, so the top part must look good too. Edit only your own file; no git, no messages to anyone, no subagents. The song facts were already checked, no web needed.
1. Look at /tmp/prev/<id>.png with Read, then make your own close-up crops (phone 390x182 u 1 at p 0, .15, .3, .5, .7, .85, 1; wide 1240x248 u 1.42) and look for flaws like an art director: odd anatomy, floating or clipped objects, missing contact shadows, wrong light, clumps, empty or repeated wide areas, banding, hard seams.
2. Motion: compare frames 1/30 s apart at several t and p, and step p in 400 steps: nothing may pop, jump or flicker. t can be any number (it does not start with the song), large values included; p may jump. Pure function of t and p.
3. Code: no lyrics or lettering, no logos or known characters, alpha 0..1, ASCII only, caches rebuilt on W, H or u change and bounded, no errors for W 320, 390, 820, 1240. Sprites must stay sharp when the host canvas scale is 1, 2 or 3.
4. Speed with t AND p both advancing (as on the real page, p moves about .0001 per frame): median move under 1.5 ms on both sizes; no frame rebuilding big caches again and again. back under about 60 ms.
Put pictures in /tmp/prev/<id>-2.png and temporary scripts in /tmp/chk_<id>/. Finish with node --check and one bench run. Report under 80 words: what you fixed, numbers, errors, anything still weak.
Be economical: about 10 tool calls, and look at no more than 4 pictures in all. Several agents share 4 cores; bench timings while others run are high, trust your own median.
# Known weak points, by scene
smooth-operator: plane leaves left early, middle is empty apron around p .7; keep the plane part of the picture longer; wide move a bit slow
jezebel: hard beam stripes over the dark ceiling look like bars, make sun shafts soft and believable; finer folds in the gown
teen-spirit: people stand in rows with similar poses; natural crowd depth and jumping; far right sparse on wide
come-as-you-are: wide move about 3 ms on the bench; a grand piano is used in other scenes, consider an old sofa or gramophone table instead
master-of-puppets: strings must always meet the hands, heads and knees they pull; heavier, more powerful beat-locked pulls
comfortably-numb: the cloud patches that open the wall look like puffy strips, make the melt more wondrous and natural
run-like-hell: around p .65 the orange road patch beside grey meadow is a hard mismatch; gait and shadow; one searchlight seems to come from the lamp
umbrella: start, middle and end look alike, make the storm heavier and the end warmer; passers-by too close behind the couple; wide back 111 ms
dont-stop-music: late crowd is a clump with tiny heads, fewer and better dancers with room between; the shop goes nearly dead dark
brothers-in-arms: wide back 92 ms and one 130 ms hitch mid-song; the seated figures are blobs, make clear silhouettes
money-for-nothing: workers sometimes half off the edge; at the end the TV wall should be one glorious flowing picture that lights the shop
oops: astronauts dance a little stiffly; add life late in the song
starlight: far right of the wide view is empty; the light beam is a hard line, soften it
supermassive: the astronomer is tiny and unclear; check the disc's far edge for sharp corners
wind-of-change: sky muted around p .68; people stand in a row; check motion for pops
rock-my-world: couples overlap at some turns; globe shadow shapes on the floor look like cut-outs, soften; check motion
higher: back 118 / 254 ms, bring it well down; p .35 to .42 is only cloud
bohemian: the lightning bolts are cartoonish and equal, make them beautiful stage pieces; sets overlap mid-melt
dream-on: passing ships overlap the model; dim rocking chair on wide; check motion
yellow: wide back 96 ms; cold first move 3 ms
feel-good: wide view busy late in the song, calm it and keep the focal roof clear
city-of-stars: far right of the wide view is empty; figures meeting must read clearly
boulevard: rising sun lost in the glow; the walker should stay a clear focal point
black: leaves on the floor are simple diamonds; the dark end should keep depth and beauty; check motion for pops
feel-it-coming: figures small on the phone; the eclipse disc overlay is visible as a lilac cut before it covers, make it realistic
veronica: lemon bough covers the left window; more life in the middle of the song
ashes-blood: far right of the wide view; keep the banners plain
let-it-happen: ribbon faint around p .2; let the hall itself ripple a little more at the climax
plug-in-baby: right wing's plants repeat evenly on wide
arms-wide-open: walkers dark on dark at the start; bench wide move 5 ms, find out why
american-idiot: outer houses alike is intended, but vary small things; the crowd stands in a row
starboy: loungers barely read; bottom right rocks show stray light dots
paint-blue: at p .93 the full blue is flat, keep contrast, depth and pink accents; one 0.1 s build hitch
dont-stop-me-now: cars must follow the track exactly and evenly also in tight dips; check motion at speed
somebody-to-love: finale windows look uniform; wide frames heavy
killer-queen: chandelier very close to the top glass on wide
bites-the-dust: check ball speed, perspective and pin falls frame by frame
less-i-know: wide move 3.3 ms, find out why; paint bands should flow, not lie as flat strips
new-person: right tree crown clumpy mid-swap on wide
breathe-deeper: ray at the top overlaps a fishing line shape, make it read; bubbles faint late
borderline: dancers stand in an even row with alike poses; deck right of the pool plain at night
is-it-true: far right houses plain on wide; check motion for flicker
one-more-hour: storm part flat on wide; blurred crowd should read as people
dracula: guests swap between two poses; check motion
loser: the player's silhouette is plain and dark on dark; the end is very dark
Never leave extra files in /tmp/s/sc; put test scripts and pictures in /tmp/prev. bench.py belongs here.
