/**
 * Derivations: the reference documents in docs/derivations, published as pages.
 *
 * The markdown files stay the single source. This module reads them at build
 * time, renders the maths with KaTeX and the prose with marked.
 */

import { marked } from 'marked';
import { extractAndRenderMath } from './math';

export type DerivationKind = 'canonical' | 'open';

export interface DerivationEntry {
  slug: string;
  kind: DerivationKind;
  /** Short line shown on the index page. */
  summary: string;
  /** Treatise sections this document stands behind. */
  treatise: string;
}

/**
 * The published roster, in reading order. A file in docs/derivations that is
 * not listed here is not published (decision-prep documents stay in the repo).
 */
export const DERIVATIONS: DerivationEntry[] = [
  {
    slug: 'effective-discreteness',
    kind: 'canonical',
    summary:
      'The flagship chain: a finite budget at positive temperature bounds the cardinality of any resolution act.',
    treatise: '§§1.1–1.4',
  },
  {
    slug: 'dynamism-maintenance-decay',
    kind: 'canonical',
    summary:
      'No distinction is maintained indefinitely without expenditure; retention is a timescale, not a category.',
    treatise: '§§1.8–1.9',
  },
  {
    slug: 'resolution-allocation-tradeoff',
    kind: 'canonical',
    summary:
      'A resolution budget: precision in one domain costs precision in another. Consistent with quantum uncertainty, not a derivation of it.',
    treatise: '§§1.4–1.5 and §5.4',
  },
  {
    slug: 'OPEN-counting-inequality-and-the-causal-diamond',
    kind: 'open',
    summary:
      'A 2026 gravity preprint read against effective discreteness: one shared counting lemma, and no further.',
    treatise: '§1.5',
  },
];

const sources = import.meta.glob('../../docs/derivations/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function sourceFor(slug: string): string {
  const key = Object.keys(sources).find((k) => k.endsWith(`/${slug}.md`));
  if (!key) throw new Error(`Derivation source not found: ${slug}`);
  return sources[key];
}

/** Public URL slug: lower-case, without the OPEN- filename prefix. */
export function urlSlug(entry: DerivationEntry): string {
  return entry.slug.replace(/^OPEN-/, '').toLowerCase();
}

export interface RenderedDerivation {
  entry: DerivationEntry;
  title: string;
  html: string;
}

/** Point backticked repo paths at their published pages. */
function linkRepoPaths(html: string): string {
  return html.replace(
    /<code>(?:docs\/derivations\/)?([A-Za-z0-9-]+)\.md<\/code>/g,
    (match, name: string) => {
      const entry = DERIVATIONS.find((d) => d.slug === name);
      return entry ? `<a href="/derivations/${urlSlug(entry)}">${match}</a>` : match;
    },
  );
}

export function renderDerivation(entry: DerivationEntry): RenderedDerivation {
  const raw = sourceFor(entry.slug);

  // Lift the first-level heading out as the page title.
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : entry.slug;
  const body = titleMatch ? raw.replace(titleMatch[0], '') : raw;

  // Maths first, so that pipes and underscores inside formulas cannot be
  // read as table cells or emphasis by the markdown parser.
  const { text, math } = extractAndRenderMath(body);

  let html = marked.parse(text, { async: false, gfm: true }) as string;
  html = html.replace(/XXMATH(\d+)XX/g, (_m, i: string) => math[Number(i)]);
  html = html.replace(/<table>/g, '<div class="table-scroll"><table>').replace(/<\/table>/g, '</table></div>');
  html = linkRepoPaths(html);

  return { entry, title, html };
}
