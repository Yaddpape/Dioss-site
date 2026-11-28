# BENET Dégraissant, style Chrono

Vidéo de 15 s, 1080 × 1920, 30 i/s, pour TikTok et Reels (MOTION.md, look « Chrono » sur la base du look Promo produit).

| Temps | Plan |
|---|---|
| 0 – 3 s | Accroche « HOTTE GRASSE ? / CHRONO LANCÉ ! », vidéo AVANT, produit à 1 s, chrono à 1 s. |
| 3 – 8 s | Mode d'emploi de l'étiquette (1 Pulvérise, 2 Laisse agir, 3 Essuie), brume du spray, coup de raclette AVANT → APRÈS à 5 s, chrono arrêté à 7 s sur le temps réel. |
| 8 – 12 s | « BENET / ACTION CHOC ! », trois bénéfices de l'affiche en rafale. |
| 12 – 15 s | Logo, prix de l'affiche en cours (valable jusqu'au 31 décembre 2026), « Commandez dès maintenant ! ». |

## Version illustrée (par défaut)

Sans vidéos, l'avant/après est une hotte inox dessinée : graisse et coulures, brume du spray, mousse pendant « laisse agir », coup de raclette, inox qui brille. La carte porte « ILLUSTRATION » à chaque image, et le chrono « EXEMPLE » tant qu'aucun vrai temps n'est donné (`chrono=`). Effets : secousses aux impacts, coups de zoom aux changements de séquence, flash après la raclette, ondes de choc, gerbe d'étincelles à l'arrêt du chrono, rayons derrière le produit.

```
node motion/render.js benet-chrono motion/out/benet-chrono-illustration.mp4
```

## Avec vos photos ou vidéos

`avant` et `apres` acceptent une vidéo (`.mp4`) ou une photo (`.jpg`, `.png`, avec un zoom lent). Les médias vont dans `media/`, qui n'est pas versionné : le dépôt est public et ces images peuvent montrer des personnes.

```
node motion/render.js benet-chrono motion/out/benet-chrono-photos.mp4 "avant=media/avant.jpg&apres=media/apres.jpg&titre=Crédence grasse ?"
```

La mention « ILLUSTRATION » ne disparaît qu'avec `reel=1`, à mettre seulement si les images sont de vraies prises avec BENET sur la même surface. Le chrono garde « EXEMPLE » tant que `chrono=` (le vrai temps, en secondes) n'est pas donné.

## Pour la version avec vraies vidéos

Il faut trois vraies choses, filmées le même jour sur la même surface :
1. `avant.mp4` : la hotte grasse, environ 6 s, téléphone à la verticale.
2. `apres.mp4` : la même hotte, même cadrage, juste après, environ 7 s.
3. Le temps réel mesuré entre le premier coup de spray et la surface propre, en secondes.

Déposer les deux vidéos dans ce dossier, puis :

```
node motion/render.js benet-chrono motion/out/benet-chrono.mp4 "avant=avant.mp4&apres=apres.mp4&chrono=95"
```

Les mentions « MAQUETTE » et « EXEMPLE » disparaissent seulement quand les deux vidéos et le temps sont fournis. Le chrono affiche le vrai temps (en accéléré à l'écran, il s'arrête sur la vraie valeur).

Aperçu dans un navigateur : servir la racine du thème (`python3 -m http.server`) et ouvrir `/motion/benet-chrono/index.html`.
Les MP4 ne sont pas versionnés (`motion/out/`).
