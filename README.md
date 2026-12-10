# Portfolio de Farba Niang (BTS SIO SLAM)

Site statique (HTML, CSS, JavaScript sans bibliothèque), sans build. Le JavaScript suit une architecture **MVC** (modules ES).

> Les modules JavaScript ne marchent pas en ouvrant `index.html` par double-clic (`file://`). Pour tester sur ton ordinateur, lance un petit serveur dans le dossier : `python -m http.server 8000`, puis ouvre http://localhost:8000. En ligne (GitHub Pages), tout marche directement.

- `index.html` : accueil, puis une page par onglet : `projets.html`, `competences.html`, `synthese.html`, `parcours.html`, `stages.html`, `veille.html`, `contact.html`. Chaque page indique son nom dans `<body data-page="...">` et charge `js/app.js`.
- `js/app.js` : point d'entrée. Lance le contrôleur commun, puis celui de la page.
- `js/models/` (**Modèle**) : les données, **le contenu à modifier** : `projets.js`, `competences.js`, `skills.js` (niveaux), `synthese.js` (tableau E5), `site.js` (menu, liens, intro), `icons.js`, `veille.js` (chargement et filtres des articles).
- `js/views/` (**Vue**) : fonctions qui transforment les données en HTML (cartes projet, fiche projet, tableau, onglets de compétences, articles…). Pas de logique.
- `js/controllers/` (**Contrôleur**) : un contrôleur par page (`AccueilController`, `ProjetsController`…) plus `LayoutController` (menu, pied de page, transitions, intro). Ils lisent les modèles, appellent les vues et gèrent clics et défilement.
- `js/core/` : petits outils partagés (`dom.js`, `effects.js` pour les animations au défilement).
- `assets/style.css` : le design (orange `--orange` pour le basket, bleu ciel `--sky` pour l'informatique). `assets/img/` : images.
- `docs/` : documents PDF (rapport de stage, annexe pédagogique, attestation masquée)
- `scripts/veille.py` + `.github/workflows/veille.yml` : veille automatique quotidienne, qui écrit `veille/veille.json` et `veille/feed.xml`

## Mettre en ligne sur GitHub Pages (5 minutes, sans ligne de commande)

1. Sur github.com, connecté avec le compte **27rb** : bouton **New repository**.
2. Nom du dépôt : **27rb.github.io** (exactement), visibilité **Public**, puis **Create repository**.
3. Sur la page du dépôt vide : lien **uploading an existing file**.
4. Dézippe `portfolio-final.zip` sur ton ordinateur, ouvre le dossier `portfolio` et glisse **tout son contenu** (index.html, assets, docs, .nojekyll…) dans la page. Puis **Commit changes**.
5. Onglet **Settings > Pages** : Source = *Deploy from a branch*, branche **main**, dossier **/ (root)**, **Save**.
6. Après 1 à 2 minutes, le site est en ligne sur **https://27rb.github.io/**.
7. Pour la veille : onglet **Actions**, active les workflows si GitHub le demande, puis **Veille automatique > Run workflow** pour le premier passage. Ensuite, il tourne seul chaque matin.
   (Le dossier `.github` est caché sur Mac/Windows : vérifie qu'il est bien envoyé, sinon crée le fichier `.github/workflows/veille.yml` à la main dans GitHub avec le contenu fourni.)
