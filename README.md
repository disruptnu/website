# Disrupt Website

The website for [Disrupt](https://disruptnu.com), Northeastern University's largest undergraduate fintech club.

> [!IMPORTANT]
> **This repo is no longer updated.** Since November 29, 2026, the website's code lives in [Arsh-Jafri/disrupt-website](https://github.com/Arsh-Jafri/disrupt-website), a private repo. Ask Arsh Jafri for access. That repo also holds the Disrupt-Quant site at [disruptnu.com/quant](https://disruptnu.com/quant).
>
> The code here is the site as of April 28, 2026. Make changes in the new repo, not here.

## Stack

- **Framework:** React 18 + React Router
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **Hosting:** Vercel
- **Image optimization:** sharp, vite-plugin-image-optimizer, svgo

## Getting Started

```bash
npm install
npm run dev
```

Opens at [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Outputs to `dist/`. The Vite image optimizer runs automatically during build.

## Deploying

Don't deploy from this repo. Its code is out of date, and running `vercel deploy --prod` here would replace the live site with this older version.

disruptnu.com is hosted on Vercel under the project `disrupt-website`. It deploys automatically when changes are pushed to `main` in [Arsh-Jafri/disrupt-website](https://github.com/Arsh-Jafri/disrupt-website).

## Project Structure

```
src/
  Components/
    HomeComponents/       # Hero, WhoWeAre, WhatWeDo, Events, Community
    ConsultingComponents/ # Consulting page sections
    QuantComponents/      # Quant page sections
    ResearchComponents/   # Research page sections
    VenturesComponents/   # Finnovate page sections
    EventsComponents/     # Events page sections
    AboutComponents/      # About, Team, Leadership
    shared/               # Footer, FadeIn
  Content/                # Static text content
  img/                    # Image assets (WebP)
public/
  logos/                  # Brand logos (PNG)
```

## Key Files

- `context.md` - Brand voice, content guide, page-by-page requirements
- `DESIGN-SYSTEM.md` - Colors, typography, spacing, component patterns
- `TODO.md` - Outstanding tasks and placeholder content

## Contributors

- Arsh Jafri
- Preet Singh
- Brian Kapusta
- Helen Miao
- Connor Tessaro
- Harsh Singh

Last updated November 29, 2026 by Arsh Jafri.
