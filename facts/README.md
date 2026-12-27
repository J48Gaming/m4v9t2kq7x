# Song facts
How facts/<cd id>.json on main are made. Copy this folder to /tmp/f. /tmp/cds.json is the CDS list from index.html.
1. One agent per 2 to 4 CDs follows BRIEF.md: pages to /tmp/f/txt, facts with proof to /tmp/f/work/<id>.json.
2. A different agent follows CHECK.md and creates <id>.ok.
3. `python3 build.py <repo>` writes facts/*.json for every .ok file, without the proof quotes.
4. `python3 ui.py` tests the Facts tab and the end-of-CD fact with fake data.
The work files with the proofs are in the project's files, folder facts-work. They stay out of the repo, and so do the page texts: they can hold lyrics.
Firecrawl's daily credits last for about 25 CDs.
