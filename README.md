# Asma Mostare · Portfolio 🦝

Portfolio en français, anglais et arabe (de droite à gauche), mode clair / nuit, et Pixel le raton laveur.
React 19 + TypeScript + Vite. Aucun serveur : le formulaire passe par Google Apps Script.

## Lancer en local

```bash
npm install
npm run dev
```

## Modifier le contenu

- Textes (FR / EN / AR), expériences, projets, services : `src/content.ts`
- Email, WhatsApp, LinkedIn, CV, adresse du formulaire : `src/config.ts`
- Images : `public/spotter.jpg`, `public/azul.jpg` · CV : `public/CV-Asma-Mostare.pdf`
- Pixel : `src/Raccoon.tsx` (ses couleurs sont les variables `--rc-*` dans `src/index.css`)

## Formulaire de contact (Google Apps Script)

Chaque message arrive par email sur ma.asmamostare@gmail.com et s'ajoute à la Google Sheet « Portfolio · Demandes ».

- Le code du script est dans `apps-script/Code.gs`.
- L'adresse du script déployé (finit par `/exec`) va dans `src/config.ts` → `quoteEndpoint`.
- Après une modification du script : **Deploy > Manage deployments > crayon > Version : New version > Deploy**. L'adresse ne change pas.
- Tant que `quoteEndpoint` est vide, le formulaire ouvre l'application email du visiteur.

## Mettre en ligne sur GitHub Pages (gratuit)

1. Crée un repo **public** sur GitHub (par ex. `portfolio`) et pousse ce dossier sur la branche `main`.
2. Dans le repo : **Settings > Pages > Build and deployment > Source : GitHub Actions**.
3. Chaque push sur `main` publie le site automatiquement (workflow `.github/workflows/deploy.yml`).
4. Le site sera sur `https://<ton-pseudo>.github.io/portfolio/`.
5. Les aperçus de lien (WhatsApp, LinkedIn) utilisent automatiquement cette adresse : le workflow la calcule à partir du nom du repo.
   Si tu utilises un nom de domaine à toi, mets-le dans `.env.production` → `VITE_SITE_URL`.
6. Envoie un vrai message de test depuis le formulaire du site en ligne et vérifie l'email et la Google Sheet.
   Si tu nommes le repo `<ton-pseudo>.github.io`, il sera directement sur `https://<ton-pseudo>.github.io/`.
