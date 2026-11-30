---
titulo: Tontura em idosos no SUS
resumo: Análise de dados das internações por tontura e distúrbios vestibulares
descricao: Uma análise em Python dos microdados do SUS, que mostra que a tontura em idosos quase não aparece nos dados hospitalares, e por quê.
status: pronto
destaque: true
ordem: 0
icone: cerebro
tags: [Dados, Python, Saúde]
links:
  codigo: https://github.com/Zanarino/vestibular-elderly-sus
diario:
  - data: 2026-11-30
    texto: análise de tontura em idosos publicada, com resultados e limitações
---

## O problema

Tontura é uma das queixas mais comuns em idosos e um fator de risco conhecido para quedas. Como fisioterapeuta vestibular, eu queria saber: **o que os dados públicos do SUS mostram sobre as internações de idosos por tontura e distúrbios vestibulares?**

## O que construí

Um pipeline em Python que baixa os microdados de internações do SIH/SUS (DATASUS), seleciona as pessoas com 60 anos ou mais e diagnóstico de tontura ou doença vestibular (CID-10 R42, H81 e H82), traduz os códigos e gera tabelas e gráficos.

- **Hipóteses escritas antes de ver os dados**, para não encontrar só o que eu queria.
- **Código testado** (pytest), separado dos notebooks que contam a história: pergunta → fonte dos dados → ETL → análise → resultados.
- **Recorte:** Rio de Janeiro, 2019–2023.

## O que encontrei

**1. A tontura quase nunca chega à internação como diagnóstico principal.** Foram 44 internações de idosos em 5 anos, num estado com mais de 16 milhões de habitantes: menos de uma por mês.

![Menos de 15 internações por ano no estado inteiro](/projetos/vestibular-admissions_per_year.png)

**2. Quando chega, o registro traz o sintoma, e não a causa.** Metade das internações foi codificada como tontura inespecífica (R42). A VPPB, o distúrbio vestibular mais comum na clínica, aparece em só 18%.

![Metade é codificada como tontura inespecífica](/projetos/vestibular-admissions_by_diagnosis.png)

**3. Só o diagnóstico principal é confiável.** Um dos campos de diagnóstico secundário tem o marcador "0000" em todas as linhas: *parece* 100% preenchido, mas está vazio. Os outros estão preenchidos em no máximo 22% das internações. A tontura que acompanha outras internações, inclusive quedas, fica invisível.

![Só o diagnóstico principal é preenchido de forma confiável](/projetos/vestibular-diagnosis_fill_rates.png)

**Na prática:** os dados hospitalares não servem para planejar o cuidado vestibular. A tontura em idosos é tratada, ou deixa de ser, na atenção primária e no ambulatório, onde a reabilitação vestibular faz diferença.

## Limitações

- **Poucos casos:** 44 internações permitem só descrição, sem testes estatísticos.
- **Só o diagnóstico principal:** os números são um piso; o real é maior.
- **Só internações do SUS:** ficam de fora o ambulatório e o setor privado.
- **Contagens, não taxas:** comparar idade e sexo exigiria dados de população (IBGE).

## O que aprendi

- **Medir a qualidade antes de confiar no dado.** Um campo que parece completo pode estar vazio; uma checagem simples de valores ausentes não teria visto isso.
- **Um resultado pequeno também é um resultado.** O baixo volume virou o principal achado, e não um fracasso da análise.
- **Privacidade com eventos raros.** Com poucos casos, município, data, idade e sexo juntos podem identificar alguém. Por isso essas informações ficam ocultas nas saídas publicadas.

**Tecnologias:** Python · pandas · matplotlib · PySUS · pytest
