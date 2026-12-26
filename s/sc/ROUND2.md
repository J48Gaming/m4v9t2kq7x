# Twelve new scenes (26 Dec). Read BRIEF.md first, then this
Machine: 4 cores, 12 agents at once. Bench with a 3 minute timeout, about 4 runs. Put previews in /tmp/prev/<id>.png. Do not use subagents, do not message anyone, do not use git, touch only your own file.
Look at /tmp/prev/posthumous.png and /tmp/prev/instant-crush.png with Read first: that is the quality J loved. Skim /tmp/s/sc/posthumous.js to see how it caches sprites. Match that richness; 15 to 25 KB of code is normal and allowed (ignore the 7,000 characters).
Facts about the song come from a real source: before drawing, scrape its English Wikipedia article once (Firecrawl firecrawl_scrape, onlyMainContent). If it has no own article, or Firecrawl fails, use the album's article or skip it. Never fetch, quote or write lyrics. If the source contradicts the picture idea, adapt the idea and say so.
All twelve must look different from each other and from the existing 18, so keep to your own place, light and colours.
The scene must CHANGE clearly between p .04, .5 and .93, but smoothly at every p in between, and stay handsome at every one.
In the wide view the focal point stays natural size and the place continues to both sides.
Sprites cached in module variables must be rebuilt when W, H or u change (key on them): the page can be resized, and `move` can be drawn at another pixel scale than `back`.
