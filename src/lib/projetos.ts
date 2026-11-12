/**
 * Funções de apoio para buscar e organizar os projetos.
 * Os componentes e páginas usam estas funções em vez de repetir a lógica.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Projeto = CollectionEntry<'projetos'>;
export type Status = Projeto['data']['status'];

// Como cada status aparece na tela
export const ROTULO_STATUS: Record<Status, string> = {
  pronto: 'pronto',
  construcao: 'em construção',
  ideia: 'ideia',
};

// Botões de filtro da janela "Meus projetos"
export const FILTROS: { id: 'todos' | Status; rotulo: string }[] = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'pronto', rotulo: 'Prontos' },
  { id: 'construcao', rotulo: 'Em construção' },
  { id: 'ideia', rotulo: 'Ideias' },
];

/** Todos os projetos, já na ordem definida pelo campo `ordem`. */
export async function buscarProjetos(): Promise<Projeto[]> {
  const projetos = await getCollection('projetos');
  return projetos.sort((a, b) => a.data.ordem - b.data.ordem);
}

/** Junta o diário de todos os projetos e devolve as entradas mais recentes. */
export function atualizacoesRecentes(projetos: Projeto[], limite = 4) {
  return projetos
    .flatMap((p) => p.data.diario.map((item) => ({ ...item, projeto: p.data.titulo, id: p.id })))
    .sort((a, b) => b.data.getTime() - a.data.getTime())
    .slice(0, limite);
}

/** Formata datas como 12/11 (curto) ou 12/11/2026 (completo). */
export function formatarData(data: Date, completo = false): string {
  return data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    ...(completo && { year: 'numeric' }),
    timeZone: 'UTC',
  });
}
