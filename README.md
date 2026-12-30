# Data Apostle : site officiel (Modèle A : BD de nuit)

Site vitrine statique en HTML, CSS et JavaScript, sans outil de compilation. Il est prêt à être déployé sur Cloudflare Pages.

## Contenu du dossier

```
data.apostle/
├── index.html          la page d'accueil (tout le site tient sur une page)
├── 404.html            la page affichée pour une adresse introuvable
├── css/style.css       le style du modèle
├── js/config.js        ← vos liens YouTube, TikTok, Instagram et votre e-mail
├── js/commun.js        liens, année, menu mobile
├── js/main.js          les effets propres au modèle
├── assets/             logo, favicon, personnages, image de partage
├── _headers            en-têtes de sécurité et de cache pour Cloudflare
├── robots.txt
├── sitemap.xml
└── site.webmanifest
```

## Avant de mettre en ligne

1. **Vos liens** : ouvrez `js/config.js` et collez l'adresse complète de chaque profil. Tant qu'un lien est vide, le bouton affiche « lien à venir ».
2. **Votre e-mail** (facultatif) : même fichier. Laissé vide, la ligne de contact disparaît.
3. **Votre domaine** : une fois l'adresse du site connue, remplacez `VOTRE-DOMAINE` dans `sitemap.xml` et retirez le `#` devant la ligne `Sitemap` dans `robots.txt`.
4. **Vos images** (facultatif) : les personnages sont des dessins SVG. Pour mettre vos propres images, déposez-les dans `assets/` et changez le `src` des balises `<img>` dans `index.html`.

## Tester sur votre ordinateur

Ouvrez `index.html` dans un navigateur, ou lancez un petit serveur dans le dossier :

```
npx serve .
```

## Déployer sur Cloudflare Pages

**Sans ligne de commande** : dans le tableau de bord Cloudflare, ouvrez **Workers & Pages**, puis **Create** › **Pages** › **Upload assets**. Donnez un nom au projet et déposez le contenu de ce dossier (le fichier `index.html` doit être à la racine).

**Avec Wrangler** :

```
npx wrangler pages deploy . --project-name=data-apostle
```

**Depuis GitHub** : créez le projet Pages en le reliant au dépôt, avec ces réglages :

- Framework preset : `None`
- Build command : laisser vide
- Build output directory : `/`

Les polices viennent de Google Fonts. Tout le reste est dans le dossier.
