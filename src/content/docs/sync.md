---
title: Sync across machines
group: Guides
order: 9
lead: Keep your Rock Candy data in a private git repository of yours.
draft: true
---

```sh
rock-candy sync init git@github.com:you/state.git     # first time
rock-candy sync                                       # sends, receives and clones what is missing
rock-candy sync clone git@github.com:you/state.git    # on the new machine
```

Use a **private** repository. Task folders, clones and this machine's paths are not sent. To leave out more, add rules in the `.gitignore` format to `~/.rock-candy/ignore`, which is synced too; what was sent before leaves the repository on the next sync and stays on the machine. `rock-candy sync status` shows what the next sync sends and ignores.
