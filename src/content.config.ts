import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Apeluri de finanțare (fonduri europene, naționale, regionale, rurale)
const finantari = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/finantari' }),
  schema: z.object({
    titlu: z.string(),
    program: z.enum(['national', 'regional', 'rural', 'altele']),
    status: z.enum(['activ', 'in-curand', 'inchis']),
    termenLimita: z.coerce.date().optional(),
    buget: z.string().optional(),
    beneficiari: z.string().optional(),
    rezumat: z.string(),
    linkOficial: z.string().url().optional(),
  }),
});

// Proiecte implementate de asociație
const proiecte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proiecte' }),
  schema: z.object({
    titlu: z.string(),
    stare: z.enum(['in-derulare', 'finalizat']),
    finantator: z.string().optional(),
    codProiect: z.string().optional(),
    perioada: z.string().optional(),
    valoare: z.string().optional(),
    rezumat: z.string(),
    documente: z
      .array(z.object({ titlu: z.string(), fisier: z.string() }))
      .default([]),
  }),
});

// Anunțuri de achiziții publice
const achizitii = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/achizitii' }),
  schema: z.object({
    titlu: z.string(),
    tip: z.enum(['participare', 'atribuire', 'clarificare']),
    data: z.coerce.date(),
    proiect: z.string().optional(),
    termenOferte: z.coerce.date().optional(),
    documente: z
      .array(z.object({ titlu: z.string(), fisier: z.string() }))
      .default([]),
  }),
});

// Servicii oferite
const servicii = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicii' }),
  schema: z.object({
    titlu: z.string(),
    ordine: z.number().default(99),
    rezumat: z.string(),
  }),
});

export const collections = { finantari, proiecte, achizitii, servicii };
