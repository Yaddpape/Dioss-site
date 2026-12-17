# Monsieur DIOSS recrute : agents de nettoyage (Dakar)

Vidéo verticale de 20 s, 1080 × 1920, 30 i/s, avec bande-son, pour TikTok, Reels et les statuts WhatsApp.
Look C (Promo produit) de MOTION.md, comme l'affiche de recrutement (`examples/affiche-recrutement.jpg`) :
fond bleu roi du catalogue, soleil, rayons derrière la mascotte, étincelles à quatre branches, liserés dorés,
titres blancs et jaune-or en relief, coups de raclette entre les cases, bandeau de fin.

Texte : uniquement celui de l'offre du client (17 décembre 2026). Aucun salaire, aucune date limite, aucun nombre de postes.
Public africain (réponse du client le 17 décembre 2026) : tutoiement comme sur l'affiche, agents africains à l'image, numéro en +221 et « Dakar, Sénégal » pour qui regarde hors du Sénégal.

| Plan | Temps | À l'écran | Voix off (binta) |
|---|---|---|---|
| 1 | 0 – 1,8 s | Mascotte et logo, MONSIEUR DIOSS / RECRUTE ! | « Monsieur Dioss recrute ! » |
| 2 | 1,8 – 4,8 s | AGENTS DE NETTOYAGE, Dakar, Sénégal, Hommes & Femmes | « Des agents de nettoyage à Dakar, hommes et femmes. » |
| 3 | 4,8 – 8,6 s | TES MISSIONS : trois cases et deux coups de raclette (maisons et appartements, bureaux et locaux, sols, vitres, sanitaires), consignes de qualité et de sécurité | « Maisons, appartements, bureaux : sols, vitres, sanitaires. » |
| 4 | 8,6 – 12,8 s | PROFIL RECHERCHÉ : cinq lignes cochées, l'expérience comme atout | « Tu es sérieux, ponctuel et honnête ? Tu aimes le travail bien fait ? » |
| 5 | 12,8 – 17,3 s | ENVOIE TA CANDIDATURE ! WhatsApp +221 77 252 66 52, objet « Candidature – Agent de nettoyage » | « Envoie ta candidature par WhatsApp au 77 252 66 52. » |
| 6 | 17,3 – 20 s | LA PROPRETÉ, NOTRE ENGAGEMENT !, logo, macaron « Rejoins l'équipe ! », bandeau WhatsApp (+221, postes à Dakar, Sénégal) jusqu'à la fin | « La propreté, notre engagement ! » |

Les photos des cases (`img/`) sont générées sur Higgsfield (Seedream, 17 décembre 2026) : une agente dans un salon,
un agent dans un hall de bureaux, une agente à la raclette sur une vitre et un agent aux sanitaires, tous en tenue bleu marine
sans logo, avec des gants. Ce ne sont ni de vrais employés ni des témoignages : la case porte « IMAGES D'ILLUSTRATION »
à chaque image (MOTION.md §7, règle 4). Avec de vraies photos de l'équipe, remplacer les fichiers et retirer `#ill`.

## Voix off

Voix clonée « binta » (ElevenLabs, modèle eleven_v4), texte du tableau ci-dessus.
Deux versions demandées : français (texte ci-dessus) et wolof (texte à fournir par le client, jamais écrit à sa place).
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
