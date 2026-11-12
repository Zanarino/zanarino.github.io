/**
 * Regras dos projetos.
 *
 * Cada projeto é um arquivo .md dentro de src/content/projetos/.
 * Aqui definimos quais campos esse arquivo pode ter. Se faltar algo
 * obrigatório ou tiver um valor errado, o Astro avisa com uma mensagem
 * clara quando você rodar o site — assim nada quebra em silêncio.
 *
 * Arquivos que começam com "_" (como _modelo.md) são ignorados.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ICONES } from './lib/icones';

// Os três status possíveis de um projeto
const STATUS = ['pronto', 'construcao', 'ideia'] as const;

const projetos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projetos' }),
  schema: z.object({
    // Nome do projeto
    titulo: z.string(),
    // Uma linha curta — aparece na lista "Meus projetos"
    resumo: z.string(),
    // Uma ou duas frases — aparece no card de destaque
    descricao: z.string(),
    // pronto | construcao | ideia
    status: z.enum(STATUS),
    // true = aparece em "Em destaque" na página inicial
    destaque: z.boolean().default(false),
    // Ordem na página (menor número aparece primeiro)
    ordem: z.number().default(99),
    // Ícone em pixel art (lista em src/lib/icones.ts)
    icone: z.enum(ICONES).default('pasta'),
    // Ex.: ['SaaS', 'Web']
    tags: z.array(z.string()).default([]),
    // Links opcionais
    links: z
      .object({
        site: z.string().url().optional(),
        codigo: z.string().url().optional(),
      })
      .default({}),
    // Diário de bordo: cada item vira uma linha em "atualizacoes.txt"
    diario: z
      .array(
        z.object({
          data: z.coerce.date(), // formato: 2026-11-12
          texto: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = { projetos };
