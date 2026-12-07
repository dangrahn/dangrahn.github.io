import {
  defineCollection,
  z,
  type ImageFunction,
  type SchemaContext,
} from 'astro:content'
import { glob } from 'astro/loaders'

// Every Markdown and MDX file in a folder under src/content
function folder(dir: string) {
  return glob({ pattern: ['**/*.md', '**/*.mdx'], base: `./src/content/${dir}` })
}

// A single Markdown or MDX page directly under src/content
function page(name: string) {
  return glob({ pattern: [`${name}.md`, `${name}.mdx`], base: './src/content' })
}

// An imported image together with its alt text
function imageWith<Alt extends z.ZodTypeAny>(image: ImageFunction, alt: Alt) {
  return z.object({ src: image(), alt })
}

const avatarAlt = z.string().optional().default('My avatar')

const postSchema = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    published: z.coerce.date(),
    // updated: z.coerce.date().optional(),
    draft: z.boolean().optional().default(false),
    description: z.string().optional(),
    author: z.string().optional(),
    series: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
    coverImage: imageWith(image, z.string()).strict().optional(),
    toc: z.boolean().optional().default(true),
  })

const homeSchema = ({ image }: SchemaContext) =>
  z.object({
    avatarImage: imageWith(image, avatarAlt).optional(),
    githubCalendar: z.string().optional(), // GitHub username for calendar
  })

const addendumSchema = ({ image }: SchemaContext) =>
  z.object({
    avatarImage: imageWith(image, avatarAlt).optional(),
  })

const agencySchema = ({ image }: SchemaContext) =>
  z.object({
    name: z.string(),
    url: z.string().url(),
    description: z.string(),
    logo: imageWith(image, z.string().optional()).optional(),
  })

const serviceSchema = ({ image }: SchemaContext) =>
  z.object({
    name: z.string(),
    tagline: z.string(),
    description: z.string(),
    coverImage: imageWith(image, z.string()).optional(),
    headline: z.string(),
    subheadline: z.string().optional(),
    ctaUrl: z.string(),
    ctaText: z.string().default('Book a free intro call'),
    order: z.number().default(0),
  })

export const collections = {
  posts: defineCollection({ loader: folder('posts'), schema: postSchema }),
  home: defineCollection({ loader: page('home'), schema: homeSchema }),
  addendum: defineCollection({ loader: page('addendum'), schema: addendumSchema }),
  agency: defineCollection({ loader: folder('agency'), schema: agencySchema }),
  services: defineCollection({ loader: folder('services'), schema: serviceSchema }),
}
