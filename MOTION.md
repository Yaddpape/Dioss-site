# MOTION.md — Monsieur Dioss

À lire en entier avant de concevoir, générer ou animer quoi que ce soit.

Sources : le site tel que codé dans ce thème (`assets/css/main.css`, `assets/js/main.js`, `front-page.php`), les images de `assets/img/` et deux couvertures TikTok réelles (`assets/img/videos/`). Aucun dossier `examples/` : le site lui-même sert de référence. Là où ces sources ne disent rien, c'est écrit **ASK ME** : demander avant de choisir.

## 0. Deux looks : lequel pour quel travail

- **A. Prestige** (le site) : fonds bleu nuit et noir, or, photos de produits en studio, grain argentique, gestes lents et précis.
- **B. Terrain** (TikTok @monsieur.dioss) : vraies vidéos de chantier filmées au téléphone, titres gras vert citron cernés de noir, numéro WhatsApp en rouge, mascotte sur fond vert.

**ASK ME** : quel look est le look maître, ou lequel va avec quel travail (par exemple produits et formation en A, preuves de chantier en B). Tout ce qui suit décrit le look A, sauf mention contraire.

## 1. Couleurs

| Hex | Rôle |
|---|---|
| `#07080B` | Noir. Fond principal. |
| `#0A1428` | Bleu nuit. Fond des grandes scènes (ouverture, sections). |
| `#0F1C38` | Bleu nuit clair. Dégradés et cartes. |
| `#D9B25A` | Or. Le seul accent : mots clés, filets, boutons, contours, sceau. |
| `#F0CD7A` | Or clair. Survol, éclat de la lame. |
| `#FFF3CF` | Pointe de lumière de la lame dorée. |
| `#7A5A12` | Or sombre. Fin des dégradés or, icônes sur fond clair. |
| `#FFFFFF` | Titres sur fond sombre. |
| `#E8ECF3` | Texte courant sur fond sombre. |
| `#C3CBD9` | Chapeaux et textes secondaires. |
| `#9AA6BC` | Mentions discrètes. |
| `#22314F` | Filets et bordures sur fond sombre. |
| `#1E283D` | Mots « éteints » du manifeste avant qu'ils s'allument. |
| `#132449` | Halo bleu en coin des sections sombres. |
| `#F5F6F8` | Papier. Sections claires, boutique. |
| `#0E1526` | Texte sur papier. |
| `#1FAF5A` | WhatsApp. Uniquement pour un appel à écrire sur WhatsApp. |

Look B : vert citron, rouge, et les couleurs de la mascotte (vert, jaune, rouge du drapeau sénégalais). **ASK ME** : leurs hex exacts (une couleur lue sur un JPEG n'est jamais juste).

## 2. Typographie

- **Archivo 900** pour les titres, **800** pour les boutons et les sur-titres, **Inter 400–700** pour le texte.
- Titres : interlettrage −0,022 em, interligne 1,02 à 1,08. Les mots clés passent en or, sans italique.
- Sur-titre : 13 px, 700, capitales, interlettrage 0,18 em, or, précédé d'un filet de 28 px.
- Chiffres et mots en écho : en contour (texte transparent, trait or de 1 à 1,2 px).
- Tailles sur le site : titre d'ouverture 38–70 px, titre de section 30–48 px, manifeste 30–70 px, bande plein écran 34–80 px, chapeau 16–19 px, texte 16 px.
- Tailles en vidéo (1080 × 1920, 1920 × 1080) : **ASK ME**.

## 3. Timing

**Entrées**
- Apparition standard : fondu et montée de 26 px en 0,8 s. Éléments voisins décalés de 0,08 s.
- Ligne qui se trace : de gauche à droite en 1,8 s, puis des points qui éclosent (0,5 s, petit rebond), un toutes les 0,45 s.
- Manifeste : les mots s'allument un par un, de `#1E283D` à blanc (mots clés en or), 0,35 s par mot.
- Compteur : 1,4 s, qui ralentit à la fin. Seulement de vrais chiffres.
- Ouverture signature : environ 2,5 s en tout, détaillée au §7.

**Tenue**
- Une fois entré, un élément reste et vit lentement : l'image zoome de 1,03 à 1,12 en 24 s (aller-retour), le sceau fait un tour en 22 s, le bandeau de signatures défile en 38 s.

**Sorties**
- Sur le site, rien ne repart. Seule la vitre ternie disparaît d'un coup, une fois balayée.
- **ASK ME** : comment un plan quitte l'écran en vidéo.

**Référence de vitesse (interactions)** : réaction en 0,2–0,3 s, soulèvement de 2 à 4 px ; zoom photo à 1,05–1,06 en 1 à 1,1 s.

## 4. Mouvement

- **Courbes.** Pour entrer : départ vif, arrivée douce, `cubic-bezier(.2,.7,.2,1)`. Pour un geste qui traverse l'écran (la raclette) : lent, rapide, posé, `cubic-bezier(.62,0,.28,1)`. Pour tracer une ligne : `cubic-bezier(.6,0,.2,1)`. Le seul rebond de la marque, petit, est celui des points d'étape : `cubic-bezier(.3,1.6,.5,1)`. Mouvement linéaire seulement pour les rotations et les défilements continus.
- **Rythme.** Lent et posé. Le mouvement le plus rapide de la marque est le reflet qui traverse un bouton (0,75 à 1,1 s).
- **Profondeur.** Parallaxe douce : l'image d'une bande plein écran glisse de 16 % de sa hauteur pendant toute la traversée.
- **Geste signature.** Le coup de raclette : une lame dorée inclinée de 16 % traverse l'image de gauche à droite et révèle le propre sous le terne. Des étincelles à quatre branches s'allument après son passage.
- **Lumière.** Un halo or (`rgba(217,178,90,.24)`, rayon 420 px) suit le pointeur sur les cartes.
- **Fait main.** Grain argentique fixe sur toute l'image, brume granuleuse sur la vitre ternie.
- **Images par seconde** : **ASK ME** (le site anime au rythme de l'écran).
- **Mouvement réduit.** Sur le site, toute animation est coupée avec `prefers-reduced-motion`. En vidéo : **ASK ME**.

## 5. Texture et finition

- Grain argentique (bruit fractal) à 4,5 % d'opacité sur toute l'image.
- Voiles sombres sur les photos pour que le blanc reste lisible : noir à 94 % vers 20 % de gauche à droite, ou à 96 % en bas vers 25 % en haut.
- Or métal pour la lame : `#7A5A12` → `#D9B25A` → `#FFF3CF` → `#F0CD7A` → noir.
- Reflet : une bande blanche à 60 %, inclinée à 110°, qui traverse une fois un bouton or.
- Coins arrondis : cartes 18–20 px, boutons 12 px, pastilles entièrement rondes. Filets de 1 px `#22314F`.
- Halo radial bleu `#132449` dans un coin des sections sombres.
- Grand mot-symbole « MONSIEUR DIOSS » en contour (trait `#4A3C18`, 1,4 px) pour signer la fin.
- Images : produits de studio sur fond sombre avec reflets dorés, laboratoire, éclaboussures d'eau bleue. Aucune personne générée.

## 6. Ne jamais

1. Présenter un faux témoignage, un faux avis, un faux chiffre ou une fausse démonstration comme réels.
2. Inventer un produit, un prix ou une offre. Seulement les vrais produits et leurs vraies photos (`assets/img/produits/`).
3. Montrer de la Javel mélangée à un acide, ou un produit manipulé sans gants ni aération.
4. Générer des personnes. Les personnes ne viennent que de vraies vidéos de chantier.
5. Poser un texte illisible : contraste AA au minimum, lisible sur un téléphone de 390 px de large.

**ASK ME** : la chose que votre motion ne doit jamais faire, dans vos mots.

## 7. Exemple réussi : l'ouverture de l'accueil, « le coup de raclette »

1. **0 – 0,5 s.** La photo du salon est couverte d'une vitre ternie : floue, désaturée, assombrie, granuleuse. Le titre blanc (Archivo 900, mot clé en or) est déjà net au premier plan.
2. **0,5 – 2,4 s.** Une lame de raclette dorée, inclinée, traverse l'image de gauche à droite en 1,9 s : lente au départ, rapide au milieu, posée à l'arrivée. Derrière elle, la photo est nette et en couleurs, et un reflet clair suit la lame.
3. **1,7 – 3,35 s.** Trois étincelles à quatre branches s'allument sur la surface propre, l'une après l'autre (à 1,7 s, 2 s et 2,25 s). Chacune grossit, tourne de 45° et s'éteint en 1,1 s.
4. **2,4 – 3,5 s.** Un reflet traverse une fois le bouton or.
5. **Tout du long.** La photo zoome lentement (1,03 → 1,12 en 24 s) et le sceau doré « LE PATRON DE LA PROPRETÉ » tourne d'un tour en 22 s.

Pourquoi ça marche : un seul geste, celui du métier (on nettoie une vitre), une seule couleur d'accent, et le résultat propre reste à l'écran.
