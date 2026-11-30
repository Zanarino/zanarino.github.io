---
titulo: Praevius
resumo: Risco de hospitalização em idosos com machine learning
descricao: Uma ferramenta de código aberto que estima o risco de internação de pacientes idosos a partir de dados clínicos de rotina, e explica o porquê de cada resultado.
status: pronto
destaque: true
ordem: 1
icone: monitor
tags: [Machine Learning, Python, Saúde]
links:
  site: https://praevius.nodnex.com.br
diario:
  - data: 2026-06-12
    texto: app clínico completo, com relatório da avaliação em PDF
  - data: 2026-06-17
    texto: modelo de 1 ano publicado no Hugging Face
  - data: 2026-06-26
    texto: versão 0.1.1, com demo interativa no navegador
---

## O problema

Muitas internações de idosos são evitáveis. Antes delas costuma haver sinais de declínio (marcha mais lenta, quedas, mais remédios, queda cognitiva), mas juntar tudo isso de cabeça, paciente por paciente, é difícil. **Dá para usar esses dados de rotina para apontar quem precisa de mais atenção antes da crise?**

## O que construí

Uma ferramenta de apoio à decisão clínica, feita para profissionais de saúde que atendem idosos, sem exigir conhecimento de ciência de dados.

- **Faixa de risco** de internação em 1 ano (baixo, moderado ou alto), calculada a partir de dados como velocidade de marcha, quedas, medicamentos e MEEM.
- **Explicação de cada resultado** (SHAP): quais fatores aumentaram e quais reduziram o risco daquele paciente.
- **Indicador de concordância** entre três modelos, para mostrar quando o resultado é instável.
- **App bilíngue** (português e inglês) que roda no próprio computador, com relatório em PDF. Nenhum dado de paciente é armazenado.
- **Pacote Python instalável**, com testes automatizados, modelo publicado no Hugging Face e uma [demo interativa](https://huggingface.co/spaces/Zanarino/praevius-demo) que funciona no navegador, sem instalar nada.

![Exemplo de explicação SHAP para um paciente fictício: em vermelho, o que aumenta o risco; em azul, o que reduz](/projetos/praevius-shap_example.png)

## Limitações

- **Poucos dados:** o modelo foi treinado com 117 visitas de 30 pacientes. A estimativa honesta de desempenho em 1 ano é AUC 0,74, com variação alta entre grupos de pacientes.
- **O modelo de 3 anos não funciona:** ficou abaixo do acaso, por isso o app não mostra esse resultado.
- **As porcentagens não são calibradas:** por isso a ferramenta mostra faixas de risco, e não um número exato.
- **É um protótipo de pesquisa**, e não um dispositivo médico. Não deve ser usado para decisões clínicas.

## O que aprendi

- **Números honestos valem mais que números bonitos.** A primeira versão tinha AUC 0,82, mas inflado por vazamento de dados: visitas do mesmo paciente caíam no treino e no teste. Depois de separar por paciente, o número caiu, e passou a ser verdadeiro.
- **Explicar é tão importante quanto prever.** Um escore sozinho não ajuda o clínico; mostrar os fatores por trás dele permite discutir o caso com a equipe.
- **A interface também precisa ser honesta.** Quando medi a calibração e vi que as porcentagens não eram confiáveis, mudei o que todas as telas exibem.

**Tecnologias:** Python · scikit-learn · SHAP · Streamlit · Gradio · pytest
