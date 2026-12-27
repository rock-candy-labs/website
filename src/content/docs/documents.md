---
title: Documents and links
group: Guides
order: 8
lead: Give agents your documents, and read them without leaving the terminal.
related: [workspaces, knowledge, files]
---

## Add documents and links

Press `l` in a workspace, then choose:

- **A link:** a web address, such as a card or a page.
- **One file:** copied into the workspace.
- **Several at once:** pick files and repositories from a folder. Documents join the workspace, and repositories become its projects.

To pick several, press `space` on each one, or filter with `/` and press `a` to select all shown. `enter` opens a folder, and `s` adds what you selected.

Agents receive the list of documents and links in every session of the workspace.

## Which copy to edit

Rock Candy keeps a copy in the workspace's `docs` folder, and refreshes it from the original when you [sync](../sync/) or [export](../share/).

> Edit the original while it exists.
>
> Changes made in the copy are replaced by the original.

Any other file in that folder shows up by itself, including documents an agent wrote.

## Read inside Rock Candy

Press `enter` on a document, a knowledge base or a project's documentation. Markdown is formatted, and folders open as lists.

| Key | What it does |
|---|---|
| `/` | Searches the text. |
| `n` | Goes to the next match. |
| `e` | Opens the file in your editor. |
| `o` | Opens its Mermaid diagrams in the browser. The drawing library comes from the internet. |

`enter` on a link opens it in your default browser.

## Choose your editor

Rock Candy uses `ROCK_CANDY_EDITOR`, then `VISUAL`, then `EDITOR`. Without them, it looks for nano, vim or vi.

A graphical editor needs to wait for the file to close:

```sh
export ROCK_CANDY_EDITOR="code --wait"
```
