/**
 * Idiomas do site e endereços (URLs) de cada um.
 *
 * Português é o idioma padrão e fica na raiz:   /           /projetos/praevius/
 * Inglês fica dentro de /en:                     /en/        /en/projects/praevius/
 *
 * Todas as URLs do site são montadas pelas funções abaixo. Assim, se um
 * dia o caminho mudar, basta mudar aqui.
 */

export const IDIOMAS = ['pt', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];

/** O outro idioma (usado no botão PT / EN). */
export function outroIdioma(lang: Idioma): Idioma {
  return lang === 'pt' ? 'en' : 'pt';
}

/** Endereço da página inicial em cada idioma. */
export function urlInicio(lang: Idioma): string {
  return lang === 'pt' ? '/' : '/en/';
}

/** Endereço da página de um projeto em cada idioma. */
export function urlProjeto(lang: Idioma, slug: string): string {
  return lang === 'pt' ? `/projetos/${slug}/` : `/en/projects/${slug}/`;
}

/** Código usado pelo navegador e pelo Google (atributo lang e hreflang). */
export const CODIGO_HTML: Record<Idioma, string> = {
  pt: 'pt-BR',
  en: 'en',
};
