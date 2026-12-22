#!/usr/bin/env bash
# Builds the fictional scene of the captures, on top of rock-candy's own demo:
# knowledge bases in each state, a learning to approve and tasks in each state.
# Everything stays in /tmp/rock-candy/demo, with a HOME of its own, so your
# Claude Code and Codex settings are never read or changed.
set -euo pipefail

source=${ROCK_CANDY_SOURCE:-$(cd "$(dirname "$0")/../../../rock-candy" && pwd)}
demo=/tmp/rock-candy/demo
"$source/scripts/demo.sh" > /dev/null

export ROCK_CANDY_HOME=$demo/home HOME=$demo/user CLAUDE_CONFIG_DIR=$demo/user/.claude
export PATH=$demo/bin:/usr/bin:/bin
mkdir -p "$demo/bin" "$HOME"
rc=$demo/rock-candy
repo=$demo/repos

# A fake agent: it answers in plain text. "work" keeps it writing, which
# Rock Candy shows as working; silence shows as waiting.
cat > "$demo/bin/claude" <<'AGENT'
#!/usr/bin/env bash
printf '\n  Fake agent for the captures. Type a message.\n\n'
while IFS= read -r line; do
  case $line in
    work*) printf '  Reading loans-service and web-app'; while :; do printf .; sleep 0.4; done ;;
    *) printf '  > %s\n\n  Three at a time. The README of loans-service says five,\n  but checkLoan in loans.js stops at three.\n\n' "$line" ;;
  esac
done
AGENT
chmod +x "$demo/bin/claude"
"$rc" trust off > /dev/null

git_demo() { git -C "$1" -c user.name=Demo -c user.email=demo@example.com "${@:2}"; }

# Knowledge: auth-service and catalog-service current, loans-service 2 commits
# behind, web-app not built, and the workspace's base current.
base() { # <scope> <dir> <index>
  mkdir -p "$ROCK_CANDY_HOME/$2/knowledge"
  printf '%s\n' "$3" > "$ROCK_CANDY_HOME/$2/knowledge/index.md"
}
base project:auth-service projects/auth-service "# auth-service
Signs users in. GET /session returns { id, name, roles } for a bearer token."
base project:catalog-service projects/catalog-service "# catalog-service
Searches books. GET /books/:id returns { id, title, copies }."
base project:loans-service projects/loans-service "# loans-service
Lends books. checkLoan in loans.js decides: a reader, a copy left, and at most
MAX_OPEN_LOANS (3) open loans. The README says 5; the code wins.
- renewals.md: how a loan is extended"
printf '# Renewals\nA loan is renewed once, for 14 days, if nobody is waiting for the book.\n' \
  > "$ROCK_CANDY_HOME/projects/loans-service/knowledge/renewals.md"
base workspace:library workspaces/library "# Library
web-app calls loans-service, which asks auth-service who the user is and
catalog-service whether a copy is left. A reader role comes from auth-service."
for p in auth-service catalog-service loans-service; do
  "$rc" knowledge finish "project:$p" --commit "$(git -C "$repo/$p" rev-parse HEAD)" > /dev/null
done
"$rc" knowledge finish workspace:library > /dev/null

for msg in "Count renewals as open loans" "Explain the loan limit in the README"; do
  echo "- $msg" >> "$repo/loans-service/README.md"
  git_demo "$repo/loans-service" commit -qam "$msg"
done
git -C "$repo/loans-service" push -q origin main

"$rc" learn "Due dates count weekends. Do not skip them." --scope project:loans-service \
  --from "How do loans work today?" > /dev/null

# Tasks, from the oldest: pushed, not pushed, new, and one an agent works on.
task() { # <workspace> <title> <project>...
  local w=$1 t=$2; shift 2
  "$rc" task add "$w" "$t" $(printf -- '--project %s ' "$@") > /dev/null
}
commit_in() { # <workspace> <task id> <project> <message> [push]
  local dir=$ROCK_CANDY_HOME/tasks/$1/$2/$3
  echo "$4" >> "$dir/CHANGES.md"
  git_demo "$dir" add CHANGES.md
  git_demo "$dir" commit -qm "$4"
  if [ "${5:-}" = push ]; then git -C "$dir" push -q -u origin HEAD; fi
}
task events "Remind people the day before" events-service
task library "Sign out from every device" auth-service
commit_in library sign-out-from-every-device auth-service "End every session of the user" push
task library "Fix late fees" loans-service
commit_in library fix-late-fees loans-service "Charge late fees per day"
task library "Show when a book comes back" catalog-service loans-service web-app
task library "Raise the loan limit to 5" loans-service web-app
"$rc" task recent
