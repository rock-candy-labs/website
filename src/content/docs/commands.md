---
title: Commands
group: Reference
order: 2
lead: Every command of rock-candy. Run it without one to open the interface.
related: [keys, agents, files]
---

`<name>` is required and `[name]` is optional. `...` means it can repeat. `rock-candy help` prints this list, and `rock-candy version` prints the version and its data format.

- **Agent:** commands that open an agent take `--agent <id>`, with an id from `rock-candy agent list`. Without it, the first one installed opens.
- **Scope:** `global`, `workspace:<id>` or `project:<id>`.
- **Workspace:** without `--workspace`, `agent`, `instructions`, `docs` and `tool` are global.

## Projects

| Command | What it does |
|---|---|
| `project add <folder\|git address> [--name N] [--folder]` | Registers a repository, or a folder without git. A folder of repositories adds them all. Inside a repository, it registers the repository; `--folder` registers only the folder. |
| `project init <project>` | Starts git in a project without it, and commits nothing. |
| `project list` | Lists the projects. |
| `project setup <project> <command>` | Sets the command that prepares each new worktree. |
| `project rename <project> <name>` | Changes the name. |
| `project remove <project>` | Unregisters a project that nothing uses, and deletes its knowledge. Asks first, and keeps its folder. |
| `project fetch [<project>...]` | Updates what the remotes have. |
| `project suggest <git address> --workspace W --why TEXT [--from F]` | Used by agents, to suggest a repository. |
| `project suggest --new <name> --workspace W --why TEXT [--from F]` | Used by agents, to [propose a project](../workspaces/#projects-an-agent-proposes) that does not exist yet. |

```sh
rock-candy project add ~/code/library
```

## Workspaces

| Command | What it does |
|---|---|
| `workspace add <name> [--description D]` | Creates a workspace. |
| `workspace list` | Lists the workspaces. |
| `workspace show <workspace>` | Shows its projects and links. |
| `workspace attach <workspace> <project>...` | Adds projects to it. |
| `workspace detach <workspace> <project>` | Takes a project out. |
| `workspace rename <workspace> <name> [--description D]` | Changes the name. |
| `workspace remove <workspace>` | Deletes its archived tasks, documents, tools and knowledge. Asks first, and refuses while there are open tasks. Keeps the repositories. |
| `workspace export <workspace> [file.zip]` | Saves it as one file, [to share](../share/). |
| `workspace import <file.zip> [--name N]` | Adds a shared workspace. |
| `link add <workspace> <address\|file> [--title T]` | Adds a link or a document. |

```sh
rock-candy workspace attach library loans-service web-app
```

## Agents

| Command | What it does |
|---|---|
| `agent [--workspace W]` | Opens an agent with the context. |
| `agent list` | Lists the agents, and says which are installed. |
| `agent add <name> --command C [--resume R] [--folders F]` | Adds [any program that runs in a terminal](../agents/#using-any-agent). |
| `agent remove <agent>` | Takes an agent you added off the list. The program stays. |
| `trust [on\|off]` | Lets Claude Code and Codex open Rock Candy's folders without asking. Alone, says if it is on. See [trusted folders](../trust/). |

```sh
rock-candy agent add "My Agent" --command 'my-agent {prompt}'
```

## Tasks

| Command | What it does |
|---|---|
| `task add <workspace> <title> [--description D] [--source S] [--project P]...` | Creates a task. `--source` is a card or document. |
| `task list <workspace> [--archived]` | Lists the tasks of a workspace. |
| `task recent [<workspace>]` | Lists the open tasks, the most recently active first. |
| `task edit <workspace> <task> [--title T] [--description D] [--source S]` | Changes a task. The branch keeps its name. |
| `task start <workspace> <task> [--mode plan\|both\|execute]` | Opens an agent to work on it. The mode is `both` unless you choose. |
| `task open <workspace> <task>` | Opens an agent that waits for you. |
| `task resume <workspace> <task>` | Continues the last conversation. |
| `task continue <workspace> <task> --agent A` | Takes the last conversation [to another agent](../agents/#changing-agents). |
| `task impact <workspace> <task>` | Lists the possible impacts on other workspaces. |
| `task impact <workspace> <task> <project> <workspace>` | Analyzes one, with Claude Code or Codex. |
| `task archive <workspace> <task>` | Archives it, and keeps worktrees with unsaved changes. |
| `task reopen <workspace> <task>` | Reopens an archived task. |
| `task remove <workspace> <task>` | Deletes the task and its folder. Asks first, refuses while there are unsaved changes, and keeps branches not merged. |

```sh
rock-candy task start library raise-the-loan-limit-to-5 --mode plan
```

## Instructions and documentation

| Command | What it does |
|---|---|
| `instructions [--workspace W]` | Opens the [instructions](../instructions/) in your editor. |
| `docs [--workspace W]` | Shows where Rock Candy looks for a repository's documentation. |
| `docs set [--workspace W] [<path>...]` | Replaces the paths you added. None clears them. |

```sh
rock-candy docs set handbook
```

## Tools

| Command | What it does |
|---|---|
| `tool add <name> [--workspace W] [--script F] [--prompt F] [--when TEXT] [--param P]... [--changes-data]` | Adds a [tool](../tools/). |
| `tool list [--workspace W]` | Lists the tools. |
| `tool run <tool> [--workspace W] [-- values...]` | Runs one. A script that changes data asks first. |

```sh
rock-candy tool list --workspace library
```

## Knowledge and learnings

| Command | What it does |
|---|---|
| `knowledge build <scope>` | Opens an agent to write the base. |
| `knowledge status <scope>` | Says if the base is current. |
| `knowledge finish <scope> [--commit C]` | Used by the agent, when the base is written. |
| `learn <sentence> --scope <scope> [--from F]` | Suggests a learning. |
| `inbox list` | Lists what waits for you. |
| `inbox approve <id> [--scope <scope>] [--name N] [--in <folder>]` | Approves a learning or a suggested project. A new project needs `--in`, the folder to create it in. |
| `inbox discard <id>` | Discards it. |

```sh
rock-candy knowledge status project:loans-service
```

## Sync

| Command | What it does |
|---|---|
| `sync init <git address>` | Starts versioning your data. |
| `sync` | Sends, receives and clones what is missing. |
| `sync clone <git address>` | Restores your data on another machine. |
| `sync status` | Shows what the next sync sends and ignores. |

See [sync across machines](../sync/).

## Colors

| Command | What it does |
|---|---|
| `theme` | Lists the themes and colors. |
| `theme <name>` | Chooses a theme. |
| `theme <color> <value> [light\|dark]` | Changes one color. |

```sh
rock-candy theme ocean
```
