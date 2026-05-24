import { defineCollection, z } from "astro:content";

const experience = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    url: z.string().url().optional(),
    period: z.string(),
    order: z.number(),
    tags: z.array(z.string()).optional(),
    roles: z.array(
      z.object({
        title: z.string(),
        period: z.string(),
        current: z.boolean(),
        description: z.string(),
      }),
    ),
  }),
});

const projects = defineCollection({
    type: 'content',
    schema: z.object({
      title: z.string(),
      description: z.string(),
      image: z.string().optional(),
      tech: z.array(z.string()),
      github: z.string().url().optional(),
      external: z.string().url().optional(),
      order: z.number(),
    })
  });

export const collections = { experience, projects };
