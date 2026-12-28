---
title: What is Rock Candy
group: Get started
order: 1
lead: A terminal workbench that gives any agent the context of your whole product, and keeps what you teach them.
related: [install, first-task, knowledge]
---

## The problem

A coding agent starts every session knowing nothing about your product. It reads the code again to find out how things work. You explain the same rules again. And when a change spans several repositories, you move it from one to the next yourself.

## What Rock Candy does

- **It keeps what your product is.** Each project gets a short knowledge base, and each product gets one for how its projects relate. Agents read them at the start of every session. A base records the commit it was built from, so it shows when the code moved on.
- **It keeps what you teach.** When you correct an agent, it suggests a learning. Once you approve it, every session after reads it.
- **It runs a task across repositories.** A task gets its own branch in every repository it touches, so tasks do not share a working folder.
- **It runs several agents at once.** They work inside Rock Candy, each in a terminal of its own, while you do something else.
- **It works with any agent that runs in a terminal.** You can also [take the work to another agent](../agents/#changing-agents).

## What it does not do

- It does not replace your agents, such as Claude Code or Codex. It opens them, with your own accounts, settings and permissions.
- It has no server, no account and no telemetry. Everything it keeps is a file in `~/.rock-candy`.
- It runs on Linux and macOS, not on Windows.

## The words it uses

| Word | What it means |
|---|---|
| Project | A git repository, or a folder without git, that you registered. |
| Workspace | The projects, documents, instructions and tools of one product. |
| Task | One piece of work, with a branch called `task/<name>` in each repository it touches. |
| Knowledge base | A short `index.md` and a few small files that tell an agent how a project, or a workspace, works. |
| Learning | A rule an agent suggested after you taught it, kept once you approve it. |
| Conversation | A named session with an agent, without a task, to ask questions and plan. |
| Instructions | Your standards, and your routine for the start, middle and end of a task. |
| Tool | A routine you reuse: a script, a prompt for the agent, or both. |

## Where to go next

[Install Rock Candy](../install/), then follow [your first task](../first-task/). It takes about ten minutes.
