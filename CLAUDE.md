# Monsieur Dioss — thème WordPress du site monsieurdioss.com

Thème sur mesure (PHP classique, sans constructeur) pour la marque sénégalaise **Monsieur Dioss**,
« le patron de la propreté ». Trois activités : services de nettoyage à Dakar, boutique de produits
d'entretien (WooCommerce) et formation pour devenir fabricant. Plus un blog SEO.

## Déploiement
- Ce dépôt est cloné par Hostinger dans `public_html/wp-content/themes/monsieur-dioss/` (site monsieurdioss.com, compte `u692387964`).
- Un push ne met PAS le site à jour tout seul. Après un push sur `main`, redéploie avec le connecteur Hostinger :
  `hosting_git_deploy-website-repository` (username `u692387964`, domain `monsieurdioss.com`,
  repository_url `https://github.com/Yaddpape/dioss-site.git`, branch `main`, directory `wp-content/themes/monsieur-dioss`).
  Sans connecteur : hPanel → Sites web → monsieurdioss.com → Avancé → Git → Déployer.
- Le thème est **en production** : teste en local avant de pousser, puis vérifie le site en ligne (mobile et ordinateur).
- Aucun secret dans ce dépôt (il est public) : pas de mot de passe, clé API ni jeton.

## Structure
- `functions.php` — supports, scripts, réglages (Personnaliser > Monsieur Dioss), hooks WooCommerce, CTA du blog.
- `inc/parts.php` — blocs réutilisables (grille produits, cartes services, étapes, contacts, en-tête de page).
- `inc/setup.php` — mise en place unique à l'activation (pages, accueil, blog, catégories, brouillons). Versionné par `MD_SETUP_VERSION` : n'incrémente que pour une nouvelle migration, et garde-la idempotente.
- `inc/articles.php` — 8 premiers articles importés en brouillon.
- `inc/catalog.php` — mises à jour ponctuelles du catalogue WooCommerce (une fois, option `md_catalog_done` = `MD_CATALOG_VERSION`, journal dans `md_catalog_log`). Produits trouvés par slug, jamais de doublon ; photos livrées dans `assets/img/produits/`. Pour une nouvelle mise à jour : nouvelle version + nouvelles étapes idempotentes. Le catalogue en ligne se lit sur `/wp-json/wc/store/v1/products`.
- `inc/legal.php` + `page-mentions-legales.php`, `page-conditions-generales-de-vente.php`, `page-politique-de-confidentialite.php` — pages légales (texte dans le thème, création unique `md_legal_done`, branchées sur `woocommerce_terms_page_id` et `wp_page_for_privacy_policy`). Identité via `md_opt()` (`legal_name`, `ninea`, `rccm`, `address`, `publisher`) : une ligne vide n'est jamais affichée. Mettre à jour `MD_LEGAL_UPDATED` à chaque changement de texte, et la liste des outils de mesure si un plugin de suivi est ajouté ou retiré.
- `inc/realisations.php` — types « Vidéos chantiers » (`md_video`) et « Témoignages » (`md_temoignage`), champs, section `md_proof_section()` (accueil et page Nettoyage) et visionneuse vidéo. Section invisible pour les visiteurs tant qu'elle est vide ; un encadré guide l'administrateur. Contenu réel uniquement. Les liens courts TikTok (vm./vt.tiktok.com) sont résolus et mis en cache par `md_tiktok_resolve()`. Import de vidéos par lot : `md_catalog_videos()` dans `inc/catalog.php`, en tâche WP-Cron `md_import_videos` (3 essais, journal `md_videos_log`). L'oEmbed TikTok ne fournit plus de `thumbnail_url` : les couvertures sont récupérées depuis la page TikTok de la vidéo (champ `cover`) et livrées dans `assets/img/videos/tiktok-<id>.jpg`. Profil TikTok : @monsieur.dioss.
- `front-page.php`, `page-nettoyage.php`, `page-formation.php`, `page-a-propos.php`, `page-contact.php` — pages par slug.
- `index.php` (blog et catégories), `single.php` (article), `page.php`, `woocommerce.php`, `404.php`.
- `assets/css/main.css` — styles du site. `assets/css/formation.css` — page Formation, toutes les règles préfixées `.lp`.
- `assets/js/main.js` — menu mobile, apparitions au défilement, compteurs, vidéos, projecteur sur les cartes.
- Signature de l'accueil (fin de `main.css`, « coup de raclette ») : vitre ternie balayée par une raclette dorée à l'ouverture (CSS seul, `@property --wx`), sceau rotatif, bandeau de signatures, reflet des boutons dorés. Tout est coupé avec `prefers-reduced-motion`.
- Prestige v2 (fin de `main.css` et `main.js`) : manifeste qui s'allume mot à mot au défilement (`[data-manif]`), bande gamme plein écran en parallaxe (`[data-parallax]`), ligne d'étapes qui se trace (`[data-draw]`), engagements numérotés, navigation transparente sur l'accueil (`.nav.solid` au défilement), grain argentique, signature géante en pied de page, contacts cliquables.
- Boutique (`woocommerce.php`, `md_shop_hero()` dans `functions.php`, fin de `main.css`) : en-tête de marque avec catégories, cartes Ajouter + WhatsApp, prix « 2 500 FCFA » (`pre_option_woocommerce_currency_pos`), fiche produit et blocs Panier/Commande stylés. L'icône panier de l'en-tête est `.nav-r .cart` : ne jamais styler `.cart` seul (c'est aussi le formulaire d'achat WooCommerce). Même piège : `.feat` (image d'article) et `.lp .offer.feat` (offre Formation).
- Référencement (`functions.php`) : description par défaut de l'accueil via le filtre `aioseo_description` (seulement si vide dans All in One SEO) et fiche `LocalBusiness` en JSON-LD, construites à partir de `md_opt()`.
- `assets/img/` — images (générées sur Higgsfield, sans personnes ; photos produits réelles).
- `brand.md`, `MOTION.md` — identité et règles de mouvement pour les vidéos et animations (skill `brand-intake`) ; les **ASK ME** restent à confirmer par le client. `examples/` — visuels de référence du client (affiches, catalogue, packshots) compressés, et le logo officiel (`logo.png` sans halo, `logo-halo.png`) ; les photos montrant des personnes n'y sont pas versées (dépôt public). `.claude/skills/` — 15 skills motion graphics (`charlie947/motion-graphics-skills`) et `building-saas` (`LeadMagic/gtm-skills`, conseils pour lancer un logiciel SaaS) ; versions dans `skills-lock.json`, mise à jour : `npx skills update -p -y`. Ces fichiers partent aussi sur le serveur au déploiement, sans effet sur le site.

## Identité
- Couleurs : bleu nuit `#0A1428`, noir `#07080B`, or `#D9B25A`, papier `#F5F6F8`, WhatsApp `#1FAF5A`.
- Polices : Archivo (titres, 800–900), Inter (texte).
- Ton : expert, calme, exigeant sur la qualité et la sécurité. Phrases courtes. Français.
- Signatures : « La qualité n'est jamais un hasard. », « Une entreprise solide commence par un bon produit. », « Créez. Fabriquez. Vendez. Développez. »

## Règles
- Contacts et liens Chariow : toujours via `md_opt()` (modifiables dans Personnaliser), jamais en dur.
- Liens WhatsApp : `md_wa( 'message' )`.
- Produits : ne jamais inventer de prix ni de produit ; la boutique lit les vrais produits WooCommerce.
- Pas de faux témoignages, faux avis, faux chiffres ni fausses démonstrations présentées comme réelles.
- Accessibilité : contraste AA, cibles ≥ 44 px, vrais `<a>`/`<button>`, `alt` sur les images utiles.
- Mobile d'abord : vérifier à 390 px, aucun débordement horizontal.
- Sécurité des produits chimiques dans les articles : jamais de mélange Javel + acide, gants, aération.

## Tester en local
WordPress + plugin SQLite (`WordPress/sqlite-database-integration`), lien symbolique du thème dans
`wp-content/themes/`, `php -S`, puis captures à 1366 px et 390 px.
- wordpress.org est bloqué depuis les sessions cloud : WordPress via `git clone https://github.com/WordPress/WordPress`,
  WooCommerce via la release GitHub (`github.com/woocommerce/woocommerce/releases/download/<version>/woocommerce.zip`),
  WP-CLI via sa release GitHub (`--allow-root`). Le plugin SQLite est dans `packages/plugin-sqlite-database-integration`
  du dépôt ; remplacer son lien `wp-includes/database` par une copie de `packages/mysql-on-sqlite/src`.

## Motion graphics
Règle de la skill `brand-intake`, à garder mot pour mot :

Before designing, generating or animating anything, read MOTION.md in full.

Every colour, font, timing and motion value comes from that file.

The file sets the look, not the ambition. When I say go all out, go all out.

If something I ask for is not covered there, ask me rather than choosing for yourself.

When you have finished, check your own frames against MOTION.md, fix what fails, and only then show me.
