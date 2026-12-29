# QPA Learning

Portail pédagogique consacré aux techniques analytiques du laboratoire. Il présente les principes scientifiques et les équipements au moyen d'illustrations, de graphiques et de simulations interactives.

[Accéder à la plateforme](https://alexdevlab-hub.github.io/QPA-Learning/)

## Fonctionnalités

- Hub des techniques analytiques, avec le parcours d'adsorption d'azote disponible.
- Parcours BET : surface accessible, porosité, dégazage, introduction d'azote, pression relative et séquence d'adsorption.
- Déterminations et équipements : graphiques interactifs et fiches pédagogiques.
- Interface bilingue français/anglais, adaptée aux écrans horizontaux, verticaux et mobiles.
- Installation en tant qu'application web via les navigateurs compatibles.

## Démarrage

Prérequis : Node.js 22.18+ (branche 22 LTS) et npm.

```bash
npm ci
npm run dev
```

Ouvrir l'adresse locale affichée par Vite.

```bash
npm run lint     # Analyse statique du code
npm run build    # Génération du site statique
npm run preview  # Prévisualisation de la compilation
```

## Architecture

```text
src/
├── App.jsx                  # Routage et navigation
├── pages/                   # Composition des parcours pédagogiques
├── features/adsorption/     # Simulateurs et animations du parcours BET
├── components/              # Composants communs
├── hub/                     # Tuiles et pictogrammes des techniques
├── i18n/                    # Traductions et gestion de la langue
├── styles/                  # Styles des modules et navigation
├── App.css                  # Ordre d'import des styles
└── index.css                # Styles généraux
public/                      # Icônes et manifeste web
scripts/                     # Vérifications de navigation et de rendu
```

Les règles CSS sont réparties en fichiers tout en conservant leur ordre de cascade. Les fichiers générés (`dist/`, `node_modules/`) ne sont pas versionnés.

## Déploiement

GitHub Actions compile le projet puis publie `dist/` sur GitHub Pages depuis `main`.

Le chemin public est calculé à partir du nom du dépôt. Pour un autre hébergement, définir `QPA_BASE_PATH` avant la compilation (par exemple `/qpa-learning/`, ou `/` à la racine). Les routes disposent d'entrées HTML statiques pour les accès directs.

## Validation et maintenance

La vérification automatisée couvre la compilation, ESLint, l'audit des dépendances, les routes, les icônes, les traductions, les interactions et les formats d'écran. Elle utilise Chromium par l'intermédiaire de Playwright.

Conserver les contenus scientifiques, les courbes, les animations et la compatibilité des raccourcis lors des modifications. Les évolutions importantes sont validées hors production avant fusion.

## Versionnement

Le projet utilise un versionnement de type majeur.mineur.correctif. Voir [CHANGELOG.md](CHANGELOG.md) pour les évolutions.
