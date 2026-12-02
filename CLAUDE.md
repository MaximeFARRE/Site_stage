# Instructions projet

Consulter `AGENTS.md` pour la mission, les contraintes et la palette. Le site utilise Next.js App Router, TypeScript, Tailwind CSS et next-intl ; éviter les dépendances inutiles.

Les routes publiques sont localisées sous `/fr` et `/en`. Les textes d’interface sont dans `src/messages/`, les données éditoriales dans `src/data/` et les médias dans `public/`. Conserver les deux langues lors de chaque évolution. Les anciennes routes françaises redirigent vers les routes canoniques.

Réutiliser les composants et styles existants ; préserver les informations personnelles et les contenus. Avant livraison, exécuter les contrôles adaptés, notamment `npm run lint`, `npx tsc --noEmit` et `npm run build` pour les modifications TypeScript. Le build vérifie aussi les données des projets.
