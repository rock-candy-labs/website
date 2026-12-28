---
title: Workspaces and projects
group: Guides
order: 1
lead: Register repositories, and group the ones of one product in a workspace.
related: [knowledge, tasks, documents]
---

## Register projects

A project is a git repository. Press `p` on the home screen and type one of these:

- **A repository's folder:** Rock Candy uses it where it is.
- **A folder with several repositories:** registers them all at once.
- **A git address:** clones it into `~/.rock-candy/repos`.

A project is registered once, and can be in several workspaces.

## Create a workspace

A workspace is one product. Press `n` on the home screen, and give it a name and a few words about what the product does. Agents read that description.

Open the workspace and press `p` to add projects: `enter` adds the selected one, and `r` registers a new one straight into the workspace.

![](media:workspace)

## What to do next

1. Build [the knowledge](../knowledge/) of each project, then the workspace's.
2. Press `l` to write or add [documents and links](../documents/). You can do it before there is any project.
3. Press `e` to write [instructions](../instructions/).
4. Press `n` to create [a task](../tasks/).

## Find and order things

Press `/` to search the screen's lists, and `enter` to open the selected match.

Press `m` on a task, project, conversation or running agent to move it with the arrows. `enter` keeps the place, and `esc` puts it back. The order is [synced](../sync/), except for running agents.

The mouse works too: a click selects, a click on the selected item opens it, and the wheel scrolls. Hold shift to select text in the terminal, or set `ROCK_CANDY_MOUSE=off`.

## Rename and remove

- **Rename:** press `c` in a workspace or project. Only the name changes: its id, used in commands and folders, stays.
- **Take a project out of a workspace:** press `d` on it there. It stays registered.
- **Unregister a project:** press `d` on it on the home screen. It deletes the project's knowledge and keeps the repository. Take it out of its workspaces first.
- **Delete a workspace:** press `d` on it. It deletes the workspace's tasks, documents, tools and knowledge, and keeps the repositories. Archive its open tasks first.

## From the command line

```sh
rock-candy project add ~/code/library
rock-candy workspace add Library --description "Book search and loans"
rock-candy workspace attach library loans-service web-app
```
