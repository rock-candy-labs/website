---
title: Workspaces and projects
group: Guides
order: 1
lead: Register repositories and folders, or let an agent propose a project, and group the ones of one product in a workspace.
related: [knowledge, tasks, documents]
---

## Register projects

A project is a git repository, or a folder you have not versioned yet. Press `p` on the home screen and type one of these:

- **A repository's folder:** Rock Candy uses it where it is.
- **A folder with several repositories:** registers them all at once.
- **A folder without git:** registers the folder, marked as not versioned.
- **A git address:** clones it into `~/.rock-candy/repos`.

A project is registered once, and can be in several workspaces.

## Projects without git

Use one to try something out before you version it. Rock Candy offers to start git when you register the folder, and you can keep it as it is.

- **Tasks** change the folder directly. See [tasks in a project without git](../tasks/#in-a-project-without-git).
- **Knowledge** needs git, since a base records the commit it was built from. Agents still get the documentation in the folder.
- **Another machine or person** cannot clone it. [Sync](../sync/#projects-without-a-git-address) and export say so.

To start git later, open the project and choose Start git. It creates the repository and commits nothing: the first commit is yours. When the project gets a remote, Rock Candy notices by itself.

If the folder is inside a repository, Rock Candy asks whether to register the repository or only the folder. It refuses a folder that contains its own data, or is inside it.

## Projects an agent proposes

A conversation can lead to a project that does not exist yet. The agent proposes it, with a name and the reason, and it waits on the home screen, under Needs you. Nothing is created until you approve it.

1. Press `enter` on the proposal to read the reason, then choose **Create in** your workspace.
2. Change the name if you want, and type the folder to create it in. `Payments API` in `~/code` becomes `~/code/payments-api`.
3. Check the path that Rock Candy shows, and choose **Create it**.

The new folder is empty and [without git](#projects-without-git), and the project joins the workspace. Rock Candy then offers to start git. If the folder already exists, it is used only when it is empty.

To refuse a proposal, choose **Discard**. In the terminal, find its id and approve it with the folder:

```sh
rock-candy inbox list
rock-candy inbox approve <id> --in ~/code
```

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
- **Unregister a project:** press `d` on it on the home screen. It deletes the project's knowledge and keeps its folder. Take it out of its workspaces first.
- **Delete a workspace:** press `d` on it. It deletes the workspace's tasks, documents, tools and knowledge, and keeps the repositories. Archive its open tasks first.

## From the command line

```sh
rock-candy project add ~/code/library
rock-candy workspace add Library --description "Book search and loans"
rock-candy workspace attach library loans-service web-app
```
