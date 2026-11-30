---
titulo: GrantAll
resumo: Curating funding calls to offer to clients
descricao: A tool that gathers funding calls from many sources in one place, shows which ones fit each client and builds the proposal as a PDF.
status: pronto
destaque: true
ordem: 2
icone: lupa
tags: [Web, Automation, Django, React]
diario:
  - data: 2026-09-17
    texto: first real web search results
  - data: 2026-11-16
    texto: new curation flow, with an inbox and a base of funding calls
  - data: 2026-11-17
    texto: source connectors and a fit score for each client
  - data: 2026-11-19
    texto: client proposal with editable preview and PDF
  - data: 2026-11-23
    texto: first deployment to the server, now in use
---

## The problem

People who work in fundraising spend hours visiting the websites of agencies and foundations looking for open funding calls. Then they still have to decide which ones fit each client and write the offer from scratch. Calls are scattered, links often lead to a news story instead of the call itself, and it is easy to miss a deadline.

## What I built

An internal tool, built for a fundraising consultancy, that organizes the whole job into a single flow:

1. **Connectors** check each source automatically, each on its own schedule, and flag when one stops working. A web search radar covers what has no fixed source.
2. **Inbox:** every new call lands in one place, where it is approved, corrected or discarded. Duplicates are flagged, and every call must have a direct link to its page or PDF.
3. **Base of calls:** only what has been reviewed and approved.
4. **Clients and score:** clients are registered from their company ID (CNPJ), and each call gets a 0–100 fit score for each client, with the reason behind every criterion.
5. **Pipeline and proposal:** each call is sent to the right clients and tracked, and the tool builds an editable summary that turns into a PDF.

It works as an app on computer, phone and tablet, with login, and runs on its own server with daily backups.

## What I learned

- **Sometimes you have to redo the design.** The first version had four ways to search that did not talk to each other. I replaced them all with a single flow, and the tool became simpler to use.
- **Write the spec before the code.** Each stage started with user stories and acceptance criteria, which made it clear when something was done.
- **Web sources break.** Showing the health of each connector is what keeps you from finding out too late that a source stopped bringing in calls.

**Tech:** Python · Django · PostgreSQL · React · TypeScript · Docker
