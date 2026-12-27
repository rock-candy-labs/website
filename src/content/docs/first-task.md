---
title: Your first task
group: Get started
order: 3
lead: From an empty Rock Candy to an agent working on a change across two repositories. It takes about ten minutes.
related: [tasks, knowledge, agents]
---

## Before you start

- [Install Rock Candy](../install/), and have an agent signed in, such as Claude Code or Codex. [Any agent](../agents/#using-any-agent) that runs in a terminal works.
- Have one or more git repositories on your machine.

The pictures show Library, a fictional product with four repositories: an app, and services for sign-in, the catalog of books and loans.

> Every screen lists its keys at the bottom.
>
> Press `?` on any screen to see all of them, and `esc` to go back.

## 1. Register your repositories

Run `rock-candy`. The home screen is empty, and each panel says which key fills it.

![](media:first-empty)

Press `p`, type the folder of a repository and press `enter`. A folder that holds several repositories registers them all at once. Rock Candy suggests folders as you type: the first `enter` takes the suggestion, the second one confirms.

![](media:first-register)

The repositories appear under Projects, still in no workspace.

![](media:first-projects)

> Setup offers to stop a question you would see a lot.
>
> Claude Code and Codex ask to trust each folder they open. You can accept the offer now or later: [trusted folders](../trust/) explains what it changes.

## 2. Create a workspace

A workspace is one product. Press `n`, type its name, press `tab` and write what the product does in a few words. Press `enter`.

![](media:first-workspace-form)

## 3. Add the projects to it

Select the workspace and press `enter` to open it. Press `p` and then `enter` on each project of this product. Press `esc` when you are done.

![](media:first-add-projects)

The workspace now lists its projects, and a knowledge base for each one, all <span class="rc-state" data-state="empty">not built</span>.

![](media:first-workspace)

## 4. Build the knowledge

Select a project under Knowledge and press `enter`. Rock Candy asks "Build the base now? An agent reads the code and uses your tokens." Press `enter` to say yes.

An agent reads the project and writes a short base. When it finishes, the base shows <span class="rc-state" data-state="current">current</span>. Do the same for each project, and last for "How the projects relate", which is the workspace's own base.

> A base costs tokens once, and saves explaining after.
>
> If a repository already has good documentation for agents, you can skip its base. See [knowledge](../knowledge/).

## 5. Create a task

In the workspace, press `n`. Give the task a title, and describe it in your own words if you like. `enter` starts a new line, `tab` moves to the next field and `ctrl+s` saves.

![](media:first-task-form)

The task opens. Press `p` and add the projects it touches. Each one gets its own worktree, on a branch called `task/raise-the-loan-limit-to-5`, so nothing changes in your own working folders.

![](media:task)

## 6. Run it

Choose how the agent works this time:

- **Plan** writes `plan.md` and changes no code. You can edit the plan before you go on.
- **Plan and execute** writes the plan and works on it.
- **Execute** goes straight to work.
- **Just open** gives the agent the context and waits for you.

Press `v` first to see the command, the request and the full context it gets. Press `enter` to open the agent.

## 7. Come back while it works

The agent opens inside Rock Candy. Press `ctrl+]` to come back: the agent keeps running. The home screen shows it as <span class="rc-state">agent working</span>, and as <span class="rc-state" data-state="waiting">agent waiting</span> when it needs you. A sound plays when an agent in the background stops.

![](media:hero)

Press `ctrl+\` to switch between open agents.

## 8. Teach it once

When you correct an agent, it suggests what you said as a learning. The learning waits on the home screen, under Needs you. Press `enter` on it and choose where it applies: one project, one workspace or everything.

![](media:learning)

From then on, every session there reads it.

## Next

- [Tasks](../tasks/): states, archiving and changes that reach another workspace.
- [Knowledge](../knowledge/): how bases stay current.
- [Agents and conversations](../agents/): several agents at once.
