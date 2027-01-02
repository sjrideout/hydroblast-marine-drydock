#!/bin/sh
# Rebuilds the first job's boat and trailer. Needs Blender, and npm install. Usage: tools/boat/build.sh <scratch folder> [boat|trailer]
set -e
cd "$(dirname "$0")/../.."; T=$1; M=public/assets/models
NAME=tools/boat/name.png
for w in ${2:-boat trailer}; do
  [ $w = boat ] && { px=2048; out=$M/boats/bay_boat.glb; } || { px=1024; out=$M/props/bay_boat_trailer.glb; }
  [ -n "$PAINT_ONLY" ] || blender -b -P tools/boat/build.py -- $T/$w $w $px ${AO:-24} | grep -E 'TRIS|HIDDEN|ISLANDS|REACH|BY PART|Error|error' 
  blender -b -P tools/boat/paint.py -- $T/$w $NAME | grep -E 'Error|error|line' || true
  node tools/boat/pack.mjs $T/$w $out $px
done
