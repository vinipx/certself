# CertSelf

A study portal for technical certifications: study guides, flashcards, quizzes, mock exams and cheat sheets, with every answer explained. One site, one engine, any number of certifications. Home of [certself.com](https://certself.com).

## Start

```bash
npm install          # Node 20 or later
npm run dev          # localhost:3000
```

## How it is organized

| Folder | What it holds |
|---|---|
| `content/<provider>/<track>/` | One certification: facts, questions, cards, study guide |
| `content/<provider>/provider.ts` | The provider's name and summary |
| `content/topics.ts` | The topics people browse by |
| `src/` | The interface. It knows nothing about any subject |
| `plugins/` | Reads `content/` and creates the pages |
| `templates/track/` | What a new certification starts from |

The folder path is the URL, so `content/aws/solutions-architect-associate/` is served at `/aws/solutions-architect-associate`. Each page loads only the content it needs.

Visitors see their progress as a star map or a gauge. It is worked out in `src/lib/progress.ts` and kept in their own browser: there is no account and no server.

## Add a certification

```bash
npm run new-track -- kubernetes/ckad "Certified Kubernetes Application Developer" --provider-name "Kubernetes" --short "CKAD"
npm run validate kubernetes/ckad
```

It starts as a draft: visible in `npm run dev`, left out of the published site until you remove `draft: true`. [docs/planning-a-track.md](docs/planning-a-track.md) explains how to plan the content.

## Publish

Pushing to `main` builds the site and deploys it to GitHub Pages. One-time setup:

1. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
2. On the same page, set **Custom domain** to `certself.com`.
3. At your registrar, point `certself.com` at GitHub Pages ([current DNS records](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)) and forward `certself.org` to `https://certself.com`.
4. Turn on **Enforce HTTPS** when GitHub offers it.
