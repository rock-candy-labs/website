---
title: Tasks
group: Guides
order: 4
lead: A task is one piece of work. It gets its own branch in every repository it touches, so tasks do not share a working folder.
related: [first-task, agents, instructions]
---

## Create a task

Press `n` in a workspace, or `c` on the home screen.

- **Title:** the only field you must fill.
- **Description:** what to do, in your own words. `enter` starts a new line, and `ctrl+e` opens it in your editor.
- **Card or document:** a link or a file the agent should read, such as a ticket.

Press `ctrl+s` to save. The task opens. Press `p` to add the projects it touches.

![](media:task)

## Choose how it runs

| Choice | What the agent does |
|---|---|
| Plan | Writes `plan.md` in the task's folder and changes no code. |
| Plan and execute | Writes the plan and works on it. |
| Execute | Goes straight to work, following `plan.md` if it exists. |
| Just open | Gets the same context and waits for you. |
| Resume the last conversation | Continues where you left off, with the same agent and the context brought up to date. It appears once the task was opened, if the agent has a way to resume. |
| Continue with another agent | Takes the work to a different agent. It appears once there is a conversation, or notes, to take. See [changing agents](../agents/#changing-agents). |
| Resume the earlier conversation | Goes back to the agent you had before changing. |

> You can edit the plan before executing.
>
> Open `plan.md`, change it, then choose Execute. Your [instructions](../instructions/) apply to every choice.

## Preview before running

Press `v` on any choice to see the command, the request and the full context before the agent opens. It works on the home and workspace screens too.

## Where the code goes

Each project of a task gets a git worktree on the branch `task/<name>`, created from the remote's main branch.

Files that git ignores, such as `.env`, do not come along. Set a setup command in the project to copy them, or to install what the project needs. It runs in each new worktree, and `$ROCK_CANDY_SOURCE` is the project's own folder:

```sh
rock-candy project setup my-project 'cp "$ROCK_CANDY_SOURCE/.env" . && npm install'
```

## In a project without git

There is nothing to make a worktree from, so the agent changes the project's own folder. The task shows it as `not versioned`.

- There is no branch, diff, impact check or setup command, and git cannot undo a change.
- Several tasks change the same files. The task lists the others under Shared folder, and each agent is told about them.
- Archiving or deleting the task never touches the folder.

Once the project has git and a first commit, new tasks get worktrees. Tasks already open stay in the folder until you archive them. A repository without commits works the same way.

## Task states

The home screen lists the open tasks of every workspace, the most recently active first. Their state comes from git, so changes in a project without git do not show. The most urgent project of the task decides it:

| State | What it means |
|---|---|
| new | Nothing done yet. |
| started | The agent was opened, and nothing changed yet. |
| planned | `plan.md` exists. |
| in progress | There are changes not committed. |
| committed | There are commits, and the project has no remote. |
| <span class="rc-state" data-state="warning">commits not pushed</span> | Commits exist only on this machine. |
| <span class="rc-state" data-state="done">pushed</span> | Everything is on the remote. |

While an agent is open on a task, it also shows <span class="rc-state">agent working</span> or <span class="rc-state" data-state="waiting">agent waiting</span>. `rock-candy task recent` prints the same list in the terminal.

## When a task reaches another workspace

If a task changes a project that another workspace also uses, the task shows a possible impact. Choose one:

- **Analyze:** a read-only agent looks at the change in the background. It needs Claude Code or Codex.
- **Signal:** the other workspace gets a notice under Needs you.
- **Ignore.**

## Archive, reopen and delete

- **Archive** removes the worktrees that have no changes. The branches and any unsaved changes stay.
- **Reopen:** press `h` in the workspace to see archived tasks.
- **Delete:** press `d` on a task. It refuses while there are unsaved changes.

## From the command line

```sh
rock-candy task add library "Raise the loan limit to 5" --project loans-service --project web-app
rock-candy task start library raise-the-loan-limit-to-5 --mode plan
rock-candy task continue library raise-the-loan-limit-to-5 --agent codex
rock-candy task recent
```

See [every task command](../commands/#tasks).
