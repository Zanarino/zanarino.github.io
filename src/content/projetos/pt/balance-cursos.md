---
titulo: Balance Cursos
resumo: Plataforma de cursos em reabilitação vestibular para fisioterapeutas
descricao: Uma área fechada onde fisioterapeutas aprovados encontram manobras e protocolos de reabilitação vestibular, com vídeo e passo a passo.
status: construcao
destaque: true
ordem: 3
icone: video
tags: [Web, Saúde, Next.js, React]
diario:
  - data: 2026-04-30
    texto: início do projeto
  - data: 2026-05-19
    texto: plataforma completa, com login, aprovação de acesso, manobras, protocolos e vídeos
  - data: 2026-12-03
    texto: novo nome e nova identidade visual, de NeuroBalance para Balance Cursos
---

## O problema

Fisioterapeutas que atendem pacientes com tontura precisam ter à mão as manobras e os protocolos de reabilitação vestibular. Esse material costuma estar espalhado em artigos, vídeos soltos e anotações, e nem sempre mostra a execução passo a passo e a indicação correta de cada manobra de reposicionamento ou exercício. Além disso, é um conteúdo para profissionais: não faz sentido deixá-lo aberto para qualquer pessoa.

## O que construí

Uma plataforma web de acesso restrito, pensada para profissionais de fisioterapia:

1. **Cadastro com aprovação.** Qualquer pessoa pode criar uma conta, mas só entra no conteúdo depois de ser aprovada. Até lá, vê uma página de espera.
2. **Manobras.** Cada manobra tem descrição, passo a passo e vídeo da execução, como Epley, Semont, Zuma-Maia, Brandt-Daroff e exercícios de estabilização do olhar.
3. **Protocolos.** Protocolos por quadro clínico, como VPPB de canal posterior, VPPB de canal horizontal e hipofunção vestibular unilateral, com links para as manobras usadas em cada um.
4. **Conteúdo fácil de atualizar.** Manobras e protocolos ficam em arquivos simples. Para incluir uma manobra nova, basta acrescentar um item, sem banco de dados.
5. **Flexibilidade.** Pode ser usado para qualquer profissão e qualquer professor que queira restringir ou orientar seus alunos, protegendo o conteúdo do curso de acordo com nível de conhecimento ou avanço no curso.

![Página inicial do Balance Cursos: entrar na conta ou pedir acesso como profissional](/projetos/balance-cursos-landing.jpg)

## O que aprendi

- **A permissão precisa ser lida na hora.** A informação de quem está aprovado fica guardada no login por um tempo. Por isso a checagem de acesso consulta o cadastro atualizado, e uma aprovação vale logo em seguida.
- **Começar simples.** Guardar o conteúdo em arquivos em vez de num banco de dados deixou o primeiro lançamento muito mais rápido, e dá para trocar depois, quando o volume crescer.
- **Vídeo tem mais de um caminho.** O player aceita vídeos do YouTube e de um serviço próprio de hospedagem, o que permite, no futuro, proteger os vídeos pagos.
- **Primeira vez fazendo brand kit e conheci a plataforma Clerk.** Desenvolvi o brand kit da marca sozinho e conheci essa plataforma Clerk para criação de user authentication, talvez não tenha o fluxo mais prático ainda, mas é simples para uma primeira versão.

**Tecnologias:** Next.js · React · TypeScript · Tailwind CSS · Clerk · Cloudinary · Vercel
