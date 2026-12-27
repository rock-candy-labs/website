---
title: Share a workspace
group: Guides
order: 10
lead: Send a workspace, with its knowledge and tools, as one file.
related: [sync, workspaces, tools]
---

## Export

Press `x` in the workspace, or run:

```sh
rock-candy workspace export library library.zip
```

## What the file has

| Included | Left out |
|---|---|
| Tasks, documents, links, instructions and tools of the workspace | Global instructions, tools and learnings |
| Knowledge and learnings of the workspace and its projects | The repositories themselves, and the setup commands of the projects |
| The name and git address of each project | Hidden files, conversations, agents' notes and the agents you added |

> Review the file before you send it.
>
> Look for private data in documents, tools and tasks.

A project without a git address cannot be cloned by the other person. The export names those projects.

## Import

Press `i` on the home screen, or run:

```sh
rock-candy workspace import library.zip
```

Rock Candy adds the workspace and clones the projects you do not have, so you need access to their repositories. Projects you already have are reused, with your own knowledge.

If you already have a workspace with that name, add `--name` with another one.

> Review instructions, prompts and scripts before you use them.
>
> Agents follow them on your machine. Projects come without a setup command: set your own if one needs it.
