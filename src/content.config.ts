import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const monthYear = z.string().regex(/^[A-Z][a-z]{2} \d{4}$/);
const logo = z.enum(['intentsify', 'salutary', 'vervint', 'traeger', 'steelcase']);

const experience = defineCollection({
  loader: file('src/content/experience.yaml'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    company: z.string(),
    logo,
    previously: z.object({ logo, until: monthYear }).optional(),
    start: monthYear,
    end: monthYear.or(z.literal('Present')),
    points: z.array(z.string()).min(1),
  }),
});

const certifications = defineCollection({
  loader: file('src/content/certifications.yaml'),
  schema: z.object({ order: z.number(), name: z.string(), date: z.string() }),
});

const profile = defineCollection({
  loader: file('src/content/profile.yaml'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    location: z.string(),
    headline: z.string(),
    summary: z.string(),
    email: z.email(),
    linkedin: z.url(),
    technologies: z.array(z.string()),
    skills: z.array(z.string()),
    education: z.object({
      degree: z.string(),
      minor: z.string(),
      school: z.string(),
      dates: z.string(),
    }),
  }),
});

export const collections = { experience, certifications, profile };
