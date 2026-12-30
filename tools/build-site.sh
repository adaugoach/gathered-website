#!/usr/bin/env bash
# =========================================================
#   GATHERED · build-site.sh
#   Render runs this before publishing (its "Build Command").
#   It copies ONLY the website into a folder called public/,
#   so PLAN.md, the brief, tools/ and the original photos
#   are never published. Render then serves public/.
#
#   If you add a new file the pages need (a new page, a new
#   folder of images), add it to the lists below.
# =========================================================
set -e

rm -rf public
mkdir -p public/images

# The five pages, the styles, the scripts and the tab icon
cp index.html about.html events.html membership.html get-involved.html public/
cp gathered.css gathered.js data.js favicon.svg public/

# Only the web copies of the photos (made by make-web-photos.ps1)
cp -r images/web public/images/web

echo "Built public/ for Render."
