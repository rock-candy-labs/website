---
title: Troubleshooting
group: Reference
order: 5
lead: Common problems, and how to report one.
related: [install, files, commands]
---

## The rock-candy command is not found

The installer puts it in `~/.local/bin`. Add that folder to your `PATH`, in your shell's settings, and open a new terminal:

```sh
export PATH="$HOME/.local/bin:$PATH"
```

## No agent found

Rock Candy opens agents that are in your `PATH`. See which ones it finds:

```sh
rock-candy agent list
```

If yours is not on the list, [add it](../agents/#using-any-agent). If it says `not installed`, check that its command runs in the same terminal.

## A file such as .env is missing in a task

A task works in a new worktree, and files that git ignores do not come along. Set a [setup command](../tasks/#where-the-code-goes) in the project to copy them.

## A task has no worktree

The project is not versioned, has no commits, or had none when the task began. The task then [works in the project's folder](../tasks/#in-a-project-without-git). Start git, make the first commit, and new tasks get worktrees.

## A base says current, but the code changed

The state only knows what was already fetched. Press `f` in the project or workspace to fetch the remotes. Changes that are not on the main branch do not count.

## Continue with another agent does not appear

There is nothing to take yet. From Claude Code, it needs a conversation with at least one message. From any other agent, it needs the notes that agent was asked to write. See [changing agents](../agents/#changing-agents).

## Something refuses to be deleted

- **A task** with unsaved changes: commit or discard them first.
- **A workspace** with open tasks: archive them first.
- **A project** still in use: take it out of its workspaces, and archive the open tasks that have it.
- **A task** whose folder has a project inside: move the project first.

## Sync says both machines changed

Nothing was lost or sent. See [how to resolve it](../sync/#if-both-machines-changed-the-same-file).

## The data was written by a newer Rock Candy

Another machine that syncs has a later version. [Update](../install/#update) this one.

## No sound when an agent stops

Rock Candy looks for `afplay`, `pw-play`, `paplay`, `canberra-gtk-play` or `aplay`, and rings the terminal bell without them. Check that `ROCK_CANDY_BELL` is not `off`, and that your terminal does not silence the bell.

## I cannot select text with the mouse

Hold shift while you select, or start with the mouse left to the terminal:

```sh
ROCK_CANDY_MOUSE=off rock-candy
```

## Report a problem

[Open an issue](https://github.com/rock-candy-labs/rock-candy/issues) with what you did, what you expected and the output of:

```sh
rock-candy version
```

Leave out anything private. Rock Candy is new, and may change between versions.
