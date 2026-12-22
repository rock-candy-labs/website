---
title: Trusted folders
group: Guides
order: 11
lead: Stop Claude Code and Codex from asking to trust each folder, and undo it.
draft: true
---

Claude Code and Codex ask to trust each folder they open, and Rock Candy opens many: each repository and each new task. The home screen offers to stop this, or run `rock-candy trust on`. Rock Candy then adds its data folder and your projects to `permissions.additionalDirectories` in `~/.claude/settings.json` and marks each folder Claude opens or adds as trusted in `~/.claude.json`, as accepting the question would; it marks as trusted in `~/.codex/config.toml` each folder Codex opens in. Projects and tasks created later are added when an agent opens on them. Trusted folders run their own agent settings and hooks without asking, so leave it off for repositories you do not know. `rock-candy trust off`, or `g` on the home screen, removes only what Rock Candy added.
