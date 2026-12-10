import { getCollection, type CollectionEntry } from 'astro:content';

export type JournalEntry = CollectionEntry<'journal'>;

export const JOURNAL_CATEGORIES = [
  'All',
  'Letters',
  'Memories',
  'Time & Distance',
  'Midnight Notes',
  'Ephemera',
] as const;

export function calculateReadingTime(body: string | undefined): number {
  if (!body) return 3;
  const words = body
    .replace(/[#>*_`~\[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 200));
}

export function formatArchivalDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(date);
}

export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export async function getSortedJournalEntries(): Promise<JournalEntry[]> {
  const entries = await getCollection('journal');
  return entries.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

export function getRelatedEntries(
  current: JournalEntry,
  allEntries: JournalEntry[],
  limit = 3
): JournalEntry[] {
  return allEntries
    .filter((entry) => entry.id !== current.id)
    .map((entry) => {
      const sameCategory = entry.data.category === current.data.category ? 3 : 0;
      const sharedTags = entry.data.tags.filter((tag) =>
        current.data.tags.includes(tag)
      ).length;
      return { entry, score: sameCategory + sharedTags };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}
