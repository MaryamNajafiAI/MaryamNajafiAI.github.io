# maryamnajafiai.github.io

Personal website of **Maryam Najafi**, senior AI researcher and technical lead: a short home page (About plus CV / Publications / Projects tabs), CV, publications, a one-line-per-project list, teaching, the bilingual (Persian / English) series **From Research to Production · از ریسرچ تا پروداکشن**, and a Contact me popup.

Live at **https://maryamnajafiai.github.io**. Built with [Astro](https://astro.build). The source lives on `main`; the built site is published to the `gh-pages` branch, which GitHub Pages serves.

Design: editorial layout, Fraunces / Inter / JetBrains Mono / Vazirmatn, light and dark themes, with a palette built around PANTONE 14-4812 **Aqua Splash**, the Pantone Color of the Year 2027 (`#85CED1`). Aqua Splash is used for diagrams and highlights; the darker `#176B70` carries text-level links and buttons so contrast stays above WCAG AA.

## Edit content

Everything on the main pages comes from four data files:

| File | What it holds |
|---|---|
| `src/data/profile.ts` | name, headline, links, intro, stats, research themes, expertise, toolkit, languages, **email** (empty = hidden; the contact form also sends here) |
| `src/data/publications.ts` | papers, links, BibTeX, under-review work |
| `src/data/career.ts` | experience, education, teaching (Dr. Nikolov's modules), mentoring, awards, news |
| `src/data/projects.ts` | current and completed projects, one line each (keep them high level) |

## Add a post

Each part of the series is one page, `/writing/part-NN/`, with a Persian tab and an English tab. Parts are grouped into chapters (`foundations`, `rag`, `agents`, defined in `src/lib/posts.ts`). Each part has two files with the same slug:

```
src/content/posts/fa/part-13.md   ← Persian original
src/content/posts/en/part-13.md   ← English version
```

Frontmatter (same keys in both files):

```yaml
---
lang: "fa"            # or "en"
part: 13
slug: "part-13"
chapter: "agents"
date: "2026-12-05"
series: "از ریسرچ تا پروداکشن"   # or "From Research to Production"
title: "…"
summary: "…"          # the hook line, shown on cards
tags: ["RAG", "LLM"]
---
```

Single line breaks are kept, so LinkedIn text can be pasted as is. Put the pinned-comment details under `## 💬 جزئیات و مثال‌ها` / `## 💬 Details and examples` and the sources under `## 📎 منابع` / `## 📎 Sources`.

## Contact form

The "Contact me" button in the header opens a popup (also opened by any link to `/#contact`). Its form posts to [FormSubmit](https://formsubmit.co/documentation), which emails each message (with an optional attachment of up to 10 MB in total) to the address in `profile.email`. The first message sent through the form triggers a one-time activation email from FormSubmit; click "Activate Form" in it once, and every later message arrives normally. Check the spam folder if the activation email does not appear.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Publish

```bash
./deploy/publish.sh   # builds and force-pushes dist/ to the gh-pages branch
```

To publish automatically on every push instead, move `deploy/github-actions-workflow.yml` to `.github/workflows/deploy.yml` and set Pages to "GitHub Actions". Pushing a workflow file needs a token with the `workflow` scope (`gh auth refresh -s workflow`).

## Checks

```bash
python3 tools/audit.py dist     # SEO and link check of the built site (expects TOTAL ISSUES: 0)
python3 tools/contrast.py       # colour contrast of the light and dark themes (expects 0 failures)
python3 tools/make_images.py    # regenerates the link-preview image and the app icon
```

`public/Maryam_Najafi_CV.pdf` is the public CV (no phone number). The full CV with the phone number stays in `~/Desktop/CV`.
