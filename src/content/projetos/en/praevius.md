---
titulo: Praevius
resumo: Hospitalization risk in older adults with machine learning
descricao: An open-source tool that estimates the risk of hospital admission for older patients from routine clinical data, and explains the reasons behind each result.
status: pronto
destaque: true
ordem: 1
icone: monitor
tags: [Machine Learning, Python, Healthcare]
links:
  site: https://praevius.nodnex.com.br
diario:
  - data: 2026-06-12
    texto: clinical app complete, with a PDF assessment report
  - data: 2026-06-17
    texto: 1-year model published on Hugging Face
  - data: 2026-06-26
    texto: version 0.1.1, with an interactive in-browser demo
---

## The problem

Many hospital admissions of older adults are preventable. They are usually preceded by signs of decline (slower gait, falls, more medications, cognitive decline), but putting all of that together in your head, patient by patient, is hard. **Can routine clinical data flag who needs more attention before a crisis?**

## What I built

A clinical decision-support tool for health professionals who work with older adults, with no data science knowledge required.

- **Risk band** for hospital admission within 1 year (low, moderate or high), based on data such as gait speed, falls, medications and MMSE.
- **An explanation for each result** (SHAP): which factors raised and which lowered that patient's risk.
- **An agreement indicator** across three models, showing when a result is unstable.
- **A bilingual app** (Portuguese and English) that runs on your own computer, with a PDF report. No patient data is stored.
- **An installable Python package**, with automated tests, a model published on Hugging Face and an [interactive demo](https://huggingface.co/spaces/Zanarino/praevius-demo) that runs in the browser with nothing to install.

![Example SHAP explanation for a fictional patient: red raises the risk, blue lowers it](/projetos/praevius-shap_example.png)

## Limitations

- **Little data:** the model was trained on 117 visits from 30 patients. The honest 1-year estimate is an AUC of 0.74, with high variation across patient groups.
- **The 3-year model does not work:** it scored below chance, so the app does not show that result.
- **The percentages are not calibrated:** that is why the tool shows risk bands instead of an exact number.
- **It is a research prototype**, not a medical device. It must not be used for clinical decisions.

## What I learned

- **Honest numbers beat pretty ones.** The first version had an AUC of 0.82, but it was inflated by data leakage: visits from the same patient ended up in both training and testing. Once I split by patient, the number dropped, and became true.
- **Explaining matters as much as predicting.** A score alone does not help a clinician; showing the factors behind it lets the team discuss the case.
- **The interface has to be honest too.** When I measured calibration and saw the percentages could not be trusted, I changed what every screen displays.

**Tech:** Python · scikit-learn · SHAP · Streamlit · Gradio · pytest
