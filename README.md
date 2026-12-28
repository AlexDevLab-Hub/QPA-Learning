# QPA Learning

Portail pédagogique consacré aux techniques analytiques du laboratoire. Le module d’adsorption d’azote est disponible ; les autres techniques sont annoncées dans le hub.

## Démarrage local

Prérequis : Node.js 22.18+ (branche 22 LTS) et npm.

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Ouvrir l’URL affichée par Vite. Le développement local utilise la racine `/` par défaut.

## Organisation

- `src/App.jsx` : routage, navigation et retour en haut de page.
- `src/pages/` : parcours adsorption, déterminations et équipements.
- `src/components/` : affichage partagé, drapeaux et navigation des leçons.
- `src/i18n/` : traductions français/anglais et gestion de la langue.
- `src/hub/` : tuiles des techniques, pictogrammes SVG et styles associés.
- `src/App.css`, `src/index.css` : styles du parcours et styles globaux.
- `public/` : icônes de l'application et manifeste web.
- `vite.config.js` : compilation et génération des entrées statiques pour les liens directs.

Les répertoires `node_modules/` et `dist/` sont générés localement et ne doivent pas être versionnés. Le fichier `package-lock.json` fixe les dépendances nécessaires.

## Déploiement

GitHub Actions compile le projet avec `npm ci` et `npm run build`, puis publie `dist/` sur GitHub Pages à partir de `main`.

Le chemin de déploiement est calculé automatiquement à partir du nom du dépôt GitHub. Pour un hébergement différent, définir `QPA_BASE_PATH` (par exemple `/qpa-learning/`) avant `npm run build`. Une modification de l’adresse du site nécessite de mettre à jour les raccourcis installés.

## Maintenance

Tester hors production avant fusion : navigation, langue et sa persistance, affichage des dix tuiles en portrait, animations et simulateurs, retour au hub, accès direct aux trois pages et icônes. Les données pédagogiques, les courbes et les styles doivent être conservés lors d'un refactoring.

