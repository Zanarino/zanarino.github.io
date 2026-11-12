# rafael/projetos

Meu site pessoal com os apps e projetos que estou construindo.
Feito com [Astro](https://astro.build), HTML e CSS puro.

---

## Rodar no computador

Precisa do [Node.js](https://nodejs.org) instalado (versão 22 ou mais nova).

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # abre o site em http://localhost:4321
```

Enquanto o `npm run dev` estiver rodando, qualquer arquivo salvo atualiza o site na hora.

Outros comandos:

| Comando           | O que faz                                          |
| ----------------- | -------------------------------------------------- |
| `npm run build`   | Gera a versão final do site na pasta `dist/`       |
| `npm run preview` | Abre a versão final para conferir antes de publicar |

---

## Tarefas do dia a dia

### Adicionar um projeto novo

1. Vá em `src/content/projetos/`.
2. Copie o arquivo `_modelo.md` e renomeie (ex.: `meu-app.md`).
   - O nome do arquivo vira o endereço da página: `/projetos/meu-app/`
   - **Tire o `_` do começo** — arquivos com `_` são ignorados.
3. Preencha os campos (o modelo explica cada um) e escreva o texto do projeto embaixo do segundo `---`.

Pronto: ele aparece na lista "Meus projetos" e ganha a própria página.
Para aparecer também em "Em destaque", use `destaque: true`.

### Postar uma atualização no diário de bordo

No arquivo do projeto, adicione um item em `diario`:

```yaml
diario:
  - data: 2026-11-20
    texto: tela de cadastro funcionando
```

As 4 atualizações mais recentes (de todos os projetos) aparecem na janela `atualizacoes.txt` da página inicial.

### Mudar o status de um projeto

Troque o campo `status` para `pronto`, `construcao` ou `ideia`.

### Mudar textos, bio, e-mail e links

Tudo fica em **`src/data/site.ts`**.

### Colocar sua foto

Salve a foto em `public/` (ex.: `public/foto.jpg`) e escreva `foto: '/foto.jpg'` em `src/data/site.ts`.

### Mudar cores ou fontes

Tudo fica no topo de **`src/styles/global.css`**, na seção TOKENS.

### Colocar imagens num projeto

Salve a imagem em `public/projetos/` e, no texto do projeto, escreva:

```md
![Descrição da imagem](/projetos/minha-imagem.png)
```

---

## Onde fica cada coisa

```
├── public/                    Arquivos servidos como estão (favicon, fotos, imagens)
├── src/
│   ├── content/
│   │   └── projetos/          ★ UM ARQUIVO .md POR PROJETO (é aqui que você mais mexe)
│   │       └── _modelo.md     Modelo para copiar ao criar um projeto
│   ├── content.config.ts      Regras dos campos de cada projeto (titulo, status...)
│   │
│   ├── data/
│   │   └── site.ts            ★ Seus dados: bio, e-mail, links, textos do topo
│   │
│   ├── styles/
│   │   └── global.css         ★ Cores, fontes e estilos gerais
│   │
│   ├── components/            Peças da página, separadas por onde aparecem
│   │   ├── layout/            Cabeçalho e rodapé (aparecem em todas as páginas)
│   │   ├── home/              Seções da página inicial (topo, destaques, lista, sobre)
│   │   └── ui/                Peças reaproveitáveis (ícone, janela retrô, etiqueta de status)
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro   Molde de todas as páginas (<head>, fontes, cabeçalho, rodapé)
│   │
│   ├── lib/                   Funções de apoio
│   │   ├── projetos.ts        Buscar, ordenar e formatar projetos e datas
│   │   └── icones.ts          Desenhos dos ícones em pixel art
│   │
│   └── pages/                 Cada arquivo aqui vira uma página do site
│       ├── index.astro        Página inicial  →  /
│       ├── 404.astro          Página de erro
│       └── projetos/[id].astro  Página de cada projeto  →  /projetos/nome/
│
├── astro.config.mjs           Configuração do Astro (endereço do site)
└── package.json               Dependências e comandos
```

★ = arquivos que você vai editar com frequência.

---

## Publicar na internet (Vercel)

1. Crie uma conta em [vercel.com](https://vercel.com) entrando com o GitHub.
2. Clique em **Add New → Project** e escolha este repositório.
3. A Vercel reconhece o Astro sozinha. Clique em **Deploy**.

A partir daí, cada alteração enviada ao GitHub publica o site automaticamente.
Quando tiver um domínio próprio, configure na Vercel e atualize `site` em `astro.config.mjs`.
