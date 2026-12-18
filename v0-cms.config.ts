import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Portfolio profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        intro: z.string().min(1),
        github: z.string().url(),
        email: z.string().email(),
        phone: z.string().min(1),
        graduation: z.string().min(1),
        institute: z.string().min(1),
      }),
    }),
    projects: defineCollection({
      label: 'Featured projects',
      schema: z.object({
        title: z.string().min(1),
        category: z.string().min(1),
        summary: z.string().min(1),
        stack: z.array(z.string()),
        accent: z.enum(['clinic', 'property', 'studio']),
        order: z.number().int(),
        status: z.enum(['draft', 'published']),
      }),
    }),
  },
})
