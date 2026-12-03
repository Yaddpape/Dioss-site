# BENET Dégraissant, film produit 15 s

Film vertical 1080 × 1920, 30 i/s, avec bande-son, pour TikTok et Reels. Construit en Three.js avec post-production (bloom, grain argentique, vignette, aberration chromatique aux impacts), d'après MOTION.md (look D Studio + look C Promo produit, rythme rapide) et les skills `title-sequence-3d`, `motion-effects` et `launch-video` (son obligatoire, objets en profondeur, 3 premières secondes qui arrêtent le pouce).

| Plan | Temps | Ce qu'on voit | Texte |
|---|---|---|---|
| 1 | 0 – 2,4 s | Macro sur un inox couvert de graisse, coulures en relief, caméra qui glisse ; la bouteille tombe dans le cadre à 1,1 s (boum, onde de choc). | GRAISSE / INCRUSTÉE ? |
| 2 | 2,4 – 4 s | Studio : la bouteille monte du sol, reflet au sol, trois rubans de liquide orange s'enroulent, balayage de lumière sur l'étiquette, rayons. | BENET / ACTION CHOC ! |
| 3 | 4 – 5,8 s | Gros plan sur le bec : pression, brume au ralenti puis accélération, la caméra plonge dans la brume (flash blanc). | 1. PULVÉRISE / 2. LAISSE AGIR |
| 4 | 5,8 – 8,2 s | Retour sur l'inox : mousse en relief, la raclette dorée traverse en diagonale, l'inox redevient propre, reflet et étincelles, recul. | 3. ESSUIE. / ÇA DÉCOLLE ! |
| 5 | 8,2 – 12 s | Trois cartes 3D arrivent du fond, une par seconde, à côté de la bouteille qui flotte. | BENET / LE DÉCOLLEUR PRO |
| 6 | 12 – 15 s | Logo, bouteille, trois étiquettes de prix qui basculent en place, macaron « PRIX DÉCOUVERTE », date de l'offre, bandeau de commande. | DÉCOLLE / LA GRAISSE COLLÉE ! |

Les étapes viennent du mode d'emploi de l'étiquette, les bénéfices de l'affiche BENET. Prix : 500 ml 3 000 F (au lieu de 5 000) et 750 ml 5 000 F (au lieu de 7 500), offre valable jusqu'au 31 décembre 2026 ; le 5 L n'est pas en promotion : 24 000 F, affiché sans prix barré (précisé par le client le 3 décembre 2026).

Le flacon 750 ml est construit à partir de la photo du client (`tex/front.png`, `tex/back.png`, `tex/sprayer.json`) : silhouette mesurée sur la vue de face, profondeur sur la vue de côté, pulvérisateur extrudé depuis son contour, photos de face et de dos projetées sur le corps. Pas de chrono : sans vrai temps mesuré, il n'y a aucune durée affichée. L'avant/après est dessiné : « ILLUSTRATION 3D » reste à l'écran pendant les plans 1 à 4.

## Bande-son

`score.js` écrit la musique et les bruitages en code (aucun son téléchargé) : nappe grave, pulsation à 120 BPM, boum à la chute de la bouteille, whooshs aux coupes, « pschitt » au ralenti, crissement de la raclette, scintillement sur l'inox propre, clics des cartes, montée et chute sur l'offre, accord final. `motion/render.js` la mixe automatiquement.

## Export

```
node motion/render.js benet-film motion/out/benet-film.mp4   # environ 10 min sans carte graphique
```

Three.js 0.169 et ses modules de post-production sont dans `vendor/` : rien n'est chargé depuis Internet.
