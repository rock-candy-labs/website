---
title: Install
group: Get started
order: 2
lead: Rock Candy runs on Linux and macOS. One command installs it, and the same command updates it.
related: [first-task, files]
---

## What you need

- Linux or macOS.
- [git](https://git-scm.com).
- An agent that runs in a terminal, installed and signed in, such as [Claude Code](https://claude.com/claude-code) or [Codex](https://github.com/openai/codex). See [the others](../agents/#using-any-agent). Rock Candy opens it with your own account.

## Install

Run this in a terminal:

```sh
curl -fsSL https://raw.githubusercontent.com/rock-candy-labs/rock-candy/main/scripts/install.sh | sh
```

It downloads the latest release for your system, checks it against the release's checksums and puts `rock-candy` in `~/.local/bin`. If that folder is not in your `PATH`, it says so.

## Check that it works

```sh
rock-candy version
```

It prints the version and the format of its data. Then run `rock-candy` to open it.

## Update

Run the install command again. A Rock Candy that is open keeps running, and the new version starts the next time you open it. Update it on every machine that [syncs](../sync/) the same data.

## Other ways to install

- **With Go:** `go install github.com/rock-candy-labs/rock-candy@latest`.
- **By hand:** download a file from the [releases](https://github.com/rock-candy-labs/rock-candy/releases).
- **Another folder or version:** set `ROCK_CANDY_BIN` or `ROCK_CANDY_VERSION=v0.1.0` before `sh`, as in `curl … | ROCK_CANDY_BIN=~/bin sh`.

## What it changes on your machine

- Its data lives in `~/.rock-candy`, and temporary checkouts in `/tmp/rock-candy`.
- `~/.rock-candy` also holds copies of conversations with Claude Code, and notes from other agents, so that [another agent can continue](../agents/#changing-agents). They are never synced or exported.
- Tasks add worktrees and `task/<name>` branches to your repositories. Archiving a task keeps the branches and unsaved changes.
- It changes Claude Code's and Codex's settings only if you accept its offer to stop the "do you trust this folder?" questions. `rock-candy trust off` undoes it. See [trusted folders](../trust/).
- Agents run with your own accounts, settings and permissions.

## Uninstall

1. Run `rock-candy trust off`, if you turned trust on.
2. Delete `~/.local/bin/rock-candy`.
3. Delete `~/.rock-candy` to remove its data, and `/tmp/rock-candy` for its temporary checkouts.

The branches of your tasks stay in your repositories until you delete them.
