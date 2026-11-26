/**
 * Funções de apoio para buscar e organizar os projetos.
 * Os componentes e páginas usam estas funções em vez de repetir a lógica.
 *
 * Os arquivos ficam separados por idioma:
 *   src/content/projetos/pt/praevius.md   → id "pt/praevius" → slug "praevius"
 *   src/content/projetos/en/praevius.md   → id "en/praevius" → slug "praevius"
 * O mesmo nome de arquivo nos dois idiomas = o mesmo projeto.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from '../i18n/idiomas';

export type Projeto = CollectionEntry<'projetos'>;
export type Status = Projeto['data']['status'];

/** Nome do projeto sem a pasta do idioma: "pt/praevius" → "praevius". */
export function slugDe(projeto: Projeto): string {
  return projeto.id.split('/').slice(1).join('/');
}

/** Todos os projetos de um idioma, na ordem definida pelo campo `ordem`. */
export async function buscarProjetos(lang: Idioma): Promise<Projeto[]> {
  const projetos = await getCollection('projetos', (p) => p.id.startsWith(`${lang}/`));
  return projetos.sort((a, b) => a.data.ordem - b.data.ordem);
}

/** Junta o diário de todos os projetos e devolve as entradas mais recentes. */
export function atualizacoesRecentes(projetos: Projeto[], limite = 4) {
  return projetos
    .flatMap((p) => p.data.diario.map((item) => ({ ...item, projeto: p.data.titulo, slug: slugDe(p) })))
    .sort((a, b) => b.data.getTime() - a.data.getTime())
    .slice(0, limite);
}

/**
 * Formata datas conforme o idioma.
 * Curto:    12/11 (pt)  ·  Nov 12 (en)
 * Completo: 12/11/2026  ·  Nov 12, 2026
 */
export function formatarData(data: Date, lang: Idioma, completo = false): string {
  return data.toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', {
    day: '2-digit',
    month: lang === 'pt' ? '2-digit' : 'short',
    ...(completo && { year: 'numeric' }),
    timeZone: 'UTC',
  });
}
