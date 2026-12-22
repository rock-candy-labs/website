---
title: Agents and conversations
group: Guides
order: 5
lead: Several agents at once, in one terminal, and conversations to come back to.
draft: true
---

Agents open inside Rock Candy, each in a terminal of its own, so several stay open at once. Press `ctrl+]` in an agent to come back with it still running, or `ctrl+\` to switch to another: it lists the open agents, numbered, with the one used before selected, so `ctrl+\` then enter goes back and forth between two, and a number goes straight to one. `ctrl+\` works anywhere in Rock Candy too. The home screen lists the running agents, and tasks and workspaces show whether theirs is working or waiting. Opening it again brings back its screen and history. When an agent in the background stops working or closes, Rock Candy plays the system's sound (`afplay`, `pw-play`, `paplay` or `canberra-gtk-play`), or rings the terminal bell when there is none. `ROCK_CANDY_BELL=terminal` always rings the bell, and `ROCK_CANDY_BELL=off` stays silent. Agents close with Rock Candy, which asks before quitting. Linux and macOS only.

## Conversations

Press `a` on the home screen or in a workspace to start a named conversation, to ask questions and plan without a task. Conversations stay listed, on this machine, until you remove them with `d`; enter goes back to one while it is open and continues it after it closed, even after Rock Candy did. Claude Code takes the conversation's id from Rock Candy; for Codex, Rock Candy finds it in Codex's own records. Press `?` on any screen to see every key.
