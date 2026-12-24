# CD Log build tools
Not part of the live site. The landscape and the song scenes in index.html / scenes.js are ASSEMBLED from the parts here, never edited in place.

    git clone https://github.com/J48Gaming/m4v9t2kq7x /home/claude/m4v9t2kq7x        # full clone, not shallow
    git clone -b toolkit --single-branch https://github.com/J48Gaming/m4v9t2kq7x /tmp/toolkit
    bash /tmp/toolkit/setup.sh

- s/src: landscape code (css, mid, tail). s/props: small objects. s/sc: one file per song scene. s/sc_parked: finished scenes that are not used.
- s/keep.py: which objects appear and how big. s/apply.py + s/chk.sh: assemble into the repo and check the syntax.
- s/stress.py, s/sctest.py, s/func25.py, tests/*: tests (Chrome at /usr/bin/google-chrome, playwright for python). s/film.py: video of the scenes. s/realsc.py: every scene in the real page.
- After changing anything here, copy it back into this branch and push, or the next chat will rebuild the old version.
- This repo is public: no keys, no health data, no lyrics.
