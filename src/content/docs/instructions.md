---
title: Instructions
group: Guides
order: 6
lead: Your standards, and your routine for the start, middle and end of every task.
related: [learnings, tasks, tools]
---

## Write them

Press `e` on the home screen for instructions that apply everywhere, or in a workspace for that one only. The file opens in your editor with three headings:

```md
# Start
Move the card to "In progress".

# During
Write a test for each rule you change.

# End
Open a pull request and link the card.
```

This is an example. Write only what you need, and add other headings if you like.

## How agents use them

- Every session receives them, in tasks and conversations, whatever the way you run the task.
- A workspace's instructions add to the global ones. If two conflict, the workspace's win.
- Agents follow them with their own tools and MCP servers. To move a card, for example, the agent needs access to your board.

Press `v` before opening an agent to see the instructions inside the full context.

## Instructions, learnings or tools

| Use | For |
|---|---|
| Instructions | How you work: standards and steps you always want. |
| [Learnings](../learnings/) | One rule about the product, suggested by an agent and approved by you. |
| [Tools](../tools/) | A routine you run only when you ask for it. |

## From the command line

```sh
rock-candy instructions --workspace library
```
