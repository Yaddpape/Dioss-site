# BENET Dégraissant, style Chrono, maquette 3D

Même déroulé que `motion/benet-chrono` (15 s, 1080 × 1920, 30 i/s), mais la séquence 0–8 s est une cuisine en 3D (Three.js) : hotte inox avec reflets, crédence, plaque de cuisson, bouteille BENET 750 ml en 3D avec sa vraie étiquette (`tex/label.jpg`, tirée du packshot) qui quitte le plan de travail, pulvérise trois fois vers la hotte et revient, brume en particules, raclette dorée en 3D, lumière qui glisse sur l'inox propre. À partir de 8 s, la bouteille tourne en studio derrière les bénéfices puis l'offre.

L'avant/après est une illustration : « ILLUSTRATION 3D » reste à l'écran pendant toute la séquence. Le chrono porte « EXEMPLE » tant que le vrai temps n'est pas donné.

```
node motion/render.js benet-chrono-3d motion/out/benet-chrono-3d.mp4            # environ 5 min
node motion/render.js benet-chrono-3d motion/out/benet-chrono-3d.mp4 "chrono=95" # avec le vrai temps
```

Three.js 0.169 est copié dans `vendor/` : rien n'est chargé depuis Internet. Le rendu sans carte graphique passe par SwiftShader (options dans `motion/render.js`).
