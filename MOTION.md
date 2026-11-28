# MOTION.md — Monsieur Dioss

À lire en entier avant de concevoir, générer ou animer quoi que ce soit.

Sources :
- vos visuels de marque, reçus le 28 novembre 2026 et rangés dans `examples/` : affiches promo, catalogue, packshots ;
- votre logo officiel en PNG transparent : `examples/logo.png` (sans halo, cartouche rempli) et `examples/logo-halo.png` (tel que fourni) ;
- vos réponses du 28 novembre 2026 (cible, rythme, personnes).
- le site tel que codé dans ce thème (`assets/css/main.css`, `assets/js/main.js`, `front-page.php`) ;
- les couvertures TikTok réelles (`assets/img/videos/`).

Cinq photos reçues montrent des personnes : elles ne sont pas dans le dépôt, qui est public, et sont décrites au §8. Une couleur marquée « éch. » a été échantillonnée sur une image : à remplacer par votre code exact dès que vous l'avez. Là où les sources ne disent rien, c'est écrit **ASK ME** : demander avant de choisir.

## 0. Les looks : lequel pour quel travail

**Validés** (28 novembre 2026) :

| Look | D'où il vient | Pour quoi |
|---|---|---|
| **C. Promo produit** | vos affiches, votre catalogue, vos packshots | vidéos produits, promos, recrutement |
| **A. Prestige** | le site | site, formation, image de marque |
| **B. Terrain** | TikTok @monsieur.dioss | preuves de chantier, en vraies vidéos |

**Proposés**, plus professionnels, construits avec les mêmes couleurs et la même mascotte :

| Look | L'idée | Pour quoi | Skill |
|---|---|---|---|
| **D. Studio** | Le produit seul sur fond sombre, éclairé comme une pub de grande marque. Rotation lente, éclaboussure dans la couleur du produit, balayage de lumière sur l'étiquette, coupes nettes au rythme. | lancement d'un produit, publicité premium | `launch-video`, `title-sequence-3d` |
| **E. Chrono** | Le défi « en temps record » : écran partagé, un vrai chronomètre, la vraie surface avant, le produit, la vraie surface après. Le temps affiché est le temps réel. | preuve d'efficacité, cible pressée | `motion-effects` |
| **F. Labo** | Fond blanc, inox et verre, gros plans macro sur le liquide, légendes fines comme une fiche technique. Seulement des informations de l'étiquette. | crédibilité, formation, revendeurs | `animated-chart`, `motion-effects` |
| **G. Documentaire** | Papier, trame et titres condensés, pour raconter : fabriqué au Sénégal, de l'atelier au chantier, devenir fabricant. | formation, histoire de la marque | `vox-explainer` |

Le look C est le look maître des vidéos produits : il est décrit en premier dans chaque section.

## 1. Couleurs

**Marque : logo et affiches (éch.)**

| Hex | Rôle |
|---|---|
| `#003058` | Bleu marine du texte « Monsieur DIOSS » (lu sur votre logo PNG). |
| `#C42E14` | Rouge du cadre du logo (logo PNG). |
| `#FCEFD9` | Crème du cartouche du logo (logo PNG). |
| `#019CC3` | Bleu du pulvérisateur et des étincelles de la mascotte (logo PNG). |
| `#021652` / `#F50715` / `#0498FB` | Les mêmes, tels qu'imprimés sur les affiches : bleu, rouge, étoile bleue. Le logo PNG fait foi. |
| `#00163F` | Bandeau « Commandez dès maintenant ! », pastille AVANT. |
| `#FEDF10` | Étiquettes de prix, rond du téléphone, mot en valeur (« maintenant »). |
| `#FEEA13` → `#F6B712` | Dégradé jaune-or de la 2e ligne des grands titres, reflet `#FDF35F`. |
| `#6E0201` | Prix sur étiquette jaune. |
| `#046003` | Pastille APRÈS. |
| `#FFFFFF` | 1re ligne des grands titres, cartouche du logo, légendes des cases. |

**Un univers par produit**

| Produit | Couleur (éch.) | Univers sur vos visuels |
|---|---|---|
| BENET Dégraissant | `#F66003` orange | étiquette noire, étincelles dorées sur fond brun-noir, cuisine inox |
| Nettoyant Carreaux & WC | `#ADEB3F` vert citron | salle de bain blanche et bleu clair, citron vert |
| Nettoyant Carreaux & WC ULTRA | `#EA0A18` rouge | fond rouge, hibiscus |
| BENET Spray désinfectant | `#0285F2` bleu | bleu et blanc, reflets, « 70 % d'alcool » |
| NDOMBO+ Déboucheur Express | rouge et noir | éclairs, feu |
| NDOMBO Déboucheur et anti-odeur | brun et blanc | poudre en pot |
| BENET Carbon Remover | noir | fond noir |
| Décapant Choc HCl | violet | pictogramme danger, « Utiliser avec précaution » |

NDOMBO+, NDOMBO, Carbon Remover et Décapant : codes exacts **ASK ME**.

**Site, look A (codes saisis dans `main.css`)**

| Hex | Rôle |
|---|---|
| `#07080B` | Noir, fond principal. |
| `#0A1428` | Bleu nuit, grandes scènes. |
| `#0F1C38` | Bleu nuit clair, dégradés et cartes. |
| `#D9B25A` | Or, le seul accent : mots clés, filets, boutons, contours. |
| `#F0CD7A` / `#FFF3CF` / `#7A5A12` | Or clair, pointe de lumière, or sombre. |
| `#FFFFFF` / `#E8ECF3` / `#C3CBD9` / `#9AA6BC` | Titres, texte, chapeaux, mentions. |
| `#22314F` | Filets sur fond sombre. |
| `#1E283D` | Mots éteints du manifeste. |
| `#132449` | Halo bleu en coin de section. |
| `#F5F6F8` / `#0E1526` | Papier et texte sur papier. |
| `#1FAF5A` | WhatsApp, uniquement pour un appel à écrire sur WhatsApp. |

**Look B** : vert citron et rouge des textes TikTok, codes exacts **ASK ME**.

## 2. Typographie

**Look C**
- Logo : « Monsieur » au-dessus de « DIOSS », plus grand, en linéale très grasse légèrement inclinée, bleu marine dans un cartouche blanc aux coins arrondis cerclé de rouge. Étoile bleue en haut à droite. Slogan « Le patron de la propreté » en italique bleu marine, souligné d'un trait rouge à main levée. Fichiers : `examples/logo.png` (sur n'importe quel fond) et `examples/logo-halo.png` (halo lumineux, pour fond sombre).
- Grands titres : capitales très grasses et géométriques, en relief (biseau, ombre portée). Ligne 1 blanche, ligne 2 jaune-or dégradé, point d'exclamation. Exemples : « DÉCOLLE / LA GRAISSE COLLÉE ! », « LE BOUCHON / N'A AUCUNE CHANCE ! ».
- Noms de produits et étiquettes : capitales grasses condensées (« BENET », « AVANT », « HOTTES ASPIRANTES »).
- Phrases manuscrites : « Le patron de la propreté ! », « La propreté à portée de main ! » en écriture script, soulignées en jaune.
- Noms exacts des polices : **ASK ME**. Sans réponse, prendre celles du site.

**Look A**
- Archivo 900 pour les titres, 800 pour les boutons et sur-titres, Inter 400–700 pour le texte.
- Titres : interlettrage −0,022 em, interligne 1,02 à 1,08, mots clés en or sans italique.
- Sur-titre : 13 px, 700, capitales, interlettrage 0,18 em, or, précédé d'un filet de 28 px.
- Chiffres et mots en écho : en contour (texte transparent, trait or de 1 à 1,2 px).
- Tailles sur le site : ouverture 38–70 px, section 30–48 px, manifeste 30–70 px, bande plein écran 34–80 px, chapeau 16–19 px, texte 16 px.

Tailles en vidéo : **ASK ME**.

## 3. Composition (look C, d'après vos affiches)

- **Formats** : 4:5 (1122 × 1402, 1792 × 2240) pour le fil ; 9:16 (768 × 1376, 1008 × 1792) pour TikTok et les stories ; 1:1 pour la mascotte.
- **Haut** : la promesse en deux lignes, puis « Monsieur DIOSS <PRODUIT> – <bénéfice> ».
- **Centre** : le produit en héros, de face, dans un halo et des rayons de lumière. Autour, quatre cases AVANT/APRÈS : découpe en diagonale, pastille AVANT bleu marine à gauche, APRÈS verte à droite, légende en capitales dans un cartouche blanc, cadre doré arrondi.
- **Bénéfices** : trois, chacun avec une icône ronde, séparés par des filets.
- **Prix** : étiquettes jaunes, ancien prix barré de rouge, nouveau prix en bordeaux. Macaron rouge en étoile, incliné (« PRIX DÉCOUVERTE », « PROMO −40 % »). Date de validité dessous.
- **Bas** : bandeau bleu marine « Commandez dès maintenant ! | 77 252 66 52 – Dakar et banlieue », rond jaune avec le téléphone, « maintenant » en jaune.

## 4. Timing

**Look C : rapide et énergique.** Le but est de donner envie et de faire décider vite.
- **0 – 3 s, l'accroche.** Elle doit arrêter le pouce. Le problème en gros plan (graisse collée, WC entartré, évier bouché) ou la promesse choc en deux lignes (« DÉCOLLE / LA GRAISSE COLLÉE ! »). Le produit est visible avant 1,5 s. Pas de logo seul, pas d'intro lente.
- **3 – 8 s, la preuve.** Pulvérisation, puis passage de raclette en diagonale de l'AVANT à l'APRÈS, avec de vraies images.
- **8 – 12 s, les bénéfices.** Trois, en rafale, une icône et quatre mots au plus chacun.
- **12 – 15 s, l'offre.** Prix en vigueur (étiquette jaune, ancien prix barré), puis bandeau « Commandez dès maintenant ! » avec le numéro, qui reste à l'écran jusqu'à la fin.
- Durée : 15 s par défaut, 20 s au plus. Un plan dure 0,5 à 1,5 s. Entrées en 0,15 à 0,3 s avec un léger dépassement, sorties par coupe franche ou glissé rapide. Six mots au plus par carton.
- 30 images par seconde.

**Look A**
- Apparition standard : fondu et montée de 26 px en 0,8 s, éléments voisins décalés de 0,08 s.
- Ligne qui se trace : de gauche à droite en 1,8 s, puis des points qui éclosent (0,5 s, petit rebond), un toutes les 0,45 s.
- Manifeste : les mots s'allument un par un, de `#1E283D` à blanc (mots clés en or), 0,35 s par mot.
- Compteur : 1,4 s, ralenti à la fin. Seulement de vrais chiffres.
- Tenue : un élément entré reste et vit lentement. L'image zoome de 1,03 à 1,12 en 24 s (aller-retour), le sceau fait un tour en 22 s, le bandeau de signatures défile en 38 s.
- Sorties : sur le site, rien ne repart. Seule la vitre ternie disparaît d'un coup une fois balayée. En vidéo : **ASK ME**.
- Référence de vitesse (interactions) : réaction en 0,2–0,3 s, soulèvement de 2 à 4 px, zoom photo à 1,05–1,06 en 1 à 1,1 s.

Images par seconde : 30 en look C ; pour les autres looks, **ASK ME**.

## 5. Mouvement

**Look C : ce que vos images appellent**
- Étoiles à quatre branches qui scintillent sur les surfaces propres : la même forme que les étincelles du site.
- Découpe diagonale AVANT → APRÈS : le même geste que le coup de raclette du site. Seulement avec de vraies images (§7, règle 4).
- Brume du pulvérisateur, mousse dans la bouteille, éclaboussures d'eau.
- Halo et rayons derrière le produit. Particules dorées (BENET Dégraissant), éclairs (NDOMBO+), hibiscus (ULTRA), citron vert (Carreaux & WC).
- Macarons promo qui se posent comme un tampon, trait rouge qui barre l'ancien prix.
- Mascotte : pointe le spectateur du doigt, lève le pouce, serre le poing.

**Look A**
- Courbes : pour entrer, départ vif et arrivée douce, `cubic-bezier(.2,.7,.2,1)`. Pour un geste qui traverse l'écran (la raclette) : lent, rapide, posé, `cubic-bezier(.62,0,.28,1)`. Pour tracer une ligne : `cubic-bezier(.6,0,.2,1)`. Un seul rebond, petit, pour les points d'étape : `cubic-bezier(.3,1.6,.5,1)`. Linéaire seulement pour les rotations et les défilements continus.
- Rythme lent et posé. Le mouvement le plus rapide est le reflet qui traverse un bouton (0,75 à 1,1 s).
- Parallaxe douce : l'image d'une bande plein écran glisse de 16 % de sa hauteur pendant toute la traversée.
- Geste signature, le coup de raclette : une lame dorée inclinée de 16 % traverse l'image de gauche à droite et révèle le propre sous le terne.
- Lumière : un halo or (`rgba(217,178,90,.24)`, rayon 420 px) suit le pointeur sur les cartes.
- Fait main : grain argentique fixe sur toute l'image, brume granuleuse sur la vitre ternie.
- Mouvement réduit : sur le site, tout est coupé avec `prefers-reduced-motion`. En vidéo : **ASK ME**.

## 6. Texture et finition

**Look C**
- Couleurs saturées et lumineuses, titres en relief avec ombre portée, halos derrière les produits, reflets et mousse sur les liquides.
- Fonds : brun-noir à étincelles dorées (BENET Dégraissant), rouge à éclairs (NDOMBO+), rouge dégradé (ULTRA), bleu roi à liserés dorés (catalogue), marché de Dakar au soleil (recrutement).
- Packshots : fond blanc de studio, cuisine claire floutée, ou marbre noir veiné d'or avec distributeur doré.

**Look A**
- Grain argentique à 4,5 % d'opacité sur toute l'image.
- Voiles sombres sur les photos : noir à 94 % vers 20 % de gauche à droite, ou à 96 % en bas vers 25 % en haut.
- Or métal de la lame : `#7A5A12` → `#D9B25A` → `#FFF3CF` → `#F0CD7A` → noir.
- Reflet : une bande blanche à 60 %, inclinée à 110°, qui traverse une fois un bouton or.
- Coins arrondis : cartes 18–20 px, boutons 12 px, pastilles entièrement rondes. Filets de 1 px `#22314F`.
- Grand mot-symbole « MONSIEUR DIOSS » en contour (trait `#4A3C18`, 1,4 px) pour signer la fin.

## 7. Ne jamais

1. Présenter un faux témoignage, un faux avis, un faux chiffre ou une fausse démonstration comme réels.
2. Inventer un produit, un prix ou une offre, ou afficher une promo hors de sa période de validité.
3. Montrer de la Javel avec un acide (comme le Décapant Choc HCl), ou un produit manipulé sans gants ni aération.
4. Présenter une image générée comme réelle : un avant/après présenté comme un résultat vient de vraies images (chantiers, essais). Un avant/après dessiné est permis s'il porte la mention « ILLUSTRATION » sur chaque image où il apparaît (validé le 28 novembre 2026). Les personnes peuvent être réelles ou générées, mais une personne générée ne donne jamais un faux témoignage et n'est jamais présentée comme une vraie cliente.
5. Inventer l'urgence : pas de faux compte à rebours, pas de « dernières pièces » ni de date limite qui n'existent pas. L'urgence vient d'une vraie offre et de sa vraie date de fin.
6. Poser un texte illisible : contraste AA au minimum, lisible sur un téléphone de 390 px de large.

**ASK ME** : la chose que votre motion ne doit jamais faire, dans vos mots.

## 8. Mascotte et personnes

- **La mascotte** : homme souriant, barbe, lunettes de protection, casquette blanche « M.DIOSS », t-shirt aux couleurs du Sénégal (vert, jaune, rouge, étoile verte), tablier blanc « M.DIOSS » souligné de rouge, gants bleus, pulvérisateur à la main. Elle existe en dessin (étiquettes, affiches, `assets/img/logo-mascotte.jpg`) et en photo réaliste (reçue, hors dépôt).
- **Photos avec des personnes, reçues mais hors dépôt** : trois selfies au miroir dans la même salle de bain (deux personnes, dont l'une en polo vert citron Monsieur DIOSS), qui tiennent BENET Dégraissant et Nettoyant Carreaux ; un homme en salopette bleue et tablier Monsieur DIOSS ; un homme penché sur le bidon BENET de 5 L. Réponse du 28 novembre 2026 : photos réelles ou générées, les deux sont permises (équipe, ambassadrices), avec la règle 4 du §7. Les photos avec des personnes restent hors du dépôt public : les demander pour chaque projet.

## 9. Exemple réussi : l'ouverture du site, « le coup de raclette » (look A)

1. **0 – 0,5 s.** La photo du salon est couverte d'une vitre ternie : floue, désaturée, assombrie, granuleuse. Le titre blanc (Archivo 900, mot clé en or) est déjà net au premier plan.
2. **0,5 – 2,4 s.** Une lame de raclette dorée, inclinée, traverse l'image de gauche à droite en 1,9 s : lente au départ, rapide au milieu, posée à l'arrivée. Derrière elle, la photo est nette et en couleurs, et un reflet clair suit la lame.
3. **1,7 – 3,35 s.** Trois étincelles à quatre branches s'allument sur la surface propre, l'une après l'autre (à 1,7 s, 2 s et 2,25 s). Chacune grossit, tourne de 45° et s'éteint en 1,1 s.
4. **2,4 – 3,5 s.** Un reflet traverse une fois le bouton or.
5. **Tout du long.** La photo zoome lentement (1,03 → 1,12 en 24 s) et le sceau doré « LE PATRON DE LA PROPRETÉ » tourne d'un tour en 22 s.

Pourquoi ça marche : un seul geste, celui du métier (on nettoie une vitre), une seule couleur d'accent, et le résultat propre reste à l'écran. En look C, le même geste sert l'avant/après : la raclette passe et l'APRÈS apparaît, à partir de vraies images.
