import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Apelurile de finanțare NU sunt aici: vin automat din finantari.smart.org.ro (vezi src/lib/finantari.ts).

// Proiecte implementate de asociație
const proiecte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proiecte' }),
  schema: z.object({
    titlu: z.string(),
    stare: z.enum(['in-derulare', 'finalizat']),
    ordine: z.number().default(99), // ordinea în listă (mai mic = mai sus)
    imagine: z.string().optional(),
    codProiect: z.string().optional(),
    program: z.string().optional(),
    perioada: z.string().optional(),
    valoare: z.string().optional(),
    parteneri: z.string().optional(),
    rezumat: z.string().optional(),
    linkVechi: z.string().optional(),
    documente: z.array(z.object({ titlu: z.string(), fisier: z.string() })).default([]),
  }),
});

// Anunțuri de achiziții publice
const achizitii = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/achizitii' }),
  schema: z.object({
    titlu: z.string(),
    tip: z.enum(['participare', 'atribuire', 'clarificare']),
    data: z.coerce.date().optional(),
    documente: z.array(z.object({ titlu: z.string(), fisier: z.string() })).default([]),
  }),
});

// Servicii oferite
const servicii = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicii' }),
  schema: z.object({
    titlu: z.string(),
    motto: z.string(),
    ordine: z.number(),
    rezumat: z.string(),
    imagine: z.string(),
    actiune: z.object({ text: z.string(), link: z.string() }),
  }),
});

// Pagini simple de text (termeni, cookies)
const pagini = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pagini' }),
  schema: z.object({ titlu: z.string(), linkVechi: z.string().optional() }),
});

// Noutăți și comunicate (pagina Media), preluate din categoria „Media” a site-ului vechi
const media = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/media' }),
  schema: z.object({
    titlu: z.string(),
    data: z.coerce.date(),
    tip: z.enum(['smart', 'finantari']), // smart = comunicate și noutăți despre asociație; finantari = noutăți despre apeluri
    imagine: z.string().optional(),
    rezumat: z.string().optional(),
    linkVechi: z.string().optional(),
  }),
});

export const collections = { proiecte, achizitii, servicii, pagini, media };
