# Site carrière

Construire un site simple, élégant, crédible et responsive pour des recruteurs en finance, entrepreneuriat et technologie.

Les routes canoniques sont `/fr` et `/en`, avec `/about`, `/projects`, `/projects/[slug]`, `/experiences`, `/cv` et `/contact`. Les anciennes routes `/a-propos` et `/projets` sont des redirections permanentes. Ne pas ajouter de blog, base de données, CMS, authentification ou API complexe.

Le contenu éditorial est dans `src/data/` et les textes d’interface localisés dans `src/messages/`. Garder les versions française et anglaise cohérentes. Les données des projets sont dans `projects.ts` et `project-i18n.ts` ; les catégories explicites sont associées aux slugs dans `projects.ts`.

Privilégier du code simple, les composants réutilisables existants et peu de dépendances ou d’animations. Chaque projet présente son titre, sa description, ses technologies et ses résultats ; documenter les enseignements lorsque disponibles.

Style : Inter, thème terminal sombre sobre, accent `#FFB04A`, texte `#F1F1ED`, fond `#101214`. Garder une présentation cohérente sur mobile et ordinateur.

Vérifier les changements avec les contrôles adaptés : `npm run lint`, `npx tsc --noEmit`, `npm run build`. Le build inclut `npm run check:data`. Préserver les données personnelles et les modifications sans rapport. Faire des commits Git locaux réguliers et propres (atomiques par fonctionnalité ou lot logique) une fois les vérifications passées, sans `git push` sauf demande explicite, et jamais directement sur `main`.
