/**
 * Textos fixos da interface (menus, botões, rótulos), em cada idioma.
 *
 * Textos sobre VOCÊ (bio, título do topo) ficam em src/data/site.ts.
 * Textos de cada PROJETO ficam nos arquivos de src/content/projetos/.
 *
 * Para traduzir algo novo: adicione a chave nos dois idiomas.
 * O TypeScript avisa se faltar uma chave em algum deles.
 */
import type { Idioma } from './idiomas';

const pt = {
  logoDepois: 'projetos',
  menu: { projetos: 'Projetos', atualizacoes: 'Atualizações', sobre: 'Sobre' },
  trocarIdioma: 'Read in English', // texto para leitores de tela no botão PT / EN

  carregando: 'carregando projetos...',
  carregado: 'projetos carregados',
  verProjetos: 'Ver projetos',
  falarComigo: 'Falar comigo',

  emDestaque: 'Em destaque',
  verProjeto: 'Ver projeto',

  janelaProjetos: 'Meus projetos',
  filtrarProjetos: 'Filtrar projetos',
  filtros: { todos: 'Todos', pronto: 'Prontos', construcao: 'Em construção', ideia: 'Ideias' },
  status: { pronto: 'pronto', construcao: 'em construção', ideia: 'ideia' },
  nadaAqui: 'nada aqui ainda... em breve',

  janelaAtualizacoes: 'atualizacoes.txt',
  atualizacoesRecentes: 'Atualizações recentes',
  semAtualizacoes: 'nenhuma atualização ainda',

  quemFaz: 'Quem faz',
  fotoAlt: 'Foto do Rafael',
  suaFoto: '[sua foto]',

  voltar: '← todos os projetos',
  abrirApp: 'abrir o app',
  verCodigo: 'ver o código',
  diario: 'Diário de bordo',

  rodape: 'feito no Brasil, do zero ★',
};

// `typeof pt` obriga o inglês a ter exatamente as mesmas chaves
const en: typeof pt = {
  logoDepois: 'projects',
  menu: { projetos: 'Projects', atualizacoes: 'Updates', sobre: 'About' },
  trocarIdioma: 'Ler em português',

  carregando: 'loading projects...',
  carregado: 'projects loaded',
  verProjetos: 'See projects',
  falarComigo: 'Get in touch',

  emDestaque: 'Featured',
  verProjeto: 'See project',

  janelaProjetos: 'My projects',
  filtrarProjetos: 'Filter projects',
  filtros: { todos: 'All', pronto: 'Done', construcao: 'In progress', ideia: 'Ideas' },
  status: { pronto: 'done', construcao: 'in progress', ideia: 'idea' },
  nadaAqui: 'nothing here yet... coming soon',

  janelaAtualizacoes: 'updates.txt',
  atualizacoesRecentes: 'Recent updates',
  semAtualizacoes: 'no updates yet',

  quemFaz: 'Who builds them',
  fotoAlt: 'Photo of Rafael',
  suaFoto: '[your photo]',

  voltar: '← all projects',
  abrirApp: 'open the app',
  verCodigo: 'see the code',
  diario: 'Dev log',

  rodape: 'made in Brazil, from scratch ★',
};

const TEXTOS = { pt, en };

/** Devolve os textos da interface no idioma pedido. Uso: const t = textos(lang); t.verProjetos */
export function textos(lang: Idioma) {
  return TEXTOS[lang];
}
