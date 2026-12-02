# Portfolio — Maxime Farré

Site carrière bilingue présentant un profil à la croisée de la finance, de l’entrepreneuriat et de la technologie. Il utilise Next.js App Router, TypeScript, Tailwind CSS et next-intl.

## Développement

```bash
npm ci
npm run dev
```

Le site est accessible sur `http://localhost:3000`. Avant une mise en ligne :

```bash
npm run lint
npx tsc --noEmit
npm run build
```

`npm run build` lance aussi `npm run check:data`, qui contrôle les projets, leurs traductions anglaises, catégories, médias et liens internes déclarés.

## Organisation

Les routes canoniques commencent par `/fr` ou `/en` : accueil, `/about`, `/projects`, `/projects/[slug]`, `/experiences`, `/cv` et `/contact`. Les anciennes routes `/a-propos` et `/projets` redirigent de manière permanente vers les routes correspondantes.

- `src/app/` : pages, métadonnées et styles globaux.
- `src/components/` : composants de mise en page, d’accueil et de projets.
- `src/data/` : données personnelles, projets, expériences, compétences et coordonnées ; `project-i18n.ts` contient les traductions des projets.
- `src/messages/` : textes d’interface français et anglais.
- `src/i18n/` : configuration des langues et de la navigation.
- `public/` : images et CV PDF.

Pour ajouter un projet, renseigner ses données françaises dans `src/data/projects.ts`, sa traduction dans `src/data/project-i18n.ts` et ses catégories dans `projectCategories`. Vérifier les médias et liens avec `npm run check:data`.

## Déploiement

Importer le dépôt dans Vercel avec les réglages Next.js et définir `NEXT_PUBLIC_SITE_URL` avec l’URL publique de production. À défaut, l’URL utilisée pour les métadonnées, le sitemap et robots.txt est `https://maxime-farre.vercel.app`. Déployer après validation locale et vérifier les pages et le CV sur le domaine public.
