---
title: Knowledge
group: Guides
order: 2
lead: Short bases that tell an agent how each project works, and how the projects relate.
draft: true
---

Repositories often have their own documentation for agents. Rock Candy looks for `AGENTS.md`, `CLAUDE.md`, `docs` and `knowledge` in each one. Press `o` on the home screen to add names used across your company, or in a workspace to add names used only there, such as `handbook` or `*/knowledge`. The lists add up. What is found is pointed to in every session, and a knowledge base built for the project refers to it instead of repeating it. When that documentation is good, skip the project's base: the workspace's base can be built from the documentation alone.

A base is a short `index.md` plus small files by subject, with size limits that are checked when it is saved. Agents receive the workspace's index and open the rest only when needed. A base records the commit it was built from, shows when it is outdated and is updated from what changed. Press `f` in a project or workspace to fetch the remotes, since the status only knows what was already fetched.

When an agent finds that the code depends on a repository the workspace does not have, it suggests adding it, with where it saw the dependency. Approving clones and registers it if needed, and adds it to the workspace.
