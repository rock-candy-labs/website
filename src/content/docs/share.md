---
title: Share a workspace
group: Guides
order: 10
lead: Send a workspace, with its knowledge and tools, as one file.
draft: true
---

```sh
rock-candy workspace export my-product my-product.zip
rock-candy workspace import my-product.zip
```

The file has everything in that workspace and its projects' registrations and knowledge. Global content, project setup commands and hidden files are left out. Review it for sensitive data before sending, and review instructions and tools before using what you receive. The other person needs access to the repositories.
