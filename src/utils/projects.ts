import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'projects'>;

// All entries, newest first
export async function getEntries(): Promise<Entry[]> {
  return (await getCollection('projects')).sort(
    (a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0)
  );
}

// Entries with only frontmatter (e.g. a project that just links out) get no article page
export function hasWriteup(entry: Entry): boolean {
  return Boolean(entry.body?.trim());
}

// Projects are called by their short name: vault.miszori.dev → vault,
// unless the frontmatter sets one (canis.miszori.dev → CANIS)
export function shortName(entry: Entry): string {
  return entry.data.name ?? entry.data.title.replace(/\.miszori\.dev$/, '');
}

// Home page order: by `order`; projects without one keep their date order
// (two missing orders give Infinity - Infinity = NaN, hence the || 0)
export function byProjectOrder(a: Entry, b: Entry): number {
  const position = (e: Entry) => e.data.order ?? Number.POSITIVE_INFINITY;
  return position(a) - position(b) || 0;
}
