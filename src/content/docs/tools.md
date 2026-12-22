---
title: Tools and skills
group: Guides
order: 7
lead: Reusable routines: a script, a prompt for the agent, or both.
draft: true
---

A tool is a reusable routine, global or of one workspace:

- **script:** runs in the terminal and receives the parameters in order (`$1`, `$2`...)
- **prompt:** opens the agent on a routine
- **prompt + script:** the agent follows the routine and uses the script

A tool with a prompt is also a skill: each time an agent opens, Rock Candy writes it to `.claude/skills` and `.agents/skills` in the agent's folder, so Claude Code (`/name`) and Codex (`$name`) offer it by name. Edit it in Rock Candy; the written copies are replaced.

The home and workspace screens also list your agents' own skills, from `~/.claude/skills` and `~/.agents/skills`. Enter opens an agent with that screen's context already running the skill, asking first for arguments when the skill takes them. On the home screen, press `r` on a running agent to rename it, and `w` on a skill's to keep it as a conversation, without closing it: it joins the conversations of the workspace it runs in, or the global ones when it came from the home screen, since the agent continues a session only in the folder where it started.

Files are copied into the tool's folder. If a script needs other files, copy them there too. A script runs in that folder, not in a repository: take a repository's path as a parameter. Every parameter is required and arrives as one argument, spaces included; there are no defaults. With a prompt, the values go to the agent as `name: value` lines instead. Do not store credentials in tools; take their path as a parameter.
