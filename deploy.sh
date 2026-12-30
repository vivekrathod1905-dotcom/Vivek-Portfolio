#!/bin/sh
# Build the site and publish it to the gh-pages branch, which GitHub Pages serves.
set -e
cd "$(dirname "$0")"
PAGES=1 npx next build
find out -name .DS_Store -delete
touch out/.nojekyll # without it GitHub Pages hides the _next folder
export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/pages-index"
rm -f "$GIT_INDEX_FILE"
git --work-tree=out add -A -f .
git push -f origin "$(git commit-tree "$(git write-tree)" -m "Deploy site"):refs/heads/gh-pages"
rm -f "$GIT_INDEX_FILE"
