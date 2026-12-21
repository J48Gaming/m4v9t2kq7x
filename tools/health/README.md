# CD Log x Apple Health (code only)

Turns an Apple Health export plus the CD Log into a private, Wrapped-style page: CDs played awake vs asleep,
how fast each CD puts J to sleep, heart rate per CD / genre / track against the same time of day without music,
room loudness per CD (Apple Watch noise), and nights with a CD at bedtime vs without.

    python3 health.py export.zip plays.json ../../index.html --from 2026-12-01 --to 2027-01-01 --out report.json
    python3 render.py report.json report.html

**Never commit health data or reports here: this repo is public.** Run it in a private workspace and send the page privately.
