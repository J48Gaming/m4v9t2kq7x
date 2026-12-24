#!/bin/bash
# Puts the CD Log build tools where they expect to be. Usage: bash setup.sh   (after cloning the repo in full to /home/claude/m4v9t2kq7x)
set -e; D="$(cd "$(dirname "$0")" && pwd)"; R=/home/claude/m4v9t2kq7x
[ -d "$R/.git" ] || { echo "clone the repo to $R first (full clone, not shallow)"; exit 1; }
[ "$(git -C $R rev-parse --is-shallow-repository)" = true ] && git -C $R fetch -q --unshallow origin
mkdir -p /tmp/s /home/claude/cdlog /tmp/guess; cp -r "$D/s/." /tmp/s/; cp "$D/tests/test39.py" /home/claude/cdlog/; cp "$D/tests/treq.py" "$D/tests/stop.py" /tmp/; cp "$D/tests/guess/tm.py" /tmp/guess/
echo "ready: edit /tmp/s/src, /tmp/s/props or /tmp/s/sc, then run: bash /tmp/s/chk.sh"
