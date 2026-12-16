#!/usr/bin/env node
// Fetches the Platform API changelog HTML from graphql-changelog-tracker and converts it to MDX: one page per year
// (docs/changelog/YYYY.mdx at /changelog/YYYY) plus index.mdx showing the newest year at /changelog.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CHANGELOG_DESCRIPTION, htmlToChangelog, htmlToChangelogYears, renderYearPage } from './lib/changelog.mjs';

const CHANGELOG_URL =
  'https://docs.developer.altium.com/graphql-changelog-tracker/PlatformApi/Cloud/Changelogs/Published/index.html';
const OUT_DIR = 'docs/changelog';
const INDEX = join(OUT_DIR, 'index.mdx');

const TRACKER_CHANGELOG_URL = 'https://github.com/AltiumDeveloper/graphql-changelog-tracker';

const PLACEHOLDER = `---
title: Changelog
description: ${CHANGELOG_DESCRIPTION}
---

Changelog unavailable. See the [changelog tracker](${TRACKER_CHANGELOG_URL}) for the full history.
`;

// The folder is generated (gitignored): start empty on every run so pages from an earlier run (e.g. year pages left
// next to a placeholder) don't linger.
function resetOutDir() {
  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });
}

function writePlaceholder(reason) {
  resetOutDir();
  writeFileSync(INDEX, PLACEHOLDER);
  console.warn(`fetch-changelog: wrote placeholder (${reason})`);
}

if (process.env.APIDOCS_SCHEMA_FILE) {
  writePlaceholder('fixture mode');
  process.exit(0);
}

let response;
try {
  response = await fetch(CHANGELOG_URL, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
} catch (error) {
  console.warn(`fetch-changelog: ${error.message} from ${CHANGELOG_URL}; continuing with placeholder`);
  writePlaceholder('fetch failed');
  process.exit(0);
}

const html = await response.text();
const { header, years } = await htmlToChangelogYears(html);
resetOutDir();

if (years.length === 0) {
  // Tracker layout changed: keep the whole changelog on one page rather than dropping it.
  const markdown = await htmlToChangelog(html);
  writeFileSync(INDEX, `---\ntitle: Changelog\ndescription: ${CHANGELOG_DESCRIPTION}\n---\n\n<div className="changelog-page">\n\n${markdown}\n</div>\n`);
  console.warn(`fetch-changelog: no year sections found; wrote ${INDEX} as a single page`);
  process.exit(0);
}

const yearList = years.map(({ year }) => year);
for (const { year, markdown } of years) {
  writeFileSync(join(OUT_DIR, `${year}.mdx`), renderYearPage({ year, years: yearList, header, markdown }));
}
writeFileSync(INDEX, renderYearPage({ ...years[0], years: yearList, header, index: true }));
console.log(`fetch-changelog: wrote ${OUT_DIR}/{index,${yearList.join(',')}}.mdx`);
