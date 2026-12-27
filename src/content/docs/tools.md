---
title: Tools and skills
group: Guides
order: 7
lead: Routines you reuse: a script, a prompt for the agent, or both.
related: [instructions, agents, commands]
---

## Choose a kind

| Kind | What it does |
|---|---|
| Script | Fixed steps. Runs in the terminal, without an agent. |
| Prompt | A routine an agent follows. |
| Prompt + script | The agent follows the routine and uses the script. |

## Add a tool

Press `t` on the home screen for a tool available everywhere, or in a workspace for that one only. Choose the kind, then fill in:

- **Name.**
- **When to use it:** helps agents know what it is for.
- **Parameters:** what it asks for each time, separated by commas.
- **Changes data?** Yes, unless you say no. A script asks you before running, and an agent is told to show what will change and wait for you.
- **Script file, prompt file:** copied into the tool's folder. Leave one empty to write it now in your editor.

Press `enter` on a tool to run it, or to edit its files.

## Write a script

- Parameters arrive in order: `$1`, `$2` and so on. Every one is required, and arrives as one argument, spaces included.
- It runs in the tool's folder, not in a repository. Take the repository's path as a parameter.
- If it needs other files, copy them into the tool's folder too.

> Do not store credentials in tools.
>
> Tools are synced and shared with their workspace. Take the path of the credentials as a parameter.

## Use a tool from inside an agent

A tool with a prompt is also a skill. Claude Code offers it as `/name`, and Codex as `$name`. Rock Candy writes it again each time an agent opens, so edit it in Rock Candy and not in the agent's folder.

Any agent also gets the list of tools in its context, so you can ask for one by name.

## Skills you already have

The home and workspace screens list the skills of Claude Code and Codex, from `~/.claude/skills` and `~/.agents/skills`. Skills of other agents are not listed.

Press `enter` on one to open its agent, already running the skill with that screen's context. If the skill takes arguments, Rock Candy asks for them.

To continue it later, press `w` on it under Running agents, on the home screen. It becomes a [conversation](../agents/#conversations), and stays open.

## From the command line

```sh
rock-candy tool add "Check loans" --workspace library --script check.sh --param file
rock-candy tool run check-loans --workspace library -- data.csv
```
