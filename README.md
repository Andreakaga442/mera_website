# Laboratoire d'Innovation MERA — Site institutionnel

Site statique (HTML5, CSS3, JavaScript natif) de présentation du Laboratoire d'Innovation MERA.

## Lancer le site localement

Depuis ce dossier :

```
python -m http.server 8000
```

Puis ouvrez : http://localhost:8000/

## Déployer en ligne

### Option 1 : GitHub Pages (recommandé, gratuit)

```
gh auth login                          # authentifiez-vous sur GitHub (token ou via navigateur)
gh repo create Mera_Website --public --source=.
git push origin main:gh-pages           # GitHub Pages sert le dépôt
```

Lien : https://<votre-login>/Mera_Website.github.io

### Option 2 : Netlify (gratuit)

```
npm install -g netlify-cli
netlify login                           # ou GH_TOKEN? non — Netlify : netlify login (navigateur)
netlify deploy --dir=. --prod           # publie la production
```

### Option 3 : Vercel

```
npm install -g vercel
vercel login                            # authentification
vercel --prod
```

### Option 4 : accessible sans credentials
Le serveur local (http://localhost:8089/) reste disponible — pour le réactiver, de retour sur le dossier :

```
python -m http.server 8089
```

Si vous me dites quelle plateforme et si vous fournissez les identifiants (gh token, Netlify token, etc.), je déploie immédiatement.

## Architecture

```
Mera_website/
├── index.html                  — Page d'accueil : Hero, À propos, Notre laboratoire, Mission/Vision/Approche,
│                                 Nos domaines d'intervention, Projet à l'honore (MERA), Réalisations (Gold Award),
│                                 Équipe, Contact, Footer
├── projects.html               — Fiche projet MERA — Medical Evaluation and Robotic Assistance (détail)
├── README.md                   — Ce fichier
├── gen_webp.py                 — Génère les variantes WebP dans assets/images/ (voir « — Photos — »)
├── css/
│   ├── style.css               — Styles principaux (mobile first, charter 2)
│   ├── animations.css          — Animations sobres (révélation au scroll, compteurs, hover)
│   └── responsive.css          — Adaptation mobile / tablette / desktop (360–1440 px)
├── js/
│   ├── config.js               — Toutes les données modifiables (charte, projets, équipe, contacts)
│   ├── main.js                 — Renderers et logique de la page d'accueil
│   ├── interactions.js         — Menu hamburger mobile/tablette, smooth scroll
│   └── carousel.js             — Galeries photographiques (flèches, points, touch)
├── assets/
│   ├── fonts/                  — Josefin_Sans.woff2 + Inter.woff2 (polices de la charter)
│   ├── icons/                  — sprite.svg (icônes inline), favicon.svg
│   └── images/                 — Variantes WebP générées depuis images/
└── images/                     — Photos originales — sources de vérité (22 photos utilisées)
```

## Photos : sources de vérité vs variantes optimisées

Les photos réelles utilisées sont dans `images/` (aucune modification, pas de photo générique).
Le site affiche les versions optimisées WebP de `assets/images/` (plus légères).

Pour ajouter une photo :

1. Copiez-la dans `images/` (déjà au format JPEG optimisé — vous pouvez utiliser des WebP d'origine).
2. Référencez-la dans `js/config.js` via `P()` — exemple : `hero: { teamPhoto: P("NomDeMaPhoto.webp") }` (extension déduite automatiquement).
3. Exécutez `python gen_webp.py` pour générer la variante WebP dans `assets/images/`.

Sans régénération, le site utilise automatiquement les WebP existants (`img()` dans `main.js`).

## Consulter/modifier les données — `js/config.js`

Toutes les informations modifiables sont centralisées dans `js/config.js` :

- **hero** : eyebrow, headline, accentWord, subheadline, boutons, photo de l'équipe (`teamPhoto`), ligne `domainsRow` (4 icônes prédilection : Santé / Climat / IA / Numérique).
- **about** : texte de présentation + figures clés (1 Gold Award, 3 membres, 4 domaines, finale mondiale 2026) — nombres vérifiés.
- **labour** : texte + galerie photographique (carrousel) — photos réelles.
- **missionVisionApproche** : les 3 cartes (icônes SVGs incluses).
- **domaines** : les 7 domaines d'intervention (icônes SVGs).
- **featured** (MERA) : description, photos, cartes 01/02/03, `specs` (fonctionnement et technologies).
- **realisations** : GCD4F 2026 — Gold Award, Team 72, photos cérémonie — structure extensible.
- **team** : 3 membres — nom, function (masqué si vide), links (LinkedIn/e-mail/WhatsApp — masqués si vides), photo (avatar généré si vide).
- **contact** : CTA « Nous écrire » (mailto configuré) + rangée d'icônes sociales — icônes vides masquées, vraies URLs obligatoires si vous voulez les afficher.
- **footer** : copyright + « Fait avec ♥ par l'équipe MERA ».
- **seo** : titres/meta par page.

### Configurer le contact

- **Bouton « Nous écrire »** : renseignez `js/config.js` → `contact.links.email` — format attendu : `laboratoire@domaine.fr` (devient `mailto:laboratoire@domaine.fr`).
- **Rangée d'icônes sociales** : renseignez les URLs dans `contact.links` — Valeurs attendues :
  - `instagram`, `linkedin`, `facebook`, `youtube`, `tiktok` : URL du profil (`https://…`).
  - `x` (Twitter) : URL du profil.
  - `github` : URL du dépôt/profil.
  - `email` : adresse e-mail (`mailto:` appliqué).
  - `whatsapp` : URL wa.me (`https://wa.me/237XXXXXXXXX`).
  - `phone` : numéro (`tel:+237XXXXXXXXX`).
  - Les icônes vides sont automatiquement masquées — pas de placeholder visible.

## Qualité visuelle et performance

- Palette : charter 2 (cyan `#0CFFFF`, magenta `#DC00D3`, bleu nuit `#100425`, blanc, gris). Cartes en blanc, texte nuit — contraste AA.
- Typographie : Josefin Sans (display) + Inter (texte) — polices locales, pas de CDN.
- Contraintes : mobile first (base = mobile, breakpoints ≥ 640 / ≥ 1024 px), pas de débordement horizontal, pas de texte dépassement sur les appareils à 360 px, `object-fit: cover` partout, images avec `alt` et `loading="lazy"`.
- Animations sobres : révélation au scroll (IntersectionObserver), compteurs animés (chiffres vérifiés), hover subtils, prefers-reduced-motion respecté.

## Responsive — vérifié à : 360 px (base), 768 px, 1024 px, 1440 px

##auto check — check-list (vérification manuelle)

- [ ] Navbar : logo MERA (gauche), 7 liens au centre, bouton « Découvrir MERA » (droite), hamburger sur mobile/tablette avec panneau plein écran.
- [ ] Hero : badge « Laboratoire d'Innovation », H1 « What robots can do. » avec un mot cyan (« robots »), sous-titre, boutons « Découvrir nos projets » (plein) + « Explorer notre laboratoire » (contour), ligne « Nos domaines » avec les 4 icônes (Santé / Climat / IA / Numérique).
- [ ] Hero droite : photo de l'équipe (cadre circulaire + halo dégradé cyan→magenta→nuit) + carte flottante « Gold Award · GCD4F 2026 ». Sur mobile : texte d'abord, photo dessous.
- [ ] À propos : 2 colonnes — gauche titre + paragraphe + bouton « Découvrir MERA » ; droite grille 2×2 — 1 Gold Award / 3 membres / 4 domaines / finale 2026.
- [ ] Notre laboratoire : texte + carrousel photographique avec flèches + points (bien cadré, pas de texte sur les visages).
- [ ] Mission / Vision / Approche : 3 cartes (icônes lightbulb / eye / scale).
- [ ] Nos domaines d'intervention : grille —desktop 4 / tablette 2×2 / mobile 1 colonne — avec icônes SVGs.
- [ ] Projet à l'honore : carte MERA en grand + cartes numérotées 01 Le robot médical / 02 L'application compagnon (médecin et parent/tuteur) / 03 L'IA de prédiction et d'aide à la décision.
- [ ] Réalisations : carte Gold Award — dégradé de marque, médaille au-dessus du titre (titre entièrement visible), texte, 2 photos, mention « Team 72 », compteur animé (1).
- [ ] Équipe : 3 cartes (nom, avatars/icônes LinkedIn/e-mail si configurés, vides masqués).
- [ ] Contact : titre « Un projet, un partenariat, une collaboration ? » + bouton « Nous écrire » + rangée d'icônes sociales (vides masquées, aria-labels présents, target=_blank).
- [ ] Footer : copyright à gauche + « Fait avec ♥ par l'équipe MERA » à droite + rangée d'icônes compacte.
- [ ] Contraste AA — texte cyan clair sur blanc uniquement pour grands titres/accents.
- [ ] prefers-reduced-motion respecté (CSS + transitions désactivées).
- [ ] Liens fonctionnels — navigation clavier, focus visible.
- [ ] Responsive : aucun débordement horizontal à 360 px, cartes adaptatives, aucune image déformée.
