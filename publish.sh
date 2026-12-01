#!/usr/bin/env bash
set -euo pipefail

REPO="${REPO:-https://github.com/TheDinnx/Portfolio.git}"
BRANCH="${BRANCH:-main}"
SRC="$(cd "${1:-$(dirname "$0")}" && pwd)"
WORK="$(mktemp -d)"

printf 'every file in %s (%s) will be deleted and replaced.\ntype yes to continue: ' "$REPO" "$BRANCH"
read -r answer
[ "$answer" = "yes" ] || exit 1

git clone "$REPO" "$WORK/repo"
cd "$WORK/repo"
git checkout "$BRANCH" 2>/dev/null || git checkout -b "$BRANCH"

git rm -rq --ignore-unmatch .
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
if ! git diff --cached --quiet; then
  git commit -qm "chore(repo): clear out the old portfolio"
fi

put() {
  local msg="$1"
  shift
  local f
  for f in "$@"; do
    [ -f "$SRC/$f" ] || { printf 'missing: %s\n' "$f" >&2; exit 1; }
    mkdir -p "$(dirname "$f")"
    cp "$SRC/$f" "$f"
    git add "$f"
  done
  git commit -qm "$msg"
  printf 'committed: %s\n' "$msg"
}

grow() {
  local f="$1" parts="$2" label="$3"
  local total per i end
  [ -f "$SRC/$f" ] || { printf 'missing: %s\n' "$f" >&2; exit 1; }
  mkdir -p "$(dirname "$f")"
  total="$(wc -l < "$SRC/$f")"
  per=$(( (total + parts - 1) / parts ))
  [ "$per" -ge 1 ] || per=1
  for i in $(seq 1 "$parts"); do
    if [ "$i" -eq "$parts" ]; then
      cp "$SRC/$f" "$f"
    else
      end=$(( i * per ))
      head -n "$end" "$SRC/$f" > "$f"
    fi
    git add "$f"
    if git diff --cached --quiet; then
      continue
    fi
    git commit -qm "$label (part $i of $parts)"
    printf 'committed: %s (part %s of %s)\n' "$label" "$i" "$parts"
  done
}

put "chore(git): ignore node_modules and dist" ".gitignore"
put "chore(deps): set up vite and typescript" "package.json"
put "chore(ts): strict tsconfig, unused code is an error" "tsconfig.json"
put "chore(vite): add vite config" "vite.config.ts"
grow "index.html" 3 "feat(layout): window shell with title bar, menu, toolbar, player and status bar"
put "feat(assets): add falling sky tile" "public/assets/sky.gif"
put "feat(assets): add profile gif" "public/assets/pfp.gif"
put "feat(audio): add sabbath" "public/assets/songs/sabbath.mp3"
put "feat(audio): add duvet" "public/assets/songs/duvet.mp3"
put "feat(audio): add no surprises" "public/assets/songs/no-surprises.mp3"
grow "src/styles/main.css" 18 "feat(style): crt and netscape styles"
put "feat(types): add shared types" "src/types.ts"
put "feat(utils): add dom helpers and html escaping" "src/utils.ts"
grow "src/data.ts" 4 "feat(data): keep all personal content in one file"
grow "src/skillList.ts" 10 "feat(skills): skill tree with links and short descriptions"
grow "src/learnData.ts" 6 "feat(learn): tutorials and resources data"
grow "src/roadmapData.ts" 5 "feat(roadmaps): roadmap categories, steps and topics"
put "feat(visits): visitor counter in localStorage" "src/visits.ts"
put "feat(router): hash router that knows if forward exists" "src/router.ts"
grow "src/github.ts" 2 "feat(github): load repos, topics and activity with etag cache"
put "feat(api): visits counter function" "functions/api/visits.ts"
put "feat(icons): line icons for the skill planets" "src/components/icons.ts"
put "feat(terminal): typing effect for the prompt line" "src/components/typer.ts"
put "feat(background): star canvas and background scale" "src/components/stars.ts"
put "feat(statusbar): clock and SP timer" "src/components/clock.ts"
put "feat(statusbar): show the link address in the status bar on hover" "src/components/statusLink.ts"
put "feat(fx): fx menu, crt toggle and all off or all on button" "src/components/fx.ts"
grow "src/components/player.ts" 3 "feat(player): music player with three tracks"
put "feat(window): minimize, maximize and close with desktop icon" "src/components/windowControls.ts"
put "feat(find): search box that filters the current list" "src/components/find.ts"
put "feat(tree): collapsible folders and dropdown helper" "src/components/tree.ts"
put "feat(ripple): ripple and press animation on buttons" "src/components/ripple.ts"
put "feat(click): sparkle dots around the pointer on click" "src/components/burst.ts"
put "feat(pages): shared header and list renderer" "src/pages/layout.ts"
grow "src/pages/about.ts" 3 "feat(about): add about page"
put "feat(projects): add projects page" "src/pages/projects.ts"
put "feat(experience): add experience page" "src/pages/experience.ts"
grow "src/pages/skills.ts" 4 "feat(skills): skills map with a tree of branches and links"
put "feat(tutorials): add tutorials page" "src/pages/tutorials.ts"
grow "src/pages/roadmaps.ts" 4 "feat(roadmaps): add roadmaps page with progress"
put "feat(resources): add resources page" "src/pages/resources.ts"
put "feat(router): register routes" "src/pages/index.ts"
grow "src/main.ts" 3 "feat(app): wire everything together"
grow "README.md" 4 "docs(readme): write the readme"

for lock in bun.lock bun.lockb package-lock.json; do
  if [ -f "$SRC/$lock" ]; then
    put "chore(deps): lock dependencies" "$lock"
  fi
done

git push origin "$BRANCH"
printf 'done\n'
