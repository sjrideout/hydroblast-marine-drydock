#!/bin/sh
# Rebuilds a boat and its trailer. Needs Blender, and npm install. Usage: tools/boat/build.sh <scratch folder> <boat: bay_boat, powerboat, runabout, jetski> [boat|trailer]
set -e
cd "$(dirname "$0")/../.."; T=$1; B=$2; M=public/assets/models
for w in ${3:-boat trailer}; do
  [ $w = boat ] && { px=2048; out=$M/boats/$B.glb; } || { px=1024; out=$M/props/${B}_trailer.glb; }
  [ -n "$PAINT_ONLY" ] || blender -b -P tools/boat/build.py -- $T/$B.$w $B $w $px ${AO:-24} | grep -E 'TRIS|HIDDEN|ISLANDS|REACH|BY PART|Error|error|line' 
  blender -b -P tools/boat/paint.py -- $T/$B.$w $B | grep -E 'Error|error|line' || true
  node tools/boat/pack.mjs $T/$B.$w $out $px
done
