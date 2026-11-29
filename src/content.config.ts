import { defineCollection, z } from 'astro:content';
import { pagesLoader } from './loaders/pages';

export const locales = ['bg', 'en'] as const;
export type Locale = typeof locales[number];
export const defaultLocale: Locale = 'bg';

const cardSchema = z.object({
  list: z.enum(['services', 'glossary', 'cities', 'compliance']),
  group: z.string().optional(),
  order: z.number().default(0),
  title: z.string().optional(),
  text: z.string().optional(),
  badge: z.string().optional(),
  cta: z.string().optional(),
});

const socSectionSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('cards'),
    kicker: z.string(),
    title: z.string(),
    intro: z.string().optional(),
    cards: z.array(z.object({ title: z.string(), text: z.string() })),
  }),
  z.object({
    type: z.literal('steps'),
    kicker: z.string(),
    title: z.string(),
    items: z.array(z.string()),
  }),
  z.object({
    type: z.literal('links'),
    kicker: z.string(),
    title: z.string(),
    items: z.array(z.object({ text: z.string(), href: z.string() })),
  }),
  z.object({
    type: z.literal('faq'),
    kicker: z.string(),
    title: z.string(),
    items: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
  z.object({
    type: z.literal('cta'),
    kicker: z.string(),
    title: z.string(),
    text: z.string(),
    actions: z.array(z.object({ text: z.string(), href: z.string() })),
  }),
]);

const socServiceSchema = z.object({
  layout: z.literal('soc'),
  name: z.string(),
  breadcrumbName: z.string(),
  breadcrumbServicesHref: z.string(),
  category: z.string(),
  lead: z.string(),
  actions: z.array(z.object({ text: z.string(), href: z.string() })).length(2),
  note: z.string(),
  sections: z.array(socSectionSchema),
});

const pages = defineCollection({
  loader: pagesLoader({ base: 'src/content/pages' }),
  schema: z.object({
    locale: z.enum(locales).default('bg'),
    title: z.string().default(''),
    description: z.string().default(''),
    robots: z.string().optional(),
    canonical: z.string().url().optional(),
    ogType: z.string().optional(),
    ogTitle: z.string().optional(),
    ogDescription: z.string().optional(),
    twitterTitle: z.string().optional(),
    twitterDescription: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    meta: z.record(z.string()).optional(),
    schema: z.array(z.record(z.any())).optional(),
    headExtra: z.string().optional(),
    bodyClass: z.string().optional(),
    bodyAttrs: z.record(z.string()).optional(),
    scripts: z.array(z.string()).optional(),
    layout: z.enum(['default', 'bare']).default('default'),
    lastmod: z.coerce.date().optional(),
    changefreq: z.string().optional(),
    priority: z.number().optional(),
    draft: z.boolean().default(false),
    city: z
      .object({
        name: z.string(),
        region: z.string(),
        lead: z.string(),
        risks: z.array(z.object({ title: z.string(), text: z.string() })),
        others: z.array(z.string()).default([]),
        loc: z.string().optional(),
      })
      .optional(),
    service: z
      .union([z.object({
        layout: z.literal('standard').optional(),
        name: z.string(),
        short: z.string().optional(),
        schemaName: z.string().optional(),
        category: z.string(),
        lead: z.string(),
        actions: z.array(z.object({ text: z.string(), href: z.string() })).length(2),
        image: z.object({ src: z.string(), alt: z.string(), width: z.number().optional(), height: z.number().optional() }),
        breadcrumb: z.boolean().optional(),
        nodes: z.array(z.object({ title: z.string(), text: z.string() })),
        serviceType: z.string().optional(),
        summary: z.string().optional(),
        sections: z.array(
          z.object({
            type: z.enum(['content', 'faq', 'html']),
            alt: z.boolean().optional(),
            kicker: z.string().optional(),
            title: z.string().optional(),
            body: z.string().optional(),
            html: z.string().optional(),
            items: z.array(z.object({ q: z.string(), a: z.string(), open: z.boolean().optional() })).optional(),
          }),
        ),
      }), socServiceSchema])
      .optional(),
    framework: z
      .object({
        name: z.string(),
        h1: z.string(),
        lead: z.string(),
        cta: z.object({ text: z.string(), href: z.string() }),
        heading: z.string(),
        subtitle: z.string(),
        cardMin: z.number().optional(),
        cards: z.array(z.object({ title: z.string(), text: z.string() })),
      })
      .optional(),
    term: z
      .object({
        name: z.string(),
        short: z.string(),
        badge: z.string(),
        subtitle: z.string(),
        definition: z.string(),
        importance: z.string(),
        how: z.string(),
        example: z.string(),
        risks: z.array(z.string()).min(1),
        practices: z.array(z.string()).min(1),
        related: z.array(z.object({ text: z.string(), href: z.string(), external: z.boolean().optional() })).min(1),
        sources: z.array(z.object({ text: z.string(), href: z.string(), external: z.boolean().optional() })).min(1),
        updated: z.string(),
      })
      .optional(),
    author: z
      .object({
        variant: z.enum(['short', 'full']),
        name: z.string(),
        jobTitle: z.string(),
        personDescription: z.string(),
        image: z.string().url(),
        url: z.string().url(),
        sameAs: z.array(z.string().url()).optional(),
        knowsAbout: z.array(z.string()).min(1),
        lead: z.string(),
        bio: z.string(),
        expertiseIntro: z.string(),
        expertise: z.array(z.string()).min(1),
        articles: z.array(z.object({ category: z.string(), title: z.string(), href: z.string() })).min(1),
      })
      .optional(),
    card: z
      .union([cardSchema, z.array(cardSchema)])
      .optional(),
    blog: z
      .object({
        categories: z.array(z.string()),
        date: z.coerce.date(),
        order: z.number().default(0),
        title: z.string(),
        summary: z.string(),
        image: z.string(),
        imageAlt: z.string(),
        imageWidth: z.number().default(1200),
        imageHeight: z.number().default(675),
        ariaLabel: z.string().optional(),
        cta: z.string().default('Прочетете ръководството →'),
      })
      .optional(),
    article: z
      .object({
        categories: z.array(z.string()),
        kicker: z.string().optional(),
        deck: z.string().optional(),
        breadcrumb: z.string().optional(),
        author: z.object({ name: z.string(), href: z.string() }),
        published: z.coerce.date(),
        updated: z.coerce.date().optional(),
        image: z.string(),
        imageAlt: z.string(),
        related: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
        cta: z.object({ title: z.string(), text: z.string(), label: z.string(), href: z.string() }).optional(),
      })
      .optional(),
    listing: z.enum(['blog']).optional(),
  }),
});

export const collections = { pages };
