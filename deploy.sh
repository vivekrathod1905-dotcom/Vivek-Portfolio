#!/bin/sh
# Build the site and publish it to the gh-pages branch, which GitHub Pages serves.
# Does this for every repo in `git remote`: the repo's name is part of the address, so each one gets its own build.
# Not for the one called `vercel`: Vercel builds that itself when main is pushed to it.
set -e
cd "$(dirname "$0")"
index="$(git rev-parse --absolute-git-dir)/pages-index"
for remote in $(git remote | grep -vx vercel); do
  url="$(git remote get-url "$remote")"
  PAGES="$(basename "$url" .git)" npx next build
  find out -name .DS_Store -delete
  touch out/.nojekyll # without it GitHub Pages hides the _next folder
  rm -f "$index"
  GIT_INDEX_FILE="$index" git --work-tree=out add -A -f .
  commit="$(git commit-tree "$(GIT_INDEX_FILE="$index" git write-tree)" -m "Deploy site")"
  rm -f "$index"
  # each repo has its own GitHub account: use that one, whichever is active in gh
  GH_TOKEN="$(gh auth token -u "$(basename "$(dirname "$url")")" 2>/dev/null || true)" \
    git push -f "$remote" "$commit:refs/heads/gh-pages"
done
