# Monsieur DIOSS recrute : agents de nettoyage (Dakar)

Vidéo verticale de 20 s, 1080 × 1920, 30 i/s, avec bande-son, pour TikTok, Reels et les statuts WhatsApp.
Look C (Promo produit) de MOTION.md, comme l'affiche de recrutement (`examples/affiche-recrutement.jpg`) :
fond bleu roi du catalogue, soleil, rayons derrière la mascotte, étincelles à quatre branches, liserés dorés,
titres blancs et jaune-or en relief, coups de raclette entre les cases, bandeau de fin.

Texte : uniquement celui de l'offre du client (17 décembre 2026). Aucun salaire, aucune date limite, aucun nombre de postes.

| Plan | Temps | À l'écran | Voix off (binta) |
|---|---|---|---|
| 1 | 0 – 1,8 s | Mascotte et logo, MONSIEUR DIOSS / RECRUTE ! | « Monsieur Dioss recrute ! » |
| 2 | 1,8 – 4,8 s | AGENTS DE NETTOYAGE, Dakar, Hommes & Femmes | « Des agents de nettoyage à Dakar, hommes et femmes. » |
| 3 | 4,8 – 8,6 s | VOS MISSIONS : trois cases et deux coups de raclette (maisons et appartements, bureaux et locaux, sols, vitres, sanitaires), consignes de qualité et de sécurité | « Maisons, appartements, bureaux : sols, vitres, sanitaires. » |
| 4 | 8,6 – 12,8 s | PROFIL RECHERCHÉ : cinq lignes cochées, l'expérience comme atout | « Vous êtes sérieux, ponctuel et honnête ? Vous aimez le travail bien fait ? » |
| 5 | 12,8 – 17,3 s | ENVOYEZ VOTRE CANDIDATURE ! WhatsApp 77 252 66 52, objet « Candidature – Agent de nettoyage » | « Envoyez votre candidature par WhatsApp au 77 252 66 52. » |
| 6 | 17,3 – 20 s | LA PROPRETÉ, NOTRE ENGAGEMENT !, logo, bandeau WhatsApp jusqu'à la fin | « La propreté, notre engagement ! » |

Les photos des cases sont celles du site (`assets/img/salon.jpg`, `bureaux.jpg`, `carreaux.jpg`) : des images générées,
sans personnes, qui illustrent les lieux de travail. Elles ne montrent aucun résultat avant/après.

## Voix off

Voix clonée « binta » (ElevenLabs, modèle eleven_v4), texte du tableau ci-dessus.
Le fichier va dans `media/voix.mp3` (ou `media/voix.wav`), hors dépôt. `score.js` la pose à 0,25 s et baisse la musique sous la voix.
Tous les temps des plans sont dans l'objet `T` de `index.html` : on les cale sur la voix (début de chaque phrase),
et la bande-son suit, car `score.js` lit le même objet.

## Bande-son

`score.js` écrit la musique en code (aucun son téléchargé) : groove afro-pop à 120 BPM (marimba, log drum, claps, shaker),
nappe, bruitages calés sur les plans (impact sur « RECRUTE ! », crissement de raclette, tics des coches, montée et accord final).

## Export

```
node motion/render.js recrutement-agents motion/out/recrutement-agents.mp4
```

Environ 2 min 30 sans carte graphique. Sans `media/voix.*`, la vidéo sort avec la musique seule.
