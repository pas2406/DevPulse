# DevPulse

Landing page marketing pour **DevPulse**, un produit SaaS de **supervision / monitoring d'API** : uptime monitoring, alertes instantanées, dashboards de latence et intégrations.

Construite avec **Next.js (App Router, JavaScript)** et du **CSS pur** (un seul `globals.css`, aucune dépendance UI superflue).

## Aperçu

- **Hero avec terminal animé** — un faux terminal qui « tape » en boucle des checks d'API (statuts 200/503, latences, alertes Slack/PagerDuty).
- **Tarifs avec bascule mensuel / annuel** — toggle interactif, remise de 20 % en annuel, 3 plans (Starter, Pro, Enterprise).
- **FAQ en accordéon** — questions/réponses qui s'ouvrent et se ferment avec animation.
- **Sections** — barre « trusted by », grille de fonctionnalités, footer complet.
- **SEO** — `metadata` complet (title, description, keywords, OpenGraph, Twitter) dans `app/layout.jsx`, `lang="fr"`, h1 unique, structure sémantique, `app/sitemap.js` et `app/robots.js`.
- **Responsive** mobile-first, thème sombre/technique, accent « pulse » vert/cyan.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Build & production

```bash
npm run build
npm run start
```

## Lint

```bash
npm run lint
```

## Structure

```
DevPulse/
├── app/
│   ├── layout.jsx       # metadata SEO + import du CSS global, lang="fr"
│   ├── page.jsx         # assemblage des sections
│   ├── globals.css      # design system complet
│   ├── sitemap.js       # sitemap.xml généré
│   └── robots.js        # robots.txt généré
├── components/
│   ├── Navbar.jsx
│   ├── HeroTerminal.jsx # 'use client' — terminal animé
│   ├── Logos.jsx
│   ├── Features.jsx
│   ├── Pricing.jsx      # 'use client' — toggle mensuel/annuel
│   ├── Faq.jsx          # 'use client' — accordéon
│   └── Footer.jsx
├── package.json
├── next.config.js
├── jsconfig.json
└── .gitignore
```

## Déploiement sur Vercel

1. Poussez le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com), importez le repo : Vercel détecte automatiquement Next.js.
3. Aucune variable d'environnement n'est requise. Cliquez sur **Deploy**.

Pensez à mettre à jour la constante `SITE_URL` dans `app/layout.jsx`, `app/sitemap.js` et `app/robots.js` avec votre domaine de production.
