import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada colección guarda un archivo por idioma: es/<slug>.md y en/<slug>.md
const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    icono: z.string().default('strategy'),
    orden: z.number().default(99),
    entregables: z.array(z.string()).default([]),
  }),
});

const unidades = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/unidades' }),
  schema: z.object({
    nombre: z.string(),
    foco: z.string(),
    resumen: z.string(),
    orden: z.number().default(99),
  }),
});

const casos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/casos' }),
  schema: z.object({
    titulo: z.string(),
    cliente: z.string(),
    sector: z.string(),
    resumen: z.string(),
    resultados: z.array(z.object({ cifra: z.string(), texto: z.string() })).default([]),
    fecha: z.coerce.date(),
    publicado: z.boolean().default(true),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    autor: z.string().default('2Cuates'),
    fecha: z.coerce.date(),
    etiquetas: z.array(z.string()).default([]),
    publicado: z.boolean().default(true),
  }),
});

const socios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/socios' }),
  schema: z.object({
    nombre: z.string(),
    cargo: z.string(),
    foto: z.string().optional(),
    linkedin: z.string().optional(),
    orden: z.number().default(99),
    publicado: z.boolean().default(true),
  }),
});

export const collections = { servicios, unidades, casos, insights, socios };
