# BENET Dégraissant, montage du vrai test

Vidéo verticale de 40,8 s, 1080 × 1920, 30 i/s, pour TikTok, Reels et statuts WhatsApp. Elle est montée sur la vraie vidéo du test (mur carrelé gras, pulvérisation, pose, essuyage) avec la voix posée dessus. La voix n'est ni coupée ni déplacée : la vidéo a la durée du rush et chaque image du test reste à sa place, sans accélération.

Le style suit MOTION.md : look C Promo produit (titres, étapes, prix, bandeau) sur des images de terrain (look B).

| Temps | Voix (repères) | Ce qu'on voit |
|---|---|---|
| 0 – 2,5 s | La graisse… | Le mur gras. Titre « GRAISSE / INCRUSTÉE ? ». Le produit apparaît à 0,6 s (carte BENET) avec la pastille « VRAI TEST ». |
| 2,5 – 7,3 s | « tester en direct avec BENET… » | « TEST EN DIRECT / AVEC BENET ! », étape 1 Pulvérise (la pulvérisation filmée). |
| 5,5 – 17,8 s | | Étape 2 Laisse agir, poussée lente sur la graisse. Les trois bénéfices de l'affiche entrent à 8 s, 9,6 s et 11,2 s. |
| 17,8 – 24,8 s | « …sans trucage… » | Étape 3 Essuie. Le tampon « SANS TRUCAGE » tombe à 20,35 s, quand la voix le dit. |
| 24,8 – 37,4 s | prix, commande, numéro | Univers BENET (brun-noir, rayons, étincelles). Avant/après tiré du rush (0,5 s et 26,4 s), révélé par le coup de raclette doré, avec la mention « Images réelles de ce test ». Prix de l'affiche en cours, bandeau de commande, « Commandez sur WhatsApp ». Le numéro s'allume pendant que la voix le dit. |
| 37,4 – 40,8 s | | Logo, « LE PATRON / DE LA PROPRETÉ ! ». Le prix et le bandeau restent jusqu'à la fin. |

Prix : ceux de l'affiche BENET (500 ml à 3 000 F CFA au lieu de 5 000, offre du 15 octobre au 31 décembre 2026). Après le 31 décembre 2026, mettre à jour `#g1`, `#mac` et `#valid` dans `index.html` avant de republier.

## Médias (non versionnés)

Le dépôt est public : le rush et tout ce qui en est tiré restent dans `media/`, ignoré par git.

```
cd motion/benet-test/media
ffmpeg -i rush.mp4 -vf fps=30 -q:v 3 frames/%04d.jpg     # toutes les images (le rush est en HEVC, illisible par Chromium)
ffmpeg -ss 0.5  -i rush.mp4 -frames:v 1 -q:v 2 avant.jpg
ffmpeg -ss 26.4 -i rush.mp4 -frames:v 1 -q:v 2 apres.jpg
ffmpeg -i rush.mp4 -vn -ac 2 -ar 48000 voix.wav
```

## Bande-son

`score.js` écrit en code une musique à 104 BPM et les bruitages : whooshs, tampon, raclette, scintillement, clics des étiquettes, accord final. Il les mixe avec `media/voix.wav`. La musique baisse automatiquement quand la voix parle : elle reste environ 10 dB en dessous de la voix. Le tout est normalisé à −14 LUFS. `motion/render.js` l'appelle tout seul.

## Export

```
node motion/render.js benet-test motion/out/benet-test.mp4   # environ 10 min sans carte graphique
```

Aperçu dans un navigateur : servir la racine du thème (`python3 -m http.server`) et ouvrir `/motion/benet-test/index.html`.
