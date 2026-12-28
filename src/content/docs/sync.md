---
title: Sync across machines
group: Guides
order: 9
lead: Keep your Rock Candy data in a private git repository of yours.
related: [share, files, install]
---

## Set it up

Create an empty **private** repository, then run this with its address:

```sh
rock-candy sync init git@github.com:you/state.git
```

You can also press `s` on the home screen, which asks for the address the first time.

## On another machine

[Install Rock Candy](../install/) and, before you add anything to it, run:

```sh
rock-candy sync clone git@github.com:you/state.git
```

It brings your data and clones the projects that are not there. If that machine already has Rock Candy data, use `sync init` to join the two.

## Sync again

Press `s` on the home screen, or run `rock-candy sync`. It sends your changes, receives the others and clones the projects that are missing. It never runs by itself.

## What is sent

| Sent | Stays on this machine |
|---|---|
| Workspaces, projects and their setup commands | The folder where each project is |
| Knowledge, learnings and what waits for approval | Your repositories and clones |
| Titles, descriptions and states of tasks: open or archived | Task folders, with `plan.md` and the worktrees |
| Instructions, documents and tools | Conversations, [their copies and the agents' notes](../files/#conversations-and-notes) |
| The order of your lists | The agents you added, trust and colors |

The branches of your tasks go through each project's own remote, when you push them.

## Projects without a git address

Another machine cannot clone a project that has no remote, or [no git](../workspaces/#projects-without-git). Sync names them on both sides, and sends the rest. To use one there, copy its folder and register it with the same name.

If the project gets a remote later, the next sync sends its address.

## Leave something out

Add rules to `~/.rock-candy/ignore`, in the `.gitignore` format:

```
workspaces/*/docs/*.pdf
```

What was sent before leaves the repository on the next sync, and stays on this machine. It remains in the repository's history. To see what will be sent and ignored:

```sh
rock-candy sync status
```

## If both machines changed the same file

Sync stops, names the files and sends nothing. Run `git pull --rebase` in `~/.rock-candy`, resolve the conflict and sync again.
