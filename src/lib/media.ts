// Every picture of the product on the site, in one place.
//
// Today they are captures of the real program with fictional data, made by
// scripts/captures (see its README). To replace one, change its entry here:
// a new src for a real capture, or a video (with a poster and captions) for a
// narrated one. The pages never name the files themselves.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Media {
  src: string;          // inside public/
  alt: string;          // what the picture shows, for people who cannot see it
  fictional: boolean;   // says "fictional data" under it
  video?: { src: string; captions: string }; // a narrated video: mp4 and WebVTT captions, inside public/
}

export const media = {
  hero: { src: 'captures/home.png', fictional: true,
    alt: 'The home screen of Rock Candy in a terminal: two workspaces, five projects, two running agents, one working and one waiting, a learning that needs approval and five open tasks with their state.' },
  workspace: { src: 'captures/workspace.png', fictional: true,
    alt: 'The Library workspace: its four projects, three knowledge bases (current, not built and outdated by 2 commits), a document, two tools, a conversation waiting and four tasks.' },
  knowledge: { src: 'captures/knowledge.png', fictional: true,
    alt: 'The knowledge base of loans-service: index.md, the map, a file about renewals and the state file, with the key to update the base because it is 2 commits behind.' },
  learning: { src: 'captures/learning.png', fictional: true,
    alt: 'A suggested learning, "Due dates count weekends. Do not skip them.", with the places it can be approved for: the suggested project first, then everything, each workspace and each project.' },
  task: { src: 'captures/task.png', fictional: true,
    alt: 'The task "Raise the loan limit to 5", in loans-service and web-app, with four ways to run it: plan, plan and execute, execute, or just open the agent.' },
  agents: { src: 'captures/switch.png', fictional: true,
    alt: 'The list of running agents opened with ctrl+backslash: a task with its agent working and a conversation whose agent waits, numbered 1 and 2.' },
  // The first task, from empty data (docs/first-task).
  'first-empty': { src: 'captures/first-empty.png', fictional: true,
    alt: 'The home screen with no data: no workspaces, projects, tasks or tools yet, each panel naming the key that fills it, and a setup offer to stop agents asking to trust each folder.' },
  'first-register': { src: 'captures/first-register.png', fictional: true,
    alt: 'The Register project form with a folder of repositories typed in, and an optional name.' },
  'first-projects': { src: 'captures/first-projects.png', fictional: true,
    alt: 'The home screen after registering a folder: five projects, each in no workspace.' },
  'first-workspace-form': { src: 'captures/first-workspace-form.png', fictional: true,
    alt: 'The New workspace form, with the name Library and the description Book search and loans.' },
  'first-add-projects': { src: 'captures/first-add-projects.png', fictional: true,
    alt: 'Adding projects to the Library workspace: a list of the five registered projects, with "press enter on each one to add, then esc".' },
  'first-workspace': { src: 'captures/first-workspace.png', fictional: true,
    alt: 'The Library workspace with four projects, and five knowledge bases, all not built: one for how the projects relate and one per project.' },
  'first-task-form': { src: 'captures/first-task-form.png', fictional: true,
    alt: 'The New task form, with the title Raise the loan limit to 5, a description in plain words and an optional card or document.' },
} satisfies Record<string, Media>;

/** Width and height of a PNG in public/, so the page keeps its place while it loads. */
export function size(src: string) {
  const png = readFileSync(join(process.cwd(), 'public', src)) // builds run from the site's folder;
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}
