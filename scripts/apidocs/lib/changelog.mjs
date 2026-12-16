import { unified } from 'unified';
import rehypeParse from 'rehype-parse';
import rehypeRemark from 'rehype-remark';
import remarkStringify from 'remark-stringify';

// { and } inside JSX text content start expressions; escape them as HTML entities.
const escapeJsx = (text) => text.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');

const clEntry = (icon, cls) => (_, text) =>
  `<div className="cl-entry"><span className="${cls}">${icon}</span> ${escapeJsx(text)}</div>`;

const STRIP_TAGS = new Set(['nav', 'footer']);
const stripChrome = () => (tree) => {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.filter((child) => {
      if (child.type === 'element' && STRIP_TAGS.has(child.tagName)) return false;
      walk(child);
      return true;
    });
  };
  walk(tree);
};

const htmlParser = unified().use(rehypeParse).use(stripChrome);
const parseHtml = (html) => htmlParser.runSync(htmlParser.parse(html));

const markdownWriter = unified().use(rehypeRemark).use(remarkStringify, { bullet: '-', fence: '`', fences: true });

// remark-stringify escapes leading + as \+; − is U+2212; Δ is U+0394.
async function hastToChangelog(tree) {
  return markdownWriter.stringify(await markdownWriter.run(tree))
    .replace(/^(\*\*\*|---|___)\s*$/gm, '')
    .replace(/\[([^\]]+)\]\(#(?:entry|year)-[^)]+\)/g, '$1')
    .replace(/^- \\\+\s+(.+)$/gm, clEntry('+', 'cl-add'))
    .replace(/^- −\s+(.+)$/gm,    clEntry('−', 'cl-remove'))
    .replace(/^- Δ\s+(.+)$/gm,    clEntry('Δ', 'cl-change'));
}

// Converts the tracker's whole changelog HTML to one Markdown body (without the MDX frontmatter wrapper).
export async function htmlToChangelog(html) {
  return hastToChangelog(parseHtml(html));
}

const YEAR_ID = /^year-(\d{4})$/;

// The tracker's page header (`<header>`: title and subtitle) and its `<section class="year" id="year-YYYY">` blocks.
function splitTracker(tree) {
  const headers = [];
  const sections = [];
  const walk = (node) => {
    if (node.type !== 'element') return node.children?.forEach(walk);
    if (node.tagName === 'header') return headers.push(node);
    const match = node.tagName === 'section' && YEAR_ID.exec(String(node.properties?.id ?? ''));
    if (match) return sections.push({ year: match[1], node });
    node.children?.forEach(walk);
  };
  walk(tree);
  return { headers, sections };
}

const convertNodes = async (nodes) => (await hastToChangelog({ type: 'root', children: nodes })).trim();

// Splits the tracker's changelog HTML on its year sections and converts each one. Returns { header, years }: the
// tracker's own header as Markdown (repeated on every page) and [{ year, markdown }], newest year first (empty when
// the HTML has no year sections).
export async function htmlToChangelogYears(html) {
  const { headers, sections } = splitTracker(parseHtml(html));
  const years = await Promise.all(sections.map(async ({ year, node }) => ({ year, markdown: await convertNodes([node]) })));
  return { header: await convertNodes(headers), years: years.sort((a, b) => b.year.localeCompare(a.year)) };
}

export const CHANGELOG_DESCRIPTION = 'History of additions, changes, and removals to the Platform API.';

// Year switcher: the current year is bold and unlinked; the others link to their page, the newest year to the
// changelog root (index.mdx). File links let Docusaurus resolve the routes (baseUrl included) and catch broken links.
export function renderYearNav(years, current) {
  const items = years.map((year, i) => {
    if (year === current) return `**${year}**`;
    return `[${year}](./${i === 0 ? 'index' : year}.mdx)`;
  });
  return `<nav className="cl-years" aria-label="Changelog years">\n\n${items.join('\n')}\n\n</nav>`;
}

// One changelog page. index.mdx shows the newest year at /changelog; every year, the newest included, also gets a
// stable /changelog/YYYY page (kept out of the sidebar, but displayed with it).
const SECTION_HEADING = /^(#{3,6})\s/;

// Wraps each ###–###### heading and everything under it in a collapsible <ChangelogSection>, nested by heading level
// (### date › #### Breaking/Non-breaking › ##### bounded context › ###### kind), mirroring the tracker's <details>.
// Headings stay Markdown lines so anchors and the search index (which reads them from the source) are unchanged.
export function wrapSections(markdown) {
  const out = [];
  const open = [];
  const closeFrom = (depth) => {
    while (open.length > 0 && open.at(-1) >= depth) {
      open.pop();
      out.push('', '</ChangelogSection>', '');
    }
  };
  for (const line of markdown.split('\n')) {
    const match = SECTION_HEADING.exec(line);
    if (!match) {
      out.push(line);
      continue;
    }
    const depth = match[1].length;
    closeFrom(depth);
    out.push(`<ChangelogSection level={${depth - 2}}>`, '', line, '');
    open.push(depth);
  }
  closeFrom(0);
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

const COMPONENTS_IMPORT = "import { ChangelogSection, ChangelogToggleAll } from '@site/src/components/Changelog';";

// The tracker's header (its H1 and subtitle) comes first and overrides the frontmatter title as the page heading;
// then the toolbar (year switcher, expand/collapse all) and the collapsible entries.
export function renderYearPage({ year, years, header = '', markdown, index = false }) {
  const frontmatter = [
    '---',
    'title: Changelog',
    `description: ${CHANGELOG_DESCRIPTION}`,
    ...(index ? [] : [`slug: /changelog/${year}`, 'displayed_sidebar: docs']),
    '---',
  ].join('\n');
  const toolbar = `<div className="cl-toolbar">\n\n${renderYearNav(years, year)}\n\n<ChangelogToggleAll />\n\n</div>`;
  const body = [header, toolbar, wrapSections(markdown)].filter(Boolean).join('\n\n');
  return `${frontmatter}\n\n${COMPONENTS_IMPORT}\n\n<div className="changelog-page">\n\n${body}\n\n</div>\n`;
}
