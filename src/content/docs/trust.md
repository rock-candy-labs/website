---
title: Trusted folders
group: Guides
order: 11
lead: Stop Claude Code and Codex from asking to trust each folder, and undo it.
related: [agents, install, files]
---

## Why agents ask

Claude Code and Codex ask if you trust each folder they open. Rock Candy opens many, one for each repository and each new task, so the question comes up a lot.

This page is only about those two. Other agents follow their own settings.

## Turn it on

Choose the offer under Setup on the home screen, press `g` there, or run:

```sh
rock-candy trust on
```

> Trusted folders run their own agent settings and hooks without asking.
>
> Leave this off if you work with repositories you do not know.

## What it changes

| File | What Rock Candy adds |
|---|---|
| `~/.claude/settings.json` | Its data folder and your projects, in `permissions.additionalDirectories`. |
| `~/.claude.json` | A mark of trust on each folder Claude Code opens or can read, as if you had accepted the question. |
| `~/.codex/config.toml` | Each folder Codex opens in, as trusted. |

New projects and tasks are added when an agent opens on them. If you set `CLAUDE_CONFIG_DIR` or `CODEX_HOME`, the files there are used.

## Turn it off

Press `g` on the home screen, or run:

```sh
rock-candy trust off
```

It removes only what Rock Candy added. `rock-candy trust` says if it is on.
