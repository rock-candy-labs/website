---
title: Documents and links
group: Guides
order: 8
lead: Read documents, bases and diagrams without leaving the terminal.
draft: true
---

Enter on a link opens it in the default browser (`open` on macOS, `xdg-open` on Linux). Press enter on a document, a knowledge base or a project's docs to read them inside Rock Candy: markdown is formatted, `/` searches the text and `n` goes to the next match, `o` opens the document's mermaid diagrams in the browser, which draws them (only the drawing library comes from the internet), and `e` opens the file in your editor: `ROCK_CANDY_EDITOR`, otherwise `VISUAL` or `EDITOR`, otherwise nano, vim or vi. A graphical editor needs to wait for the file to close, as in `ROCK_CANDY_EDITOR="code --wait"`. Folders open as lists, without going above the folder that was opened. An agent updating a base may rewrite your edits there, so teach rules as learnings instead.

Press `l` in a workspace to add a link, one file, or several at once. Several at once lists a folder: mark documents and repositories with space, or filter with `/` and press `a` to mark every match, move between folders with enter, then press `s`. Documents are added to the workspace and repositories become its projects. A document whose name is taken gets its folder's name in front, as in `sub-README.md`.

Added documents are copied to the workspace's `docs` folder, and the copy is refreshed from the original on sync and export, so edit the original while it exists. Any other file in that folder, including those written by an agent, shows up by itself.
