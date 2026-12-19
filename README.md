# Srinath Swamy · Portfolio

I use this site to document applied AI and data projects: what I built, how I tested it, and what the results do **not** prove.

[Live portfolio](https://srinath-portfolio-five.vercel.app/) · [Projects](https://srinath-portfolio-five.vercel.app/projects) · [Engineering notes](https://srinath-portfolio-five.vercel.app/blog) · [Résumé](https://srinath-portfolio-five.vercel.app/resume)

[![The Indian Macro Terminal case study on the live portfolio, showing the research summary, technology stack, and links to the RBI replay](docs/portfolio-case-study.jpg)](https://srinath-portfolio-five.vercel.app/projects/indian-macro-terminal)

*The live case study: one question to explore, the sources behind it, and the limits of the result.*

## Start with the evidence

| Project | Question | Where to look |
| --- | --- | --- |
| **Indian Macro Terminal** | What moved after an RBI decision, and what can the closing prices actually tell us? | [Case study](https://srinath-portfolio-five.vercel.app/projects/indian-macro-terminal) · [RBI decision replay](https://india-macro-terminal.onrender.com/macro#policy-replay) |
| **Solar PV Ramp Detection** | Do sky images catch more severe ramps at the same false-warning limit? | [Case study](https://srinath-portfolio-five.vercel.app/projects/solar-pv-ramp-detection) · [Power-only vs. power + sky comparison](https://github.com/srinath9121/SOLAR-POWER-RAMP-FORECASTING/blob/main/docs/CAMERA_COMPARISON.md) |

This repository powers the portfolio. The market pipeline, research code, and model artifacts live in their own repositories.

## How the site is built

```text
content/projects/*.mdx + src/config/projects.ts → /projects and /projects/[slug]
content/blog/*.mdx                            → /blog and /blog/[slug]
src/app + src/components                     → shared layout, navigation and theme
```

**Next.js App Router, React, and TypeScript** handle the site. **MDX** holds long-form project notes and articles; configuration files hold structured details that appear on multiple pages. **Tailwind CSS**, Radix UI, and Motion handle styling and interaction. The public site is deployed on **Vercel**.

| Where | What to change |
| --- | --- |
| [`content/projects/`](content/projects/) | Project write-ups, methodology, and links to evidence |
| [`src/config/projects.ts`](src/config/projects.ts) | Project cards, featured entries, and external links |
| [`content/blog/`](content/blog/) | Engineering notes and articles |
| [`src/config/meta.ts`](src/config/meta.ts) | Site title, canonical URL, and sharing metadata |
| [`src/app/`](src/app/) | Routes, metadata, and API handlers |

## Run locally

Use Node.js 20+ and npm. The main portfolio pages do not require API keys.

```bash
git clone https://github.com/srinath9121/Srinath-portfolio.git
cd Srinath-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000), then check `/projects`, an individual project page, and `/resume`.

To verify the production build locally:

```bash
npm run build
npm start
```

## Deploy

Import the repository into Vercel as a Next.js project and use its default build settings. For a separate deployment, update the canonical URL in [`src/config/meta.ts`](src/config/meta.ts). The visitor counter can optionally use `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`; keep those server-side. They are not needed to browse project notes.

## License

[MIT](LICENSE). The existing copyright notice is preserved.
