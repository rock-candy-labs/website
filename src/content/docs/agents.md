---
title: Agents and conversations
group: Guides
order: 5
lead: Use any agent, several at once, and take the work from one to another.
related: [tasks, trust, commands]
---

## Several at once

Agents open inside Rock Candy, each in a terminal of its own. Start one, leave it working and start the next.

- `ctrl+]` comes back from an agent, with it still running.
- `ctrl+\` lists the open agents, from an agent or from any screen. `enter` goes to the one you used before, and a number goes straight to one.

![](media:agents)

The home screen lists the running agents, and says which are <span class="rc-state">working</span> and which are <span class="rc-state" data-state="waiting">waiting</span> for you. Opening one brings back its screen and history.

> Agents close with Rock Candy.
>
> It asks before quitting. You can continue the conversations later.

## The sound when one stops

A sound plays when an agent in the background stops working or closes. Without a sound player in the system, the terminal bell rings instead.

Set `ROCK_CANDY_BELL=terminal` to always use the bell, or `ROCK_CANDY_BELL=off` for silence.

## Conversations

A conversation is a named session without a task, to ask questions and plan. Press `a` on the home screen, for all your products, or in a workspace, for that one.

- **Come back:** press `enter` on it, even after you closed Rock Candy.
- **Rename:** press `r` on it under Running agents, while it is open.
- **Remove:** press `d`. It leaves the list, and the copy Rock Candy keeps is deleted. The agent keeps its own history.

Claude Code, Codex and Grok Build go back to their own conversation. The others start again from the notes they kept. The list stays on this machine.

If the conversation leads to a new project, the agent can [propose it](../workspaces/#projects-an-agent-proposes), and you decide whether to create it.

## Using any agent

Rock Candy knows how to open these agents. Install one and it shows up:

| Agent | Id, for `--agent` |
|---|---|
| Claude Code | `claude` |
| Codex | `codex` |
| Grok Build | `grok` |
| OpenCode | `opencode` |
| Antigravity | `agy` |
| Gemini CLI | `gemini` |

Any other program that runs in a terminal works too. Press `b` on the home screen to see your agents, then `n` to add one, or run:

```sh
rock-candy agent add "My Agent" --command 'my-agent {prompt}' --resume 'my-agent --continue' --folders '--add-dir {dir}'
```

Only the name and the command are required:

| Field | What it does | Without it |
|---|---|---|
| Command | Opens the agent. `{prompt}` is where the request goes. | Without `{prompt}`, the request goes into the context, and the agent starts when you send the first message. |
| Resume | Continues the last conversation of the folder where it runs. | Tasks do not offer to resume with this agent. |
| Folders | Gives access to one more folder, and is repeated for each one. | The agent may ask before it reads projects outside the task. |

No shell runs these commands, so variables and pipes do not work in them. Point to a script for that. The list stays on this machine and is never synced.

Every agent receives the same context, in `AGENTS.md`. Three things work only with Claude Code and Codex: [trusting folders](../trust/), listing [the agent's own skills](../tools/) and [analyzing an impact](../tasks/#when-a-task-reaches-another-workspace).

## Changing agents

When a subscription ends, or another agent suits the work better, take the work along:

- **In a task:** choose **Continue with another agent**, or run `rock-candy task continue <workspace> <task> --agent <id>`.
- **In a named conversation:** press `w` on it. The new agent gets a conversation of its own, next to the first.

The new agent reads what came before, checks the current state of the files, tells you where the work stopped and waits. The first conversation stays as it was. In a task, **Resume the earlier conversation** goes back to it.

What goes along depends on the agent you leave:

| From | What the new agent receives |
|---|---|
| Claude Code | What you both said, the files changed and the commands run, without their output. Rock Candy reads it from this machine, so it works without a subscription, and even after Claude Code is uninstalled. |
| Any other agent | The notes it was asked to keep as it worked: decisions, progress and what is missing. They carry less than a whole conversation, and depend on the agent writing them. |

> The text goes to the new agent's provider.
>
> That includes anything private in the conversation or in the notes.

Rock Candy also saves a copy when Claude Code closes, since Claude Code deletes old conversations, by default after 30 days. [Files and settings](../files/) says where copies and notes are.
