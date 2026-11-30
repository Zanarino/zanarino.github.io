---
titulo: GrantAll
resumo: Curadoria de editais de fomento para oferecer a clientes
descricao: Uma ferramenta que reúne editais de várias fontes num só lugar, mostra quais combinam com cada cliente e monta a proposta em PDF.
status: pronto
destaque: true
ordem: 2
icone: lupa
tags: [Web, Automação, Django, React]
diario:
  - data: 2026-09-17
    texto: primeiros resultados reais de busca na web
  - data: 2026-11-16
    texto: novo fluxo de curadoria, com caixa de entrada e base de editais
  - data: 2026-11-17
    texto: conectores de fontes e nota de compatibilidade com cada cliente
  - data: 2026-11-19
    texto: proposta ao cliente com prévia editável e PDF
  - data: 2026-11-23
    texto: primeira implantação no servidor, já em uso
---

## O problema

Quem trabalha com captação de recursos passa horas visitando sites de órgãos e fundações atrás de editais abertos. Depois ainda precisa decidir quais combinam com cada cliente e redigir a oferta do zero. Os editais ficam espalhados, os links muitas vezes levam a notícias em vez do edital, e é fácil perder um prazo.

## O que construí

Uma ferramenta interna, feita para uma consultoria de captação de recursos, que organiza todo o trabalho num fluxo único:

1. **Conectores** consultam as fontes automaticamente, cada uma no seu ritmo, e avisam quando alguma deixa de funcionar. Um radar de busca na web cobre o que não tem fonte fixa.
2. **Caixa de entrada:** todo edital novo chega a um só lugar, onde é aprovado, corrigido ou descartado. Duplicados são sinalizados, e todo edital precisa ter o link direto da página ou do PDF.
3. **Base de editais:** só o que foi revisado e aprovado.
4. **Clientes e score:** cadastro a partir do CNPJ e uma nota de 0 a 100 de compatibilidade entre cada edital e cada cliente, com o motivo de cada critério.
5. **Pipeline e proposta:** cada edital é direcionado aos clientes certos, com acompanhamento do andamento, e a ferramenta monta um resumo editável que vira PDF.

Funciona como app no computador, no celular e no tablet, com login, e roda num servidor próprio com backup diário.

## O que aprendi

- **Às vezes é preciso recomeçar o desenho.** A primeira versão tinha quatro formas de busca que não conversavam entre si. Troquei tudo por um único fluxo, e a ferramenta ficou mais simples de usar.
- **Escrever a especificação antes do código.** Cada etapa começou com histórias de uso e critérios de aceitação, o que deixou claro quando algo estava pronto.
- **Fontes da web quebram.** Mostrar a saúde de cada conector é o que evita descobrir tarde que uma fonte parou de trazer editais.

**Tecnologias:** Python · Django · PostgreSQL · React · TypeScript · Docker
