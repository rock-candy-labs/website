# Captures

The pictures of the product on the site are the real Rock Candy, with fictional data. They are placeholders: replace them with real captures, or with narrated videos, in `src/lib/media.ts`.

To make them again, with a checkout of `rock-candy` next to this repository and Go installed:

```sh
pip install pyte pillow
scripts/captures/setup.sh       # the scene, in /tmp/rock-candy/demo
python3 scripts/captures/capture.py
```

- `setup.sh` runs `rock-candy/scripts/demo.sh` and adds knowledge bases in every state, a learning to approve and tasks in every state. It uses a HOME of its own, so your Claude Code and Codex settings are never read or changed.
- `capture.py` opens Rock Candy in a virtual terminal of 120 by 32, presses the keys of each scene and draws the screen in Commit Mono into `public/captures`. The agent is a fake one, written by `setup.sh`.
- `python3 scripts/captures/capture.py --show` also prints each screen as text, and `capture.py explore <keys>...` prints the screen after each key, to write a new scene.

| Picture | Scene | Used for |
|---|---|---|
| `home.png` | the home screen with two agents, a learning and five tasks | the top of the home page |
| `workspace.png` | the Library workspace | How it works, step 1 |
| `knowledge.png` | the knowledge base of loans-service, 2 commits behind | How it works, step 2 |
| `learning.png` | a learning waiting for approval | How it works, step 3 |
| `task.png` | the ways to run a task | How it works, step 4 |
| `switch.png` | the list of running agents, from `ctrl+\` | Several agents, one terminal |
| `first-*.png` | the first task from empty data, one per step (`python capture.py tutorial`) | docs: Your first task |
