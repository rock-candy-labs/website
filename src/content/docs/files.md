---
title: Files and settings
group: Reference
order: 3
lead: Where Rock Candy keeps its data, and the settings it reads.
related: [sync, documents, agents]
---

Everything Rock Candy keeps is YAML and Markdown that you can read and edit.

## The data folder

It is `~/.rock-candy`, unless you set `ROCK_CANDY_HOME`.

| Path | What it has |
|---|---|
| `workspaces/<id>/` | One workspace: `workspace.yaml`, `instructions.md`, `docs`, `knowledge`, `tools` and `tasks`. |
| `projects/<id>/` | One project: `project.yaml` and `knowledge`. |
| `global/` | Instructions, tools, learnings and settings that apply everywhere. |
| `inbox/` | What waits for you under Needs you. |
| `order.yaml` | The order you gave to lists. |
| `ignore` | Your rules for what [sync](../sync/#leave-something-out) leaves out. |

## What stays on this machine

These are also in the data folder, and are never synced:

| Path | What it has |
|---|---|
| `local.yaml` | The choices of this machine: where projects are, the tasks that work in a project's own folder, conversations, the agents you added, the editor for folders, trust and colors. |
| `tasks/<workspace>/<task>/` | A task's folder: `plan.md` and a worktree for each project that has git. |
| `conversations/` | Copies and notes of named conversations. |
| `repos/` | Projects that Rock Candy cloned. |

Rock Candy also writes `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` and skills in the folders where agents open. It writes them again each time, so do not edit them.

Temporary checkouts, used to build knowledge, go to `rock-candy` in the system's temporary folder, usually `/tmp`.

## Conversations and notes

They let [another agent continue](../agents/#changing-agents). They stay on this machine: they are never synced or exported.

| File | What it is |
|---|---|
| `conversation.md`, in the task's folder | A copy of the task's last conversation with Claude Code. |
| `handoff-<agent>.md`, in the task's folder | The notes another agent keeps as it works. |
| `~/.rock-candy/conversations` | The copies and notes of named conversations. Removing a conversation deletes its files here. |

## Environment variables

| Variable | What it does |
|---|---|
| `ROCK_CANDY_HOME` | Uses another data folder. |
| `ROCK_CANDY_EDITOR` | Your editor. Without it, `VISUAL`, then `EDITOR`. See [choose your editor](../documents/#choose-your-editor). |
| `ROCK_CANDY_BELL` | `terminal` always rings the terminal bell, and `off` stays silent. |
| `ROCK_CANDY_MOUSE` | `off` leaves the mouse to the terminal. |
| `NO_COLOR` | Any value turns colors off. |

The installer also reads `ROCK_CANDY_BIN` and `ROCK_CANDY_VERSION`. See [other ways to install](../install/#other-ways-to-install).

## When the format changes

A later version may change how the data is laid out. An older one then refuses to open or sync it, instead of damaging it, and asks to be updated. Update Rock Candy on every machine that syncs.
