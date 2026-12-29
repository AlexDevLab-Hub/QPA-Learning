<p align="center">
  <img src="public/android-chrome-192x192.png" alt="Logo QPA Learning" width="100">
</p>

<h1 align="center">QPA Learning</h1>

<p align="center">
  Plateforme pédagogique dédiée aux techniques analytiques du laboratoire.
</p>

<p align="center">
  <a href="https://alexdevlab-hub.github.io/QPA-Learning/"><strong>Accéder à la plateforme</strong></a>
  ·
  <a href="https://github.com/AlexDevLab-Hub/QPA-Learning/releases/tag/v1.0.0">Version stable 1.0.0</a>
</p>

<p align="center">
  <a href="https://github.com/AlexDevLab-Hub/QPA-Learning/actions/workflows/validate.yml">
    <img src="https://github.com/AlexDevLab-Hub/QPA-Learning/actions/workflows/validate.yml/badge.svg?branch=main" alt="État des tests automatisés">
  </a>
</p>

## Présentation

QPA Learning permet de découvrir les principes scientifiques et les équipements du laboratoire au moyen d'illustrations, de graphiques et de simulations interactives. Le portail centralise les parcours pédagogiques dans une interface commune conçue pour la consultation sur ordinateur, mobile et écran vertical.

## Fonctionnalités

- Hub des techniques analytiques, avec le parcours d'adsorption d'azote disponible.
- Parcours BET : surface accessible, porosité, dégazage, introduction d'azote, pression relative et séquence d'adsorption.
- Déterminations et équipements : graphiques interactifs et fiches pédagogiques.
- Interface bilingue français/anglais, adaptée aux écrans horizontaux, verticaux et mobiles.
- Installation en tant qu'application web via les navigateurs compatibles.

## Technologies

| Technologie | Rôle |
| --- | --- |
| React 19 et JavaScript | Composants et logique de l'interface |
| Vite 8 | Développement local et compilation |
| React Router 7 | Navigation entre les parcours |
| Framer Motion 12 et CSS | Animations et mise en page |
| Lucide React | Pictogrammes d'interface |
| ESLint et Playwright | Analyse statique et vérifications automatisées |
| GitHub Actions et GitHub Pages | Validation et publication |

## Installation et exécution en local

La consultation de la plateforme en ligne ne nécessite aucune installation. La procédure ci-dessous s'adresse aux personnes souhaitant exécuter le code source localement à des fins de développement, de test ou de maintenance.

Prérequis : Node.js 22.18+ (branche 22 LTS) et npm.

Cloner le dépôt puis ouvrir le dossier du projet :

```bash
git clone https://github.com/AlexDevLab-Hub/QPA-Learning.git
cd QPA-Learning
```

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

Le projet utilise un versionnement de type **majeur.mineur.correctif** : évolution majeure, ajout de fonctionnalités et corrections respectivement.

Consulter l'[historique des versions](CHANGELOG.md) et les [versions publiées](https://github.com/AlexDevLab-Hub/QPA-Learning/releases) pour suivre les évolutions.
