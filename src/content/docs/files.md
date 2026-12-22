---
title: Files and settings
group: Reference
order: 3
lead: Where Rock Candy keeps its data, and the settings it reads.
draft: true
---

Everything is plain YAML and Markdown in `~/.rock-candy`, or in `$ROCK_CANDY_HOME`. When a later version changes the layout, an older one refuses to open or sync that data instead of damaging it, and asks to be updated: update Rock Candy on every machine that syncs. Temporary checkouts go to `/tmp/rock-candy`.
