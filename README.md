# Sirène de l'Atlas — Restaurant Spécialité Poisson & Fruits de Mer

Site web officiel multilingue (Français, العربية RTL, English) pour **Sirène de l'Atlas**, restaurant de poissons frais et fruits de mer situé au **47 Avenue Atlas, Agdal, Rabat, Maroc**.

## Fonctionnalités
- **Design éditorial audacieux** : typographie Oswald / DM Sans / Cairo (RTL), palette `oklch` haute précision (rouge signature, jaune doré, charbon et bordeaux).
- **Multilingue FR / AR (RTL) / ENG** : bascule instantanée de la langue avec adaptation automatique de la direction (`ltr` / `rtl`).
- **Accueil complet** : ticker animé, diaporama interactif à 3 piliers, grille d'exploration des catégories, carrousel numéroté sombre (`01`–`04`), formulaire de demande pour groupes, galerie verticale défilante et accordéon FAQ.
- **Carte complète** : filtrage dynamique par catégorie, prix en `DH` et photographies réelles du restaurant.
- **Notre Histoire & Nous Trouver** : pages dédiées avec histoire éditoriale, adresse vérifiée, horaires (`12:00 – 00:00`), téléphone (`05377-78384`) et lien direct Google Maps.

## Installation locale

```bash
npm install
npm run dev
```

## Build de production & déploiement Vercel

```bash
npm run build
```

Le fichier `vercel.json` est déjà configuré pour un déploiement immédiat sur Vercel (`vite` + réécriture SPA vers `/index.html`).
