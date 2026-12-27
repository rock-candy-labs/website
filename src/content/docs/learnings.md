---
title: Learnings
group: Guides
order: 3
lead: What you teach an agent, kept once you approve it.
related: [knowledge, instructions, first-task]
---

## How a learning starts

When you correct or teach an agent something that will matter again, it suggests one short sentence, such as "Due dates count weekends. Do not skip them."

Nothing is kept until you approve it. The suggestion waits on the home screen, under Needs you.

![](media:learning)

## Approve, rewrite or discard

Press `enter` on the suggestion to open it, then:

- **Approve:** choose where it applies and press `enter`. The place the agent suggested comes first.
- **Rewrite:** press `e` to change the sentence and approve it for the suggested place.
- **Discard:** press `x`.

## Choose where it applies

| Place | Who reads it |
|---|---|
| `global` | Every session. |
| `workspace:<id>` | Every session in that workspace. |
| `project:<id>` | Every task that touches that project. Other sessions are told where to find it. |

If two rules conflict, the narrower one wins: project, then workspace, then global.

## Change or remove one

Learnings are lines in a `learnings.md` file. For a project or workspace, open **Learnings** under Knowledge and press `e`. For the global ones, edit `~/.rock-candy/global/knowledge/learnings.md`.

## Suggest one yourself

```sh
rock-candy learn "Due dates count weekends. Do not skip them." --scope project:loans-service
```

It also waits for your approval. A learning has up to 300 characters.
