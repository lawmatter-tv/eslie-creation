# Eslie Création — Site vitrine

Site vitrine statique et responsive pour **Eslie Création**, maison de mode &
d'événementiel basée à Abidjan (Côte d'Ivoire) : wedding planning, décoration
événementielle, confection d'accessoires et location de peignoirs mariés.

> « Ici toutes vos idées prennent forme. »
> Votre satisfaction, notre plaisir.

## Lancer le site

Aucune installation nécessaire : ouvrez simplement `index.html` dans un navigateur.

Pour le servir localement (recommandé) :

```bash
python -m http.server 8000
```

Puis ouvrez <http://localhost:8000/eslie-creation/>.

## Fichiers

- `index.html` — structure et contenus
- `styles.css` — thème (ivoire, encre, or), mise en page et responsive
- `script.js` — menu mobile, révélations au défilement, lightbox, occasions → formulaire, formulaire → WhatsApp
- `assets/` — logo, affiches fournies (visuels de la marque), favicon

## Fonctionnalités

- Logo de la marque dans l'en-tête et le pied de page, favicon assorti
- Navigation fixe avec menu plein écran sur mobile
- Mur d'affiches et galerie avec lightbox (clavier : ← → Échap)
- **Occasions cliquables** : un clic fait défiler jusqu'au formulaire et
  présélectionne l'occasion choisie
- Formulaire de devis qui pré-remplit un message WhatsApp
- Liens directs `tel:` et `wa.me`
- Animations discrètes, respect de `prefers-reduced-motion`
- Mise en page responsive (ordinateur, tablette, mobile)

## À personnaliser

- **Logo** (fond transparent) : `assets/logo-eslie-encre.png` pour l'en-tête
  (version encre, adaptée au fond ivoire) et `assets/logo-eslie.png` pour le
  pied de page (version claire, adaptée au fond sombre). Le logo est affiché
  seul, sans cadre. `assets/favicon.png` sert d'icône d'onglet.
- **Numéro WhatsApp / téléphone** : `2250140539398` dans `index.html` et
  `script.js` (constante `WHATSAPP_NUMBER`).
- **Réseaux sociaux** : les liens Instagram, TikTok et Facebook pointent vers une
  recherche au nom de « Eslie Création ». Remplacez-les par les URL des comptes
  officiels.
- **Visuels** : les affiches sont dans `assets/`. Pour ajouter une création,
  dupliquez un bloc `.gallery-item` dans la galerie.
- **Textes** : tout le contenu est en français et centralisé dans `index.html`.

## Notes

- Le formulaire n'enregistre rien : il ouvre WhatsApp avec le message rédigé.
- Les polices viennent de Google Fonts (Cormorant Garamond et Jost), avec des
  polices système en repli hors connexion.
- Les visuels sont ceux fournis par la marque ; le contenu des affiches a servi
  de base à la rédaction du site.
