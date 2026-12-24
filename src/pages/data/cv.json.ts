import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';

export const GET: APIRoute = async () => {
  const [experienceEntries, educationEntry, playgroundEntries] = await Promise.all([
    getCollection('experience'),
    getEntry('education', 'main'),
    getCollection('playground'),
  ]);

  const payload = {
    experience: experienceEntries
      .sort((a, b) => a.data.order - b.data.order)
      .map((entry) => entry.data),
    education: educationEntry?.data ?? { degrees: [], awards: [] },
    playground: playgroundEntries
      .sort((a, b) => a.data.order - b.data.order)
      .map((entry) => entry.data),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
