---
title: Documents and links
group: Guides
order: 8
lead: Give agents your documents, and read them without leaving the terminal.
related: [workspaces, knowledge, files]
---

## Write a new document

A workspace can hold ideas before there is any project. Press `l` in it, choose **A new document** and type a title.

Rock Candy creates a Markdown file in the workspace's `docs` folder, with the title as its heading, and opens it in [your editor](#choose-your-editor). The file is named after the title, and gets a number when that name is taken, so nothing is replaced.

Write as many as you want, in any format. Rename them, or move them into subfolders of `docs`, as you prefer. To change one later, press `enter` on it, then `e`.

## Add documents and links

To bring in something that already exists, press `l` in a workspace, then choose:

- **A link:** a web address, such as a card or a page.
- **One file:** copied into the workspace.
- **Several at once:** pick files and repositories from a folder. Documents join the workspace, and repositories become its projects.

To pick several, press `space` on each one, or filter with `/` and press `a` to select all shown. `enter` opens a folder, and `s` adds what you selected.

Agents receive the list of documents and links in every session of the workspace.

## Which copy to edit

Rock Candy keeps a copy of each file you add in the workspace's `docs` folder, and refreshes it from the original when you [sync](../sync/) or [export](../share/).

> Edit the original while it exists.
>
> Changes made in the copy are replaced by the original.

Any other file in that folder shows up by itself, including documents you wrote in Rock Candy and those an agent wrote. They have no original, so edit them there.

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
