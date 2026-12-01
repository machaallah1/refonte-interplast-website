# Interplast — refonte du site (export HTML/CSS/JS)

Export statique de la maquette réalisée sur le canvas Claude Design. Aucune dépendance : du HTML, une feuille CSS commune et un fichier JavaScript.

## Ouvrir le site
- Double-cliquer sur `index.html`, ou
- lancer un petit serveur depuis ce dossier : `npx serve .` ou `python3 -m http.server 8080`, puis ouvrir http://localhost:8080

Une connexion Internet est nécessaire pour les polices Google (Raleway, Barlow, Roboto).

## Contenu du dossier
```
index.html                 Accueil (carrousel Interplast / Everlast / Ingreen)
company.html               L'entreprise : histoire, politique qualité, certificats, prix
products.html              Catalogue filtrable (12 produits)
product-*.html             10 fiches produits (uPVC, Borehole, HDPE, HDPE Gas, PPR, Cable duct, INCOR, Warning mesh, Barrier fence, Panelast)
news.html / news-article.html
careers.html  faq.html  contact.html
everlast.html  everlast-windows.html  everlast-doors.html
ingreen.html   ingreen-lawn.html      ingreen-agric.html
css/base.css               Styles communs, responsive, accessibilité
js/site.js                 Interactions (vanilla JS)
assets/                    Logos, icônes, photos, rangés par dossier
```

## Interactions (js/site.js)
Chaque interaction s'appuie sur un attribut `data-*` dans le HTML :

| Interaction | Attributs |
|---|---|
| Menu « Our brands » | `data-dd-toggle`, `data-dd-menu` |
| Carrousel de l'accueil : défilement auto toutes les 6,5 s, pause au survol, onglets | `data-carousel`, `data-slide`, `data-tab` |
| Filtres du catalogue | `data-filter`, `data-cats`, `data-count` |
| Accordéon de la FAQ | `data-faq`, `data-faq-a` |
| Choix Ghana / Export sur le formulaire de devis | `data-type`, `data-export`, `data-type-note` |

## Charte graphique
- **Interplast** :
  - bleu #0633BC, marine #0B1A5C ;
  - orange-rouge #FC5024 pour les accents, #D93B12 pour les boutons ;
  - fond #F5F7FB, bordures #E1E6F0, texte #1A202C et #4A5568.
- **Everlast** : bleu #173F7A, rouge #C62828.
- **Ingreen** : vert #00A050, vert foncé #007A3D, fond #0B3D22, bleu #1E40A0.
- **Polices** :
  - Raleway 700/800 pour les titres ;
  - Barlow 600/700 en majuscules pour le menu, les boutons et les sur-titres ;
  - Roboto pour le texte.
- **Motifs** : l'arc rouge du logo (`assets/icons/swoosh.svg`) devant les sur-titres Interplast, et la coche rouge (`assets/icons/everlast-check.svg`) pour Everlast.
- **Grille** : conteneur de 1 240 px max (classe `.w`), marges de 32 px.

Les styles sont surtout écrits en ligne (attribut `style`), tels qu'ils sortent de la maquette. L'intégrateur peut les extraire en classes CSS ou en composants.

## À compléter avant la mise en ligne
- **Textes entre crochets `[ ]`** : specs techniques, email, horaires, offres d'emploi, corps des articles, année de la Presidential Honour.
- **Images** : ce sont des captures des fichiers du site actuel. Il faut prendre les originaux haute définition dans `/wp-content/uploads/` d'interplast.com.
- **Logos** : demander les versions vectorielles (SVG) à Interplast. Ceux du site ne font que 200 × 96 px.
- **Formulaires** : devis, candidature et contact n'envoient rien pour l'instant ; il faut les brancher sur un backend.
- **Menu mobile** : en dessous de 760 px, le menu passe à la ligne. Prévoir un menu « burger ».
- **Version FR** : le sélecteur EN/FR est en place, il reste à traduire les pages.

---

## Prompt à donner à Antigravity

> Voici l'export statique (HTML/CSS/JS) de la refonte du site interplast.com : 24 pages, avec `css/base.css`, `js/site.js` et un dossier `assets/`. Respecte exactement le design (couleurs, typographies Raleway/Barlow/Roboto, espacements, images) et le contenu.
>
> 1. Structure le projet en composants réutilisables : en-tête par marque (Interplast / Everlast / Ingreen), pied de page, carte produit, gabarit de fiche produit, carrousel de l'accueil.
> 2. Extrais les styles en ligne vers des classes CSS (ou Tailwind), avec des variables CSS pour la charte ci-dessus.
> 3. Ajoute un menu mobile (burger) sous 760 px, sans toucher au rendu desktop.
> 4. Garde les interactions de `js/site.js` : menu « Our brands », carrousel auto avec pause au survol, filtres du catalogue, FAQ, formulaire Ghana/Export.
> 5. Prépare le site en anglais et en français (sélecteur EN/FR déjà présent dans l'en-tête).
> 6. Branche les formulaires (devis, candidature) sur un envoi d'email.
> 7. [Choisir] Livre en site statique optimisé / en thème WordPress (avec un type de contenu « Produit » et des champs pour les specs) / en Next.js.
>
> Ne modifie ni les couleurs, ni les textes, ni l'ordre des sections sans me le demander.
