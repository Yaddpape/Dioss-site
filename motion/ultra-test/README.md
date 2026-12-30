# Monsieur DIOSS ULTRA, spot du vrai test

Spot vertical de 29,3 s, 1080 × 1920, 30 i/s, pour TikTok, Reels et statuts WhatsApp. Il est monté sur la vraie vidéo du test : un mur carrelé avec du calcaire, un seau, une éponge et un chiffon. Il se termine par l'offre et le bouton « J'ACHÈTE ».

Le testeur n'apparaît pas, à la demande du client (30 décembre 2026) : on ne voit que ses mains gantées. Chaque plan a été choisi et cadré pour que sa tête et son maillot restent hors champ, en vérifiant image par image.

Le style suit MOTION.md : look C Promo produit (titres, étapes, prix, bandeau, fond rouge ULTRA aux hibiscus) sur des images de terrain (look B). La durée est celle choisie par le client pour les tests vidéo (BENET, 30 à 45 s), et non les 15 à 20 s du look C seul.

| Temps | Ce qu'on voit | Rush |
|---|---|---|
| 0 – 1,2 s | Le calcaire au-dessus du seau, entouré en jaune. « CALCAIRE / INCRUSTÉ ? » | 21,95 s |
| 1,2 – 2,6 s | Le produit (packshot du client, détouré) sur le fond rouge ULTRA, rayons et hibiscus. « TEST EN DIRECT / AVEC ULTRA ! », pastille « VRAI TEST ». | – |
| 2,6 – 4,2 s | Mode d'emploi, étape 1/4 « Versez ULTRA dans un seau ». | 17,4 s |
| 4,2 – 5,4 s | Étape 2/4 « Trempez l'éponge ». | 49,6 s |
| 5,4 – 6,8 s | Étape 3/4 « Frottez les traces ». | 28,0 s |
| 6,8 – 8,0 s | Même étape en accéléré ×2, avec la pastille « ACCÉLÉRÉ ×2 ». | 51,0 – 53,4 s |
| 8,0 – 9,4 s | Étape 4/4 « Essuyez avec un chiffon ». | 77,0 s |
| 9,4 – 14,3 s | Avant/après au même cadrage. Trois cercles se posent sur le calcaire de l'AVANT, puis la raclette dorée passe et révèle l'APRÈS : les cercles restent, et l'intérieur est propre. « ET VOILÀ, / C'EST NET ! » avec des étincelles. Mention « Images réelles du test, au même endroit ». | vers 21–26,5 s et 89–92,5 s |
| 14,3 – 17,5 s | « SÉCURITÉ / D'ABORD ! » Les précautions de l'étiquette : Portez des gants, Ne pas mélanger, Aérez la pièce, Hors de portée des enfants, puis « Corrosif : lisez l'étiquette avant usage. » En fond : l'image réelle de l'après. | 89–92,5 s |
| 17,5 – 26,3 s | L'offre, d'après l'affiche ULTRA : « NETTOIE / EN PROFONDEUR ! », les quatre usages (Tartre incrusté, Calcaire, Traces de savon, Traces de rouille), 1 L à 6 000 F CFA et 5 L à 25 000 F CFA, le bandeau « Commandez dès maintenant ! 77 252 66 52 – Dakar et banlieue », puis le bouton « J'ACHÈTE » sur lequel un doigt appuie. | – |
| 26,3 – 29,3 s | Logo, « LE PATRON / DE LA PROPRETÉ ! ». Les prix, le bandeau et le bouton restent jusqu'à la fin. | – |

Le mode d'emploi ne dit que ce que le test montre : verser, tremper, frotter, essuyer. Il n'invente ni dosage ni temps de pose. Les précautions sont celles de l'étiquette. Les prix et les quatre usages sont ceux de l'affiche (`examples/affiche-ultra-vertical.jpg`), sans promotion ni ancien prix. Si un prix change, mettre à jour `#g1` et `#g2` dans `index.html`.

## Médias (non versionnés)

Le dépôt est public : le rush et tout ce qui en est tiré restent dans `media/`, ignoré par git.

```
cd motion/ultra-test/media
ffmpeg -i rush.mp4 -vf fps=30 -q:v 3 frames/%04d.jpg     # toutes les images (720 × 1280)
ffmpeg -i rush.mp4 -vn -ac 2 -ar 48000 voix.wav           # le son du rush (versement, éponge, frottage, chiffon)
```

- `produit.png` : le packshot du client détouré avec le modèle `isnet-general-use` (ONNX), puis recadré sur le produit.
- `net/avant.jpg` et `net/apres.jpg` (1080 × 1920) :
  - le mur est suivi d'une image à la suivante, à 6 i/s, avec des homographies SIFT, en masquant les gants, le seau et le testeur ;
  - chaque plaque est la médiane de vraies images recalées sur le cadrage de 26,2 s : vers 21–26,5 s pour l'avant, 89–92,5 s pour l'après. La médiane efface la main qui passe ;
  - les plaques sont recadrées sur la fenêtre (240, 80)–(720, 933), ramenées en 1080 × 1920 (Lanczos) et légèrement renforcées.

  Aucune retouche du mur : ce sont les pixels du rush.

## Bande-son

`score.js` écrit en code une musique à 116 BPM, lancée sur l'entrée du produit, et les bruitages :
- whooshs, tic à chaque étape, boum sur le produit et sur l'offre ;
- montée et silence avant la raclette, le passage de la raclette, un scintillement sur « c'est net » ;
- tintement des prix, clics sur « J'ACHÈTE ».

Sous chaque étape, il pose le vrai son du rush au même moment : le versement, l'éponge, le frottage (accéléré ×2 avec l'image) et le chiffon. Il n'y a pas de voix. Le tout est normalisé à −14 LUFS. `motion/render.js` l'appelle tout seul.

## Export

```
node motion/render.js ultra-test motion/out/ultra-test.mp4   # quelques minutes sans carte graphique
```

Aperçu dans un navigateur : servir la racine du thème (`python3 -m http.server`) et ouvrir `/motion/ultra-test/index.html`.
