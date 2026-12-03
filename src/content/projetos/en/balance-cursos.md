---
titulo: Balance Cursos
resumo: A vestibular rehabilitation course platform for physical therapists
descricao: A members-only area where approved physical therapists find vestibular rehabilitation maneuvers and protocols, with video and step-by-step instructions.
status: construcao
destaque: true
ordem: 3
icone: video
tags: [Web, Health, Next.js, React]
diario:
  - data: 2026-04-30
    texto: project started
  - data: 2026-05-19
    texto: full platform, with login, access approval, maneuvers, protocols and videos
  - data: 2026-12-03
    texto: new name and visual identity, from NeuroBalance to Balance Cursos
---

## The problem

Physical therapists who treat patients with dizziness need vestibular rehabilitation maneuvers and protocols close at hand. This material is usually scattered across papers, loose videos and notes, and it does not always show how to perform each step or when each repositioning maneuver or exercise is the right one to use. It is also content for professionals, so it should not be open to everyone.

## What I built

A restricted-access web platform built for physical therapy professionals:

1. **Sign-up with approval.** Anyone can create an account, but they only reach the content after being approved. Until then, they see a waiting page.
2. **Maneuvers.** Each maneuver has a description, step-by-step instructions and a video of how it is done, such as Epley, Semont, Zuma-Maia, Brandt-Daroff and gaze stabilization exercises.
3. **Protocols.** Protocols for each clinical condition, such as posterior canal BPPV, horizontal canal BPPV and unilateral vestibular hypofunction, with links to the maneuvers each one uses.
4. **Content that is easy to update.** Maneuvers and protocols live in simple files. Adding a new maneuver means adding one entry, with no database.
5. **Flexibility.** It can be used for any profession and by any teacher who wants to restrict or guide their students, protecting the course content according to each student's level of knowledge or progress in the course.

![Balance Cursos home page: sign in or request practitioner access](/projetos/balance-cursos-landing.jpg)

## What I learned

- **Permissions must be read fresh.** Who is approved is cached in the login session for a while. So the access check reads the up-to-date account, and an approval takes effect right away.
- **Start simple.** Keeping content in files instead of a database made the first launch much faster, and it can be swapped later as the content grows.
- **Video has more than one path.** The player accepts YouTube videos and videos from a dedicated hosting service, which makes it possible to protect paid videos in the future.
- **My first brand kit, and my first time with Clerk.** I designed the brand kit on my own and got to know Clerk, a platform for user authentication. The flow may not be the most practical yet, but it is simple enough for a first version.

**Tech:** Next.js · React · TypeScript · Tailwind CSS · Clerk · Cloudinary · Vercel
