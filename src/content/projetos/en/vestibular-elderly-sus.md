---
titulo: Dizziness in older adults in Brazil's SUS
resumo: Data analysis of hospital admissions for dizziness and vestibular disorders
descricao: A Python analysis of Brazil's public health microdata showing that dizziness in older adults barely shows up in hospital data, and why.
status: pronto
destaque: true
ordem: 0
icone: cerebro
tags: [Data, Python, Healthcare]
links:
  codigo: https://github.com/Zanarino/vestibular-elderly-sus
diario:
  - data: 2026-11-30
    texto: dizziness-in-older-adults analysis published, with findings and limitations
---

## The problem

Dizziness is one of the most common complaints in older adults and a known risk factor for falls. As a vestibular physiotherapist, I wanted to know: **what do Brazil's public health records (SUS) show about hospital admissions of older adults for dizziness and vestibular disorders?**

## What I built

A Python pipeline that downloads hospital admission microdata from SIH/SUS (DATASUS), selects people aged 60+ with a dizziness or vestibular diagnosis (ICD-10 R42, H81 and H82), decodes the records and produces tables and charts.

- **Hypotheses written before looking at the data**, so I would not just find what I wanted.
- **Tested code** (pytest), kept apart from the notebooks that tell the story: question → data source → ETL → analysis → findings.
- **Scope:** Rio de Janeiro state, 2019–2023.

## What I found

**1. Dizziness almost never reaches hospital admission as the main diagnosis.** There were 44 admissions of older adults in 5 years, in a state of over 16 million people: fewer than one a month.

![Fewer than 15 admissions a year in the whole state](/projetos/vestibular-admissions_per_year.png)

**2. When it does, the record names the symptom, not the cause.** Half of admissions were coded as unspecific dizziness (R42). BPPV, the most common vestibular disorder in clinical practice, accounts for only 18%.

![Half are coded as unspecific dizziness](/projetos/vestibular-admissions_by_diagnosis.png)

**3. Only the main diagnosis can be trusted.** One secondary-diagnosis field holds the placeholder "0000" in every row: it *looks* 100% complete but is empty. The others are filled in 22% of admissions or fewer. Dizziness that accompanies other admissions, including falls, is invisible.

![Only the main diagnosis is reliably filled in](/projetos/vestibular-diagnosis_fill_rates.png)

**In practice:** hospital data cannot be used to plan vestibular care. Dizziness in older adults is managed, or missed, in primary and outpatient care, where vestibular rehabilitation makes a difference.

## Limitations

- **Few cases:** 44 admissions allow description only, with no statistical tests.
- **Main diagnosis only:** figures are a lower bound; the real number is higher.
- **SUS admissions only:** outpatient care and the private sector are not included.
- **Counts, not rates:** comparing age and sex would need population data (IBGE).

## What I learned

- **Measure data quality before trusting the data.** A field that looks complete can be empty; a simple missing-value check would have missed it.
- **A small result is still a result.** The low volume became the main finding, not a failure of the analysis.
- **Privacy with rare events.** With few cases, municipality, date, age and sex together could identify someone, so they are hidden in the published outputs.

**Tech:** Python · pandas · matplotlib · PySUS · pytest
