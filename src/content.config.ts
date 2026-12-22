import { defineCollection, z } from "astro:content";

const projectStatus = z.enum(["selected", "in-progress", "paused", "archived"]);

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    status: projectStatus,
    tags: z.array(z.string()).default([]),
    locale: z.enum(["en", "zh"]),
    projectSlug: z.string(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

const studio = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    kind: z.string(),
    tags: z.array(z.string()).default([]),
  }),
});

const writing = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    kind: z.string(),
    tags: z.array(z.string()).default([]),
  }),
});

const dailyJapanese = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    day: z.number().int().positive(),
    level: z.string(),
    stage: z.string(),
    grammar: z.array(z.string()),
    sentence: z.string(),
    kana: z.string(),
    translation: z.string(),
    sourcePath: z.string(),
  }),
});

const dailyEnglish = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    day: z.number().int().positive(),
    duration: z.string(),
    chunks: z.array(z.object({
      phrase: z.string(),
      meaning: z.string(),
      example: z.string(),
      translation: z.string(),
    })),
    sourcePath: z.string(),
  }),
});

export const collections = {
  dailyEnglish,
  dailyJapanese,
  projects,
  studio,
  writing,
};
