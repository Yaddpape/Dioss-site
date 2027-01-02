# BENET Dégraissant, version dessin animé

« Monsieur Dioss contre le Monstre de graisse » : 15 s, 1080 × 1920, 30 i/s, avec bande-son, pour TikTok et Reels.

| Temps | Scène |
|---|---|
| 0 – 3 s | Le Monstre de graisse se réveille sur la hotte et ricane : « Personne ne me décolle ! » |
| 3 – 6 s | Monsieur Dioss arrive en dérapage, le vrai flacon BENET à la main : « Ah bon ? », puis « BENET, action choc ! » |
| 6 – 9 s | PSCHITT : le monstre mousse, transpire, crie « Nooon ! ». SHLAK : la raclette dorée le balaie, SPLOTCH dans l'évier. |
| 9 – 12 s | La hotte brille, la mascotte saute de joie, trois bénéfices claquent. |
| 12 – 15 s | Transition en étoile vers le réel : logo, vrai flacon, prix, « Commandez dès maintenant ! ». |

- Style plat des étiquettes : contours noirs épais, couleurs du Sénégal. Décor, monstre, bulles et onomatopées sont dessinés en code.
- La mascotte est celle du logo officiel (`tex/mascotte.png`, découpée dans `examples/logo.png`), animée comme une marionnette (glissé, rebond, écrasement). Le flacon est la vraie photo du client (`tex/flacon.png`, détourée).
- Le monstre est clairement un personnage de dessin animé : rien n'est présenté comme une vraie démonstration, d'où l'absence de mention « illustration ».
- Prix : par défaut les prix habituels (500 ml 5 000 F, 750 ml 7 500 F, 5 L 24 000 F), l'offre annoncée jusqu'au 31 décembre 2026 étant passée. `?promo=1` réaffiche la promotion (3 000 F et 5 000 F) avec une date de fin à confirmer avant publication.
- Bande-son `score.js`, écrite en code : mélodie pincée, rire du méchant, dérapage, boing, pschitt, bulles, sifflet de chute, splotch, scintillements, accord final.

```
node motion/render.js benet-cartoon motion/out/benet-cartoon.mp4              # environ 30 s
node motion/render.js benet-cartoon motion/out/benet-cartoon-promo.mp4 "promo=1"
```
