/**
 * Informações sobre você, num lugar só.
 *
 * - Dados que não mudam com o idioma (e-mail, links, foto) ficam no topo.
 * - Textos que mudam com o idioma ficam em `textos.pt` e `textos.en`.
 *
 * Mudou o e-mail, o LinkedIn ou a bio? Edite este arquivo e pronto.
 */

export const site = {
  // Logo do cabeçalho: "rafael/projetos" (a segunda parte vem de src/i18n/interface.ts)
  logoAntes: 'rafael',

  // TODO: coloque sua foto em /public (ex.: /public/foto.jpg) e escreva '/foto.jpg' aqui.
  foto: '',

  // TODO: troque pelos seus endereços reais.
  contato: {
    email: 'rzl.lobo@gmail.com',
    github: 'https://github.com/Zanarino',
    linkedin: 'https://www.linkedin.com/in/rafael-zanarino/',
  },

  textos: {
    pt: {
      // Aparece na aba do navegador e no Google
      titulo: 'Rafael — Projetos',
      descricao: 'Apps e ferramentas que estou construindo, principalmente na área da saúde.',
      hero: {
        titulo: 'C:/Meu Computador/',
        texto:
          'Sou programador e Fisioterapeuta e desenvolvo ferramentas para resolver problemas reais na área da saúde. Sintam-se em casa no Meu Computador. Aqui ficam os apps prontos e outras ideias ainda em desenvolvimento.',
      },
      // TODO: complete com 2 ou 3 frases sobre a sua trajetória.
      sobre: 'Sou o Rafael. Venho da saúde e programo para resolver problemas que vejo de perto.',
    },
    en: {
      titulo: 'Rafael — Projects',
      descricao: 'Apps and tools I am building, mostly in healthcare.',
      hero: {
        titulo: 'C:/My Computer/',
        texto:
          'I’m a programmer and physiotherapist, building tools that solve real problems in healthcare. Make yourself at home in My Computer. Here you’ll find finished apps and other ideas still in progress.',
      },
      // TODO: complete with 2 or 3 sentences about your background.
      sobre: 'I’m Rafael. I come from healthcare, and I write code to solve problems I see up close.',
    },
  },
};
