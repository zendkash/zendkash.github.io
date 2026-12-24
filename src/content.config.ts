import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const bilingualText = z.object({
  en: z.string(),
  jp: z.string(),
});

const pages = defineCollection({
  loader: glob({
    pattern: '*/*.md',
    base: './src/content/pages',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    locale: z.enum(['en', 'jp']),
    slug: z.string(),
    menuOrder: z.number().optional(),
  }),
});

const publications = defineCollection({
  loader: file('src/data/publications.yaml'),
  schema: z.object({
    id: z.string(),
    type: z.enum(['journal', 'conference', 'thesis', 'workshop', 'book', 'preprint', 'other']),
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string().optional(),
    year: z.number().int(),
    month: z.number().int().min(1).max(12).optional(),
    dateLabel: z.string().optional(),
    volume: z.string().optional(),
    issue: z.string().optional(),
    pages: z.string().optional(),
    doi: z.string().optional(),
    url: z.string().url().optional(),
    pdf: z.string().url().optional(),
    code: z.string().url().optional(),
    topics: z.array(z.string()).default([]),
    projects: z.array(z.string()).default([]),
    language: z.string().optional(),
    abstract: z.string().optional(),
    note: bilingualText.optional(),
  }),
});

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    id: z.string(),
    order: z.number().int(),
    organization: bilingualText,
    location: bilingualText,
    roles: z.array(
      z.object({
        title: bilingualText,
        period: bilingualText,
      }),
    ),
    description: bilingualText,
  }),
});

const education = defineCollection({
  loader: file('src/data/education.yaml'),
  schema: z.object({
    id: z.string(),
    degrees: z.array(
      z.object({
        id: z.string(),
        institution: bilingualText,
        location: bilingualText,
        degree: bilingualText,
        period: bilingualText,
        associatedProject: z.string().optional(),
        courses: z.array(z.string()).optional(),
        courseGroups: z
          .array(
            z.object({
              category: z.string(),
              courses: z.array(z.string()),
            }),
          )
          .optional(),
      }),
    ),
    awards: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        period: z.string(),
        description: bilingualText,
      }),
    ),
  }),
});

const playground = defineCollection({
  loader: file('src/data/playground.yaml'),
  schema: z.object({
    id: z.string(),
    order: z.number().int(),
    title: z.string(),
    href: z.string(),
    description: z.string(),
    status: z.enum(['live', 'wip']).default('live'),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  pages,
  publications,
  experience,
  education,
  playground,
};
