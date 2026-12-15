import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { htmlToChangelog, htmlToChangelogYears, renderYearNav, renderYearPage, wrapSections } from '../scripts/apidocs/lib/changelog.mjs';
import { readChangelogs } from '../scripts/apidocs/llms.mjs';

const trackerHtml = `<html><body>
  <header class="site"><div class="wrap"><h1>Platform API</h1><p>GraphQL schema changelog</p></div></header>
  <nav class="years"><div class="wrap"><a href="#year-2025">2025</a><a href="#year-2026">2026</a></div></nav>
  <main><div class="wrap">
    <section class="year" id="year-2025">
      <article class="entry" id="entry-2025-12-23"><h3><a href="#entry-2025-12-23">23-Dec-2025</a></h3><ul><li>− Old field</li></ul></article>
    </section>
    <section class="year" id="year-2026">
      <article class="entry" id="entry-2026-12-15"><h3><a href="#entry-2026-12-15">15-Dec-2026</a></h3><ul><li>+ New field</li></ul></article>
    </section>
  </div></main></body></html>`;

test('htmlToChangelogYears splits by year section, newest first, each with only its own entries', async () => {
  const { years } = await htmlToChangelogYears(trackerHtml);
  assert.deepEqual(years.map((y) => y.year), ['2026', '2025']);
  assert.ok(years[0].markdown.includes('15-Dec-2026') && years[0].markdown.includes('New field'), years[0].markdown);
  assert.ok(!years[0].markdown.includes('2025'), years[0].markdown);
  assert.ok(years[1].markdown.includes('23-Dec-2025') && !years[1].markdown.includes('2026'), years[1].markdown);
  assert.ok(!years[0].markdown.includes('Platform API'), 'tracker header is not part of a year');
});

test("htmlToChangelogYears keeps the tracker's own header (title and subtitle) as is", async () => {
  const { header } = await htmlToChangelogYears(trackerHtml);
  assert.equal(header, '# Platform API\n\nGraphQL schema changelog');
});

test('htmlToChangelogYears returns no years when the HTML has no year sections', async () => {
  const { years } = await htmlToChangelogYears('<html><body><ul><li>+ x</li></ul></body></html>');
  assert.deepEqual(years, []);
});

test('wrapSections nests sections by heading level and closes them when the level goes back up', () => {
  const md = [
    '### 15-Dec-2026', '', '#### Breaking', '', '##### Design', '', '###### Query', '', 'a', '',
    '#### Non-Breaking', '', 'b', '', '### 12-Dec-2026', '', 'c',
  ].join('\n');
  const open = (level) => `<ChangelogSection level={${level}}>`;
  const close = '</ChangelogSection>';
  assert.equal(wrapSections(md), [
    open(1), '### 15-Dec-2026',
    open(2), '#### Breaking',
    open(3), '##### Design',
    open(4), '###### Query', 'a', close, close, close,
    open(2), '#### Non-Breaking', 'b', close, close,
    open(1), '### 12-Dec-2026', 'c', close,
  ].join('\n\n'));
});

test('wrapSections leaves text without section headings alone', () => {
  assert.equal(wrapSections('# Title\n\nintro'), '# Title\n\nintro');
});

test('renderYearPage wraps the entries in collapsible sections', () => {
  const page = renderYearPage({ year: '2026', years: ['2026'], markdown: '### 15-Dec-2026\n\nentry' });
  assert.ok(page.includes('<ChangelogSection level={1}>\n\n### 15-Dec-2026\n\nentry\n\n</ChangelogSection>'), page);
});

test('renderYearNav bolds the current year and links the others; the newest year links to the index', () => {
  const years = ['2026', '2025', '2024'];
  assert.equal(renderYearNav(years, '2025').split('\n\n')[1], '[2026](./index.mdx)\n**2025**\n[2024](./2024.mdx)');
  assert.equal(renderYearNav(years, '2026').split('\n\n')[1], '**2026**\n[2025](./2025.mdx)\n[2024](./2024.mdx)');
});

test('renderYearPage gives year pages a stable slug and the sidebar; the index page neither', () => {
  const page = renderYearPage({ year: '2025', years: ['2026', '2025'], header: '# Platform API\n\nGraphQL schema changelog', markdown: 'body' });
  assert.match(page, /^---\ntitle: Changelog\n/);
  assert.match(page, /\nslug: \/changelog\/2025\ndisplayed_sidebar: docs\n---\n/);
  assert.match(page, /\n---\n\nimport \{ ChangelogSection, ChangelogToggleAll \} from '@site\/src\/components\/Changelog';\n\n/);
  assert.match(page, /<div className="changelog-page">\n\n# Platform API\n\nGraphQL schema changelog\n\n<div className="cl-toolbar">\n\n<nav className="cl-years"/);
  assert.match(page, /<\/nav>\n\n<ChangelogToggleAll \/>\n\n<\/div>\n\nbody\n\n<\/div>\n$/);
  const index = renderYearPage({ year: '2026', years: ['2026', '2025'], markdown: 'body', index: true });
  assert.ok(!index.includes('slug:') && !index.includes('displayed_sidebar'), index);
  assert.ok(index.includes('**2026**\n[2025](./2025.mdx)'), index);
});

test('readChangelogs returns the year pages newest first, skipping the index; else the index alone', () => {
  const docs = mkdtempSync(join(tmpdir(), 'changelog-'));
  mkdirSync(join(docs, 'changelog'));
  writeFileSync(join(docs, 'changelog', 'index.mdx'), '---\ntitle: Changelog\n---\n');
  assert.deepEqual(readChangelogs(docs).map((c) => c.route), ['changelog']);
  writeFileSync(join(docs, 'changelog', '2025.mdx'), '---\ntitle: Changelog for 2025\n---\n');
  writeFileSync(join(docs, 'changelog', '2026.mdx'), '---\ntitle: Changelog for 2026\n---\n');
  const pages = readChangelogs(docs);
  assert.deepEqual(pages.map((c) => [c.route, c.title]), [['changelog/2026', 'Changelog for 2026'], ['changelog/2025', 'Changelog for 2025']]);
  assert.deepEqual(readChangelogs(join(docs, 'missing')), []);
});

const wrap = (body) => `<html><body><ul>${body}</ul></body></html>`;

test('htmlToChangelog converts + entries to cl-add divs', async () => {
  const result = await htmlToChangelog(wrap('<li>+ Added field</li>'));
  assert.ok(result.includes('<div className="cl-entry"><span className="cl-add">+</span> Added field</div>'), result);
});

test('htmlToChangelog converts − entries to cl-remove divs', async () => {
  const result = await htmlToChangelog(wrap('<li>− Removed field</li>'));
  assert.ok(result.includes('<div className="cl-entry"><span className="cl-remove">−</span> Removed field</div>'), result);
});

test('htmlToChangelog converts Δ entries to cl-change divs', async () => {
  const result = await htmlToChangelog(wrap('<li>Δ Changed field</li>'));
  assert.ok(result.includes('<div className="cl-entry"><span className="cl-change">Δ</span> Changed field</div>'), result);
});

test('htmlToChangelog escapes { and } in entry text', async () => {
  const result = await htmlToChangelog(wrap('<li>+ Added SomeType{field}</li>'));
  assert.ok(!result.includes('{field}'), `raw { should be escaped: ${result}`);
  assert.ok(result.includes('&#123;field&#125;'), result);
});

test('htmlToChangelog strips tracker anchor links from headings', async () => {
  const html = `<html><body><h3><a href="#entry-2026-10-24">2026-10-24</a></h3><p><a href="#year-2026">2026</a></p></body></html>`;
  const result = await htmlToChangelog(html);
  assert.ok(!result.includes('#entry-'), result);
  assert.ok(!result.includes('#year-'), result);
  assert.ok(result.includes('2026-10-24'), result);
});
