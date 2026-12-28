---
title: Knowledge
group: Guides
order: 2
lead: Short bases that tell an agent how each project works, and how the projects relate.
related: [learnings, workspaces, instructions]
---

## What a base is

A base is a short `index.md`, the map, and small files by subject. Agents start from the index and open the rest only when they need it.

- **A project's base** tells how one repository works.
- **A workspace's base** tells how its projects relate. Every session in the workspace receives its index.

![](media:knowledge)

## Build a base

Select it under Knowledge, in a workspace or project, and press `enter`. An agent reads the code and writes the base, using your tokens. Build the projects' bases first, and the workspace's last.

It reads a temporary copy of the main branch, so work in progress never gets in.

## Keep it current

| State | What it means |
|---|---|
| <span class="rc-state" data-state="empty">not built</span> | There is no base yet. |
| needs git | The project is [not versioned](../workspaces/#projects-without-git), so it cannot have a base yet. |
| <span class="rc-state" data-state="current">current</span> | It matches the main branch. |
| <span class="rc-state" data-state="outdated">outdated</span> | The code moved on: it says by how many commits. For a workspace, it names the projects whose base changed, or that came in or left. |

Open an outdated base and press `u` to update it from what changed.

> The state only knows what was already fetched.
>
> Press `f` in a project or workspace to fetch the remotes.

## Use the documentation you already have

Rock Candy looks for `AGENTS.md`, `CLAUDE.md`, `docs` and `knowledge` in each repository, and points agents to what it finds. A base refers to that documentation instead of repeating it.

If it is good, skip the project's base. The workspace's base can be built from the documentation alone.

To look for other names, press `o`: on the home screen for every repository, or in a workspace for that one only. Names can be paths and use `*`, such as `handbook` or `*/knowledge`. They add to the default ones.

## Edit a base

Press `e` on a file to change it. The next update may rewrite what you wrote, so teach rules as [learnings](../learnings/) instead.

Bases stay small on purpose: up to 4,000 bytes in `index.md` and 8,000 in each other file, checked when the agent finishes.

## When a repository is missing

If the code depends on a repository the workspace does not have, the agent suggests it, with where it saw the dependency. The suggestion waits under Needs you. Accepting it clones and registers the repository if needed, and adds it to the workspace.

An agent can also propose [a project that does not exist yet](../workspaces/#projects-an-agent-proposes).
