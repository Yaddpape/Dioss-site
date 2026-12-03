# BENET Dégraissant, montage du vrai test

Vidéo verticale de 44,9 s, 1080 × 1920, 30 i/s, pour TikTok, Reels et statuts WhatsApp. Elle est montée sur la vraie vidéo du test (mur carrelé gras, pulvérisation, pose, essuyage) avec la voix posée dessus.

La voix n'est coupée qu'une fois, dans son silence à 25,58 s. On y insère 4,13 s sans voix pour « le moment où ça devient net ». Rien n'est retiré de la voix. Avant la coupe, chaque image du rush est à sa place, sans accélération. Après l'insert, l'offre est posée sur l'image de l'après.

Le style suit MOTION.md : look C Promo produit (titres, étapes, prix, bandeau) sur des images de terrain (look B).

| Temps | Voix (repères) | Ce qu'on voit |
|---|---|---|
| 0 – 2,5 s | La graisse… | Le mur gras. Titre « GRAISSE / INCRUSTÉE ? ». Le produit apparaît à 0,6 s (carte BENET) avec la pastille « VRAI TEST ». |
| 2,5 – 7,3 s | « tester en direct avec BENET… » | « TEST EN DIRECT / AVEC BENET ! », étape 1 Pulvérise (la pulvérisation filmée). |
| 5,5 – 17,8 s | | Étape 2 Laisse agir, poussée lente sur la graisse. Les trois bénéfices de l'affiche entrent à 8 s, 9,6 s et 11,2 s. |
| 17,8 – 25,6 s | « …sans trucage… » | Étape 3 Essuie, le vrai essuyage. Le tampon « SANS TRUCAGE » tombe à 20,35 s, quand la voix le dit, et part à 22,4 s pour laisser voir le chiffon. |
| 25,6 – 26,9 s | (insert, sans voix) | « REGARDEZ / LA GRAISSE PARTIR ! » Accéléré ×5 de l'essuyage, stabilisé sur la coulure, avec la pastille « ACCÉLÉRÉ ×5 » et un cercle sur la graisse. |
| 26,9 – 29,7 s | (insert, sans voix) | Avant/après au même cadrage (rush à 1,0 s et à 30,5 s). Trois cercles se posent sur les taches de l'AVANT. La raclette dorée passe et révèle l'APRÈS : les cercles restent, et l'intérieur est propre. « ET VOILÀ, / C'EST NET ! » tenu 1,45 s avec étincelles. Mention « Images réelles du test, au même endroit ». |
| 29,7 – 41,5 s | prix, commande, numéro | « DÉCOLLE / LA GRAISSE COLLÉE ! » Le mur propre reste en fond (pastille APRÈS), l'avant en vignette. Prix de l'affiche en cours, bandeau de commande, « Commandez sur WhatsApp ». Le numéro s'allume pendant que la voix le dit. |
| 41,5 – 44,9 s | | Logo, « LE PATRON / DE LA PROPRETÉ ! ». Le prix et le bandeau restent jusqu'à la fin. |

Prix : ceux de l'affiche BENET (500 ml à 3 000 F CFA au lieu de 5 000, offre du 15 octobre au 31 décembre 2026). Le client a confirmé le 3 décembre 2026 que la promo continue : la voix dit « 5 000 francs », le prix habituel, que l'écran affiche barré. Après le 31 décembre 2026, mettre à jour `#g1`, `#mac` et `#valid` dans `index.html` avant de republier.

## Médias (non versionnés)

Le dépôt est public : le rush et tout ce qui en est tiré restent dans `media/`, ignoré par git.

```
cd motion/benet-test/media
ffmpeg -i rush.mp4 -vf fps=30 -q:v 3 frames/%04d.jpg     # toutes les images (le rush est en HEVC, illisible par Chromium)
ffmpeg -i rush.mp4 -vn -ac 2 -ar 48000 voix.wav
cd ..
python outils/suivi.py media/frames media/suivi.npz        # suivi SIFT de chaque image vers le cadrage à 1,0 s
python outils/net.py media/frames media/suivi.npz media/net  # accéléré stabilisé + avant/après au même cadrage
```

Les deux scripts `outils/` demandent `opencv-python-headless` et `numpy`. Le cadrage commun est la fenêtre (60, 160)–(560, 1048) de l'image à 1,0 s, ramenée en 1080 × 1920.

## Bande-son

`score.js` écrit en code une musique à 104 BPM et les bruitages : whooshs, tampon, montée pendant l'accéléré, raclette, scintillement, clics des étiquettes, accord final. Il coupe `media/voix.wav` à 25,58 s (fondus de 15 ms), insère 4,13 s de silence, puis mixe le tout. Pendant l'insert, la musique joue seule. La musique baisse automatiquement quand la voix parle : elle reste environ 10 dB en dessous de la voix. Le tout est normalisé à −14 LUFS. `motion/render.js` l'appelle tout seul.

## Export

```
node motion/render.js benet-test motion/out/benet-test.mp4   # environ 10 min sans carte graphique
```

Aperçu dans un navigateur : servir la racine du thème (`python3 -m http.server`) et ouvrir `/motion/benet-test/index.html`.
