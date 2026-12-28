# QPA Learning

Portail pédagogique consacré aux techniques analytiques du laboratoire. Le module d’adsorption d’azote est disponible ; les autres techniques sont annoncées dans le hub.

## Démarrage local

Prérequis : Node.js 20.19+ (sur la branche 20) ou une version LTS compatible, et npm.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Le chemin de base actuel est `/Surface-sp-cifique-pour-les-d-butants-/`. Ouvrir l’URL affichée par Vite, avec ce chemin.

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

Le site actuellement installé sur les postes utilise ce chemin de base. Ne pas renommer le dépôt ni modifier les paramètres GitHub Pages avant d'avoir organisé la migration des raccourcis.

## Maintenance

Tester hors production avant fusion : navigation, langue et sa persistance, affichage des dix tuiles en portrait, animations et simulateurs, retour au hub, accès direct aux trois pages et icônes. Les données pédagogiques, les courbes et les styles doivent être conservés lors d'un refactoring.

Les droits de réutilisation et les modalités d'hébergement doivent être validés avec l'entreprise avant diffusion hors du périmètre prévu.
