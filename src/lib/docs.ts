// The documentation lives in src/content/docs, one Markdown file per page.
//
// Each file starts with a few lines between --- marks:
//   title, group (Get started, Guides or Reference), order inside the group,
//   lead (one sentence under the title), related (other pages, by file name)
//   and draft: true while the page still holds the old guide's text.
// In the text, ![](media:name) shows a picture from src/lib/media.ts, and a
// quote becomes a note: its first paragraph is the note's title.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Marked, type Tokens } from 'marked';
import { media, size, type Media } from './media';
import { link, repo } from './site';

export interface Heading { id: string; text: string }
export interface Page {
  slug: string; title: string; group: string; order: number; lead: string;
  related: string[]; draft: boolean; body: string; headings: Heading[];
}

export const groups = ['Get started', 'Guides', 'Reference'];
const folder = join(process.cwd(), 'src/content/docs'); // builds run from the site's folder

function read(file: string): Page {
  const text = readFileSync(join(folder, file), 'utf8');
  const [, head, markdown] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!head) throw new Error(`${file} has no --- lines at the top`);
  const field = Object.fromEntries(head.split('\n').map((line) => {
    const [, key, value] = line.match(/^(\w+):\s*(.*)$/) ?? [];
    if (!key) throw new Error(`${file}: cannot read "${line}"`);
    return [key, value];
  }));
  for (const key of ['title', 'group', 'order', 'lead']) if (!field[key]) throw new Error(`${file} has no ${key}`);
  if (!groups.includes(field.group)) throw new Error(`${file}: group must be one of ${groups.join(', ')}`);
  const headings: Heading[] = [];
  return {
    slug: file.replace(/\.md$/, ''), title: field.title, group: field.group, order: Number(field.order), lead: field.lead,
    related: field.related ? field.related.replace(/[[\]]/g, '').split(',').map((s: string) => s.trim()).filter(Boolean) : [],
    draft: field.draft === 'true', headings, body: render(markdown, headings),
  };
}

let all: Page[] | undefined;
/** Every page, in the order of the menu. */
export function pages() {
  if (all) return all;
  all = readdirSync(folder).filter((f) => f.endsWith('.md')).map(read)
    .sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group) || a.order - b.order);
  for (const page of all) for (const slug of page.related)
    if (!all.some((p) => p.slug === slug)) throw new Error(`${page.slug}.md relates to "${slug}", which is not a page`);
  return all;
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const command = (code: string) =>
  `<div class="rc-command"><code tabindex="0">${escape(code)}</code><button type="button" data-copy>Copy</button></div>`;

/** The same figure as components/Media.astro, for pictures named in Markdown. */
function figure(name: string) {
  const item: Media | undefined = (media as Record<string, Media>)[name];
  if (!item) throw new Error(`media:${name} is not in src/lib/media.ts`);
  const { width, height } = size(item.src);
  return `<figure class="media" data-media="${name}"><a href="${link(item.src)}" aria-label="${escape(item.alt)} Opens the picture at full size."><img src="${link(item.src)}" alt="" width="${width}" height="${height}" loading="lazy" decoding="async"></a></figure>`;
}

const isKey = /^(ctrl\+.|esc|enter|tab|[a-z?/])$/;

function render(markdown: string, headings: Heading[]) {
  let table = false;
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const text = this.parser.parseInline(tokens);
        if (depth !== 2) return `<h${depth}>${text}</h${depth}>`;
        const id = slugify(text);
        headings.push({ id, text: text.replace(/<[^>]+>/g, '') });
        return `<h2 id="${id}"><a class="anchor" href="#${id}" aria-label="Link to this section">#</a>${text}</h2>`;
      },
      blockquote({ tokens }: Tokens.Blockquote) {
        return `<div class="rc-note" role="note">${this.parser.parse(tokens)}</div>`;
      },
      paragraph({ tokens }: Tokens.Paragraph) {
        const only = tokens.length === 1 && tokens[0].type === 'image' ? (tokens[0] as Tokens.Image) : undefined;
        if (only?.href.startsWith('media:')) return figure(only.href.slice(6));
        return `<p>${this.parser.parseInline(tokens)}</p>`;
      },
      code({ text }: Tokens.Code) {
        if (!text.includes('\n') && !text.includes(' #')) return command(text);
        const body = text.split('\n').map((line) => {
          const [, code, note] = line.match(/^(.*?)(\s+# .*)?$/)!;
          return escape(code) + (note ? `<span class="c">${escape(note)}</span>` : '');
        }).join('\n');
        return `<figure class="rc-code"><pre tabindex="0"><code>${body}</code></pre></figure>`;
      },
      codespan({ text }: Tokens.Codespan) {
        return !table && isKey.test(text) ? `<kbd class="rc-key">${escape(text)}</kbd>` : `<code>${escape(text)}</code>`;
      },
      list(token: Tokens.List) {
        const tag = token.ordered ? 'ol' : 'ul';
        return `<${tag} class="${token.ordered ? 'rc-steps' : 'list'}">${token.items.map((item) => this.listitem(item)).join('')}</${tag}>`;
      },
      table(token: Tokens.Table) {
        table = true; // a mark such as ? is not a key here
        const row = (cells: Tokens.TableCell[], tag: string) =>
          `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>`;
        const html = `<div class="rc-scroll" tabindex="0" role="region" aria-label="${escape(`Table: ${[headings.at(-1)?.text, ...token.header.map((c) => c.text.replace(/<[^>]+>|`/g, ''))].filter(Boolean).join(', ')}`)}"><table class="rc-table"><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map((r) => row(r, 'td')).join('')}</tbody></table></div>`;
        table = false;
        return html;
      },
    },
  });
  return marked.parse(markdown) as string;
}

/** Where to report a problem with one page. */
export const report = (page: Page) =>
  `${repo}/issues/new?title=${encodeURIComponent(`Docs: ${page.title}`)}&body=${encodeURIComponent(`Page: ${link(`docs/${page.slug}/`)}\n\nWhat is wrong or missing:\n`)}`;
