/**
 * Ícones em pixel art (estilo anos 2000, repaginado).
 *
 * Cada ícone é desenhado numa grade de 16×16 "pixels" em SVG.
 * Para criar um novo ícone:
 *   1. Adicione o nome na lista ICONES;
 *   2. Adicione o desenho em DESENHOS;
 *   3. Escolha a cor do quadradinho de fundo em FUNDOS.
 * Depois é só usar `icone: novo-nome` no arquivo do projeto.
 */

export const ICONES = ['computador', 'monitor', 'lupa', 'globo', 'pasta', 'notas', 'ampulheta', 'cerebro', 'video'] as const;

export type NomeIcone = (typeof ICONES)[number];

// Cor de fundo do "azulejo" onde o ícone aparece (cards e lista de projetos)
export const FUNDOS: Record<NomeIcone, string> = {
  computador: '#E6EEFF',
  monitor: '#101216',
  lupa: '#E6EEFF',
  globo: '#E9F7EE',
  pasta: '#FFF6DB',
  notas: '#F1F1F4',
  ampulheta: '#F1F1F4',
  cerebro: '#FFE9F1',
  video: '#E9F7EE',
};

// Desenhos (só o conteúdo de dentro da tag <svg>)
export const DESENHOS: Record<NomeIcone, string> = {
  computador: `
    <path d="M2.5 1.5h11v8h-11z" fill="#ECE9E1" stroke="#111114"/>
    <path d="M4 3h8v5H4z" fill="#2348E0"/>
    <path d="M5 4h3v1H5z M5 5h1v1H5z" fill="#9CB6FF"/>
    <path d="M6.5 9.5h3v2h-3z" fill="#D6D2C6" stroke="#111114"/>
    <path d="M1.5 11.5h13v3h-13z" fill="#ECE9E1" stroke="#111114"/>
    <path d="M3 13h1v1H3z" fill="#3BE37A"/>
    <path d="M9 13h4v1H9z" fill="#111114"/>`,
  monitor: `
    <path d="M2 2h12v9H2z" fill="#D9DCE3"/>
    <path d="M3 3h10v7H3z" fill="#000"/>
    <path d="M3 7h3l1-2 2 4 1-2h3" stroke="#3BE37A" stroke-width=".7" fill="none"/>
    <path d="M5 12h6v2H5z" fill="#D9DCE3"/>`,
  lupa: `
    <circle cx="6.5" cy="6.5" r="4.5" fill="#fff" stroke="#111114" stroke-width="1.3"/>
    <path d="M10 10l4.5 4.5" stroke="#111114" stroke-width="2.3"/>
    <path d="M4.5 5h2v1h-2z" fill="#9CB6FF"/>`,
  globo: `
    <circle cx="8" cy="8" r="6.5" fill="#2F6BFF" stroke="#111114" stroke-width=".7"/>
    <path d="M4 4h3v2h2v2H6v3H4z M10 9h2v3h-2z M9 3h2v1H9z" fill="#44C267"/>`,
  pasta: `
    <path d="M1 3h6l1 2h7v9H1z" fill="#F4C542" stroke="#111114" stroke-width=".8"/>
    <path d="M1 6h14" stroke="#111114" stroke-width=".8"/>`,
  notas: `
    <path d="M3 1h10v14H3z" fill="#fff" stroke="#111114"/>
    <path d="M5 6h6M5 8h6M5 10h4" stroke="#111114"/>`,
  ampulheta: `
    <path d="M3 1h10v2l-4 5 4 5v2H3v-2l4-5-4-5z" fill="#fff" stroke="#111114" stroke-width=".8"/>
    <path d="M6 12h4v2H6z M7 5h2v1H7z" fill="#111114"/>`,
  cerebro: `
    <path d="M4 2h8v1H4z M2 3h12v1H2z M1 4h14v7H1z M2 11h12v1H2z M4 12h5v1H4z M9 12h3v3H9z" fill="#111114"/>
    <path d="M4 3h8v1H4z M2 4h12v7H2z M5 11h4v1H5z M10 11h1v3h-1z" fill="#F7A8C4"/>
    <path d="M8 4h1v3H8z M4 7h3v1H4z M10 8h3v1h-3z M6 9h1v1H6z M11 5h1v2h-1z" fill="#D9668F"/>
    <path d="M4 4h2v1H4z" fill="#FFD9E6"/>`,
  video: `
    <path d="M1.5 2.5h13v10h-13z" fill="#ECE9E1" stroke="#111114"/>
    <path d="M3 4h10v7H3z" fill="#1E8A4C"/>
    <path d="M6 5h1v5H6z M7 6h1v3H7z M8 6.5h1v2H8z M9 7h1v1H9z" fill="#fff"/>
    <path d="M5 13h6v1.5H5z" fill="#D6D2C6" stroke="#111114" stroke-width=".6"/>`,
};
