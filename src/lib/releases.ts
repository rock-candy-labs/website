// Every version, the latest first. Written here by hand: the release notes on
// GitHub only link the commits. The changelog shows them all, and the top of
// every page shows the latest one that has a date.
export const releases = [
  {
    version: 'v0.4.0', date: '28 December 2026', title: 'From an idea to a project',
    items: [
      'Write documents inside a workspace, even before it has projects: press l, choose A new document and type a title. It opens in your editor, and agents receive it with the other documents of the workspace.',
      'Agents can propose a project that does not exist yet, with a name and the reason. It waits under Needs you, and you choose the folder to create it in. Nothing is created before you approve it. In the terminal, use rock-candy inbox approve with --in.',
      'Register a folder without git, to try something out before versioning it. Tasks work directly in the folder, and the task lists the others that change the same files. Start git whenever you want, in the project or with rock-candy project init: after your first commit, new tasks get worktrees.',
      'A folder inside a repository no longer registers the whole repository without asking. On the command line, project add --folder registers only the folder.',
      'A project that gets a remote after it was registered is noticed, and sync names the projects that another machine cannot clone.',
      'A task in a repository without commits works in its folder, instead of failing.',
      'Press i in a project, workspace or task to open its folder in Cursor, VS Code, Zed, Windsurf, VSCodium, Sublime Text or any other graphical editor. Rock Candy asks which one the first time, and I changes it.',
      'Adding a file no longer replaces a document with the same name that was written in the workspace by an agent.',
    ],
  },
  {
    version: 'v0.3.2', date: '28 December 2026', title: 'No more freezes',
    items: [
      'The interface no longer freezes when an agent finishes building a knowledge base, and agents, tools and editors opened from Rock Candy receive every key.',
      'An agent that ends badly while building a base, or when opened by a tool, no longer leaves the terminal with the mouse and keyboard modes on.',
    ],
  },
  {
    version: 'v0.3.1', date: '27 December 2026', title: 'Safer exports',
    items: [
      'An exported workspace no longer has the setup commands of its projects. Files exported with earlier versions may have them, so check those for passwords before you share them.',
    ],
  },
  {
    version: 'v0.3.0', date: '27 December 2026', title: 'Any agent',
    items: [
      'Grok Build, OpenCode, Antigravity and Gemini CLI open from Rock Candy, besides Claude Code and Codex. Press b on the home screen, or run rock-candy agent add, to add any other program that runs in a terminal.',
      'Continue a task or a named conversation with another agent. From Claude Code, the conversation goes along. From the others, the notes they were asked to keep.',
      'Rock Candy keeps a copy of Claude Code conversations in tasks and named conversations when the agent closes. The copies stay on this machine.',
      'New commands: agent list, agent add, agent remove and task continue.',
    ],
  },
  {
    version: 'v0.2.0', date: '21 December 2026', title: 'A look of its own',
    items: [
      'The interface shows the ( rock candy ) badge, new colors and the same marks as this site: ○ ◐ ● for knowledge, » ? ! ✓ for work.',
      'The colors muted, waiting, warning, error and done replace soft, yellow, orange, red and green. The old names still work.',
      'The name and logo are left out of the MIT license.',
    ],
  },
  {
    version: 'v0.1.0', date: '21 December 2026', title: 'The first release',
    groups: [
      ['Workspaces and tasks', ['Workspaces that group the repositories, documents, instructions and tools of a product.', 'Tasks with a worktree and a branch in every project they touch, planned, executed or both.', 'The state of each task read from git, and a warning when a task may affect another workspace.']],
      ['Agents', ['Claude Code and Codex inside Rock Candy, several at once: ctrl+] comes back, ctrl+\\ switches, and a sound when one stops.', 'Named conversations, kept until you remove them.', 'A preview of the command, request and context before an agent opens.']],
      ['Knowledge', ['Short knowledge bases for each project and workspace, marked when the code moved on.', 'Learnings suggested by agents and kept once you approve them.', 'Repositories an agent finds the code depends on, suggested for the workspace.']],
      ['Everything else', ['Tools and skills for Claude Code and Codex.', 'Documents and diagrams read inside Rock Candy, and links opened in the browser.', 'Sync through your own private git repository, and workspaces shared as one file.', 'Search with /, the mouse, themes, and every key listed with ?.']],
    ],
  },
] as const;

export const latest = releases.find((r) => r.date)!.version;
