#!/usr/bin/env python3
"""Drives the real Rock Candy in a virtual terminal and saves screens as PNG.

Run setup.sh first. Needs Python 3 with pyte and Pillow:
  pip install pyte pillow
  python3 capture.py            # every scene, into public/captures
  python3 capture.py home       # one scene
  python3 capture.py --show ... # also print each screen as text
"""
import os, pty, select, sys, time, signal
from pathlib import Path
import pyte
from PIL import Image, ImageDraw, ImageFont

DEMO = Path('/tmp/rock-candy/demo')
SITE = Path(__file__).resolve().parents[2]
OUT = SITE / 'public' / 'captures'
FONTS = SITE / 'src' / 'fonts'
COLS, ROWS = 120, 32
SHOW = '--show' in sys.argv

# The terminal of the pictures: dark, like most of the people who use it.
INK, PAPER = '#F3E9EC', '#1F1518'
NAMED = {'black': '#1F1518', 'red': '#FF8577', 'green': '#7FD1AB', 'brown': '#F2C552', 'yellow': '#F2C552',
         'blue': '#86BDF2', 'magenta': '#F7A1B9', 'cyan': '#86BDF2', 'white': '#F3E9EC'}

def color(value, default):
    if value == 'default':
        return default
    if value in NAMED:
        return NAMED[value]
    if len(value) == 6:
        return '#' + value
    return default

class Term:
    def __init__(self, home='home'):
        env = dict(os.environ, ROCK_CANDY_HOME=str(DEMO / home), HOME=str(DEMO / 'user'),
                   CLAUDE_CONFIG_DIR=str(DEMO / 'user/.claude'), PATH=f"{DEMO}/bin:/usr/bin:/bin",
                   TERM='xterm-256color', COLORTERM='truecolor', COLORFGBG='15;0', ROCK_CANDY_BELL='off', LANG='C.UTF-8')
        env.pop('NO_COLOR', None)
        self.screen = pyte.Screen(COLS, ROWS)
        self.stream = pyte.ByteStream(self.screen)
        self.pid, self.fd = pty.fork()
        if self.pid == 0:
            os.execve(str(DEMO / 'rock-candy'), ['rock-candy'], env)
        import fcntl, termios, struct
        fcntl.ioctl(self.fd, termios.TIOCSWINSZ, struct.pack('HHHH', ROWS, COLS, 0, 0))

    def pump(self, seconds):
        end = time.time() + seconds
        while (left := end - time.time()) > 0:
            r, _, _ = select.select([self.fd], [], [], left)
            if r:
                try:
                    data = os.read(self.fd, 65536)
                except OSError:
                    return
                # Answer the background color query, as a dark terminal would
                if b'\x1b]11;?' in data:
                    os.write(self.fd, b'\x1b]11;rgb:1f1f/1515/1818\x1b\\')
                if b'\x1b[6n' in data:
                    os.write(self.fd, f'\x1b[{self.screen.cursor.y + 1};{self.screen.cursor.x + 1}R'.encode())
                self.stream.feed(data)

    def text(self):
        return '\n'.join(self.screen.display)

    def wait(self, what, seconds=8):
        end = time.time() + seconds
        while time.time() < end:
            self.pump(0.1)
            if what in self.text():
                self.pump(0.4)
                return
        sys.exit(f'Did not see {what!r}. The screen was:\n{self.text()}')

    def keys(self, *keys, pause=0.35):
        for k in keys:
            os.write(self.fd, k.encode() if isinstance(k, str) else k)
            self.pump(pause)

    def close(self):
        os.kill(self.pid, signal.SIGKILL)
        os.waitpid(self.pid, 0)

def render(screen, path):
    """Draws the screen, cell by cell, in Commit Mono, trimmed to the rows used."""
    size = 26
    regular = ImageFont.truetype(str(FONTS / 'commit-mono-latin-400-normal.woff2'), size)
    bold = ImageFont.truetype(str(FONTS / 'commit-mono-latin-700-normal.woff2'), size)
    cw, ch = regular.getlength('M'), int(size * 1.62)
    # The rows with something on them; a long empty run before the keys becomes one row.
    used = [y for y in range(ROWS) if screen.display[y].strip()]
    rows = [y for y in range(used[-1] + 1) if y in used or (y + 1 in used and y - 1 in used) or y < used[0] + 3]
    if used[-1] - 1 not in used:
        rows.insert(rows.index(used[-1]), -1)
    pad = 36
    img = Image.new('RGB', (int(COLS * cw + pad * 2), len(rows) * ch + pad * 2), PAPER)
    draw = ImageDraw.Draw(img)
    for i, y in enumerate(rows):
        if y < 0:
            continue
        row = screen.buffer[y]
        for x in range(COLS):
            c = row[x]
            fg, bg = color(c.fg, INK), color(c.bg, PAPER)
            if c.reverse:
                fg, bg = bg, fg
            left, top = pad + x * cw, pad + i * ch
            if bg != PAPER:
                draw.rectangle([left, top, left + cw + 0.5, top + ch], fill=bg)
            if c.data.strip():
                if c.data in '│┌┐└┘├┤─┬┴┼▌':
                    draw_box(draw, c.data, left, top, cw, ch, fg)
                else:
                    draw.text((left, top + ch / 2), c.data, font=bold if c.bold else regular, fill=fg, anchor='lm')
    img.save(path, optimize=True)

def draw_box(draw, c, x, y, w, h, fill):
    """Box lines drawn as shapes, so they join between rows whatever the line height."""
    t = 2
    cx, cy = x + w / 2, y + h / 2
    if c == '▌':
        draw.rectangle([x, y, x + w / 2, y + h], fill=fill); return
    if c in '─┌┐└┘├┤┬┴┼':
        l = x if c in '─┐┘┤┬┴┼' else cx
        r = x + w if c in '─┌└├┬┴┼' else cx
        draw.rectangle([l, cy - t / 2, r, cy + t / 2], fill=fill)
    if c in '│┌┐└┘├┤┬┴┼':
        top = y if c in '│└┘├┤┴┼' else cy
        bottom = y + h if c in '│┌┐├┤┬┼' else cy
        draw.rectangle([cx - t / 2, top, cx + t / 2, bottom], fill=fill)

ENTER, ESC, BACK, SWITCH = '\r', '\x1b', '\x1d', '\x1c'  # ctrl+] comes back, ctrl+\ switches

def explore(t, steps):
    for s in steps:
        t.keys(s, pause=0.8)
        print('=' * COLS, repr(s)); print(t.text())

LEFT, RIGHT, DOWN, UP, CLEAR = '\x1b[D', '\x1b[C', 'j', 'k', '\x15'

def shot(t, name):
    OUT.mkdir(parents=True, exist_ok=True)
    render(t.screen, OUT / f'{name}.png')
    if SHOW:
        print('=' * 20, name); print('\n'.join(l.rstrip() for l in t.text().splitlines()))
    print('saved', (OUT / f'{name}.png').relative_to(SITE))

def scenes(t):
    """One session, from the home screen. Each step waits for what it expects to see."""
    t.wait('Open tasks')
    t.keys(DOWN, ENTER); t.wait('Just open')          # the first task: Raise the loan limit to 5
    shot(t, 'task')
    t.keys(DOWN, DOWN, DOWN, ENTER); t.wait('Fake agent')
    t.keys('work' + ENTER, pause=2.5); t.keys(BACK); t.wait('agent working')
    t.keys(ESC); t.wait('Running agents')

    t.keys(LEFT, DOWN, ENTER); t.wait('Book search and loans')   # the Library workspace
    t.keys('a'); t.wait('Name:'); t.keys(CLEAR, 'How do loans work today?', ENTER); t.wait('Fake agent')
    t.keys('How many books can a reader borrow?' + ENTER); t.wait('stops at three')
    t.pump(3); t.keys(BACK); t.wait('agent waiting'); shot(t, 'workspace')

    t.keys(LEFT, *[DOWN] * 6, ENTER); t.wait('renewals.md'); shot(t, 'knowledge')   # loans-service's base
    t.keys(ESC); t.wait('Book search and loans')

    t.keys(ESC); t.wait('Running agents · 2'); t.keys(RIGHT); shot(t, 'home')
    t.keys(DOWN, DOWN, ENTER); t.wait('Approve for'); shot(t, 'learning')
    t.keys(ESC); t.wait('Running agents · 2')
    t.keys(SWITCH); t.wait('Raise the loan limit'); shot(t, 'switch')

def tutorial(t):
    """The first task, from empty data: one capture per step of docs/first-task."""
    t.wait('None yet. Press p'); shot(t, 'first-empty')
    t.keys('p'); t.wait('Folder, folder of repositories'); t.keys(str(DEMO / 'repos')); t.pump(0.5); t.keys(ENTER)
    shot(t, 'first-register'); t.keys(ENTER); t.wait('in no workspace'); shot(t, 'first-projects')
    t.keys('n'); t.wait('New workspace'); t.keys('Library', '\t', 'Book search and loans'); shot(t, 'first-workspace-form')
    t.keys(ENTER); t.wait('0 projects'); t.keys(LEFT, ENTER); t.wait('Book search and loans')
    t.keys('p'); t.wait('Press enter on each one'); shot(t, 'first-add-projects')
    t.keys(ENTER, ENTER, DOWN, ENTER, ENTER, ESC); t.wait('Knowledge · 5'); shot(t, 'first-workspace')
    t.keys(*[DOWN] * 4, ENTER); t.wait('Build the base now?'); t.keys(ESC); t.wait('Knowledge · 5')
    t.keys('n'); t.wait('New task in library'); t.keys('Raise the loan limit to 5', ENTER, 'Readers may borrow five books at a time instead of three.')
    shot(t, 'first-task-form')

if __name__ == '__main__':
    fresh = sys.argv[1:2] in (['explore-fresh'], ['tutorial'])
    t = Term('fresh' if fresh else 'home')
    try:
        if sys.argv[1:2] in (['explore'], ['explore-fresh']):  # print the screen after each key
            t.wait('Home'); print(t.text())
            explore(t, [a.encode().decode('unicode_escape') for a in sys.argv[2:]])
        else:
            tutorial(t) if fresh else scenes(t)
    finally:
        t.close()
