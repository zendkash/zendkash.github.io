import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const entries = await getCollection('publications');
  const publications = entries
    .map((entry) => entry.data)
    .sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      if ((b.month ?? 0) !== (a.month ?? 0)) {
        return (b.month ?? 0) - (a.month ?? 0);
      }
      return a.title.localeCompare(b.title);
    });

  return new Response(JSON.stringify(publications, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
