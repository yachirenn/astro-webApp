import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getSortedJournalEntries } from '../utils/journal';

export const GET: APIRoute = async (context) => {
  const entries = await getSortedJournalEntries();
  return rss({
    title: 'About You — Listening Notes on Track 10',
    description:
      'Close readings of About You by The 1975, track 10 of Being Funny in a Foreign Language (2022).',
    site: context.site ?? 'https://about-you-archive.example.com',
    items: entries.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.pubDate,
      description: entry.data.description,
      link: `/blog/${entry.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
};
