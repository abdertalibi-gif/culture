<!-- PAGE_BREAK -->

# PARTIE IV — ÉTUDE COMPARATIVE WORDPRESS / PRESTASHOP

L'étude successive de **WordPress** (TP5) et de **PrestaShop** (TP6) révèle qu'au-delà d'une infrastructure commune — Apache HTTP Server, PHP et MariaDB/MySQL orchestrés en local par XAMPP — ces deux plateformes incarnent deux architectures logicielles profondément divergentes, façonnées par leurs objectifs métier respectifs. La présente partie établit une comparaison systématique, objective et nuancée, structurée selon dix dimensions analytiques et synthétisée dans un tableau multicritère approfondi.

## 4.1 Comparaison architecturale et modèle de données

La divergence fondamentale entre les deux systèmes réside dans leur **philosophie architecturale** et leur **modélisation relationnelle**.

WordPress adopte historiquement une architecture **procédurale et événementielle**, héritée de ses origines de moteur de blog en 2003, progressivement enrichie d'une interface React (Gutenberg) et d'une API REST. Sa base de données est volontairement minimaliste : douze tables suffisent à une installation standard (préfixées `tp5wp_` dans le TP5), la table centrale `posts` regroupant indistinctement articles, pages, pièces jointes, révisions et objets de navigation `wp_navigation`, complétée par le couple clé/valeur EAV (`postmeta`). Cette généricité favorise la rapidité de développement et la polyvalence éditoriale, mais impose des jointures SQL coûteuses dès que des attributs fortement typés (prix, devises, déclinaisons, taxes, mouvements de stock) doivent être filtrés ou agrégés à grande échelle.

PrestaShop 8 adopte au contraire une architecture **hybride MVC / Symfony** orientée métier transactionnel. Son cœur repose de plus en plus sur des pratiques d'ingénierie logicielle d'entreprise : injection de dépendances, routage déclaratif, **ORM Doctrine**, patron **CQRS** (*Command Query Responsibility Segregation*) et moteur de gabarits **Twig** pour le Back Office migré (Smarty demeurant en Front Office). Son schéma relationnel normalisé comprend plus de deux cents tables préfixées `ps_`, distinguant explicitement les produits, leurs traductions (`_lang`), leurs boutiques (`_shop`), leurs déclinaisons, leurs prix spécifiques, leurs mouvements de stock, leurs paniers, leurs commandes figées, leurs factures et leurs règles fiscales.

| Dimension technique | WordPress 7.2 (TP5) | PrestaShop 8.x (TP6) |
|---|---|---|
| Paradigme dominant | Procédural / événementiel (*hooks*) + blocs Gutenberg (React) | Hybride Legacy MVC + **Symfony** (DI, CQRS, Twig) |
| Accès aux données | Objet natif `$wpdb` (requêtes SQL préparées) | `ObjectModel` Legacy + **Doctrine ORM / DBAL** |
| Nombre de tables (base vierge) | **~12 tables** (préfixe `tp5wp_` dans TP5) | **> 200 tables** (préfixe `ps_` par défaut) |
| Modèle de stockage | Polymorphe + EAV (`posts` / `postmeta`) | Fortement normalisé par entité métier |
| Moteurs de gabarits | PHP classique ou HTML blocs FSE (`theme.json`) | **Smarty** (Front Office) + **Twig** (Back Office) |
| API native | API REST JSON (`/wp-json/wp/v2/`) native complète | Webservice REST XML/JSON (clé API requise) |
| Gestion du cache | Aucun cache de page natif (repose sur extensions) | Cache Symfony intégré (`var/cache/`) + Smarty |
| Licence logicielle | GPLv2+ | OSL 3.0 (noyau) / AFL 3.0 (modules) |

**Tableau 4.1** — *Comparaison architecturale approfondie entre WordPress 7.2 et PrestaShop 8.x.*

## 4.2 Comparaison fonctionnelle : contenus et catalogues produits

En matière de **gestion des contenus éditoriaux**, WordPress surpasse nettement PrestaShop. L'éditeur de blocs Gutenberg offre une composition visuelle fluide (paragraphes, titres hiérarchisés, colonnes, galeries d'images, citations, tableaux, ancres HTML, médias intégrés), un historique natif de révisions, une gestion native des commentaires modérés, une planification de publication et des taxonomies souples (catégories hiérarchiques et étiquettes). PrestaShop intègre certes des « pages CMS » basiques (mentions légales, conditions générales de vente, page *À propos*), mais celles-ci demeurent conçues comme des compléments juridiques ou informatifs à la boutique, sans véritable moteur de blog natif.

À l'inverse, sur la **gestion des produits et des catalogues**, PrestaShop offre nativement des capacités hors de portée de WordPress nu (qui nécessite l'ajout d'une extension lourde comme WooCommerce) : fiches produits enrichies de références SKU/EAN-13, attributs et déclinaisons croisées (taille × couleur) dotées chacune de leur propre stock et impact tarifaire, caractéristiques techniques comparables, gestion multi-marques et multi-fournisseurs, prix spécifiques temporaires ou par groupe de clients, et règles de panier complexes.

## 4.3 Gestion des utilisateurs, des rôles et des groupes

Les deux plateformes adoptent le principe du contrôle d'accès basé sur les rôles (RBAC), mais le déploient selon des logiques distinctes :

- **WordPress** unifie l'ensemble des comptes dans une table unique `users`, distinguant six rôles orientés **chaîne éditoriale** (*Super Admin, Administrateur, Éditeur, Auteur, Contributeur, Abonné*). Ce modèle est parfaitement adapté à un portail universitaire où un étudiant auteur rédige ses articles sans accéder aux réglages de sécurité ou d'apparence.
- **PrestaShop** sépare strictement deux populations disjointes : d'une part les **employés du Back Office** (`ps_employee`), rattachés à des profils granulaires (*SuperAdmin, Logisticien, Commercial, Traducteur*) dotés de permissions CRUD onglet par onglet ; d'autre part les **clients de la boutique** (`ps_customer`), segmentés en groupes commerciaux (*Visiteur, Invité, Client, Étudiants -10 %*) conditionnant les tarifs, les taxes affichées et les moyens de paiement accessibles.

Cette séparation structurelle dans PrestaShop réduit considérablement les risques de confusion entre droits d'administration et comptes grand public.

## 4.4 Gestion des commandes, des paiements et de la fiscalité

La **chaîne transactionnelle** constitue la ligne de démarcation la plus nette entre les deux outils. WordPress ne possède aucune notion native de panier, de commande, de facture, de bon de livraison, de stock décrémenté, de TVA ni de transporteur. Ajouter un tel socle au moyen de WooCommerce revient à greffer un véritable moteur e-commerce au-dessus d'un schéma EAV non conçu à l'origine pour l'intégrité comptable (bien que WooCommerce introduise progressivement des tables dédiées *HPOS — High-Performance Order Storage* pour corriger cette limite historique).

PrestaShop gère nativement et de manière intégrée l'ensemble du cycle commercial : panier persistant, figement des prix historiques à la validation, numérotation séquentielle des factures PDF, édition des bons de livraison, historique horodaté des états de commande, calculs HT/TTC selon des règles de TVA géographiques, multi-devises (`MAD`, `EUR`, `USD`) et intégration standardisée de passerelles hors ligne (`ps_cashondelivery`, `ps_wirepayment`) ou en ligne certifiées PCI-DSS.

## 4.5 Sécurité applicative et surface d'attaque

Parce qu'il représente une part massive des sites mondiaux, WordPress constitue la cible la plus fréquemment scannée par les bots automatisés. Les vulnérabilités y proviennent rarement du noyau officiel — activement audité et mis à jour automatiquement — mais majoritairement d'**extensions tierces abandonnées**, de thèmes piratés (*nulled*), de comptes administrateur faibles sans authentification multifacteur (MFA) ou d'absence de sauvegardes testées. La maîtrise de la surface d'attaque repose donc sur la discipline opérationnelle (supprimer les extensions inactives comme *Hello Dolly*, appliquer le moindre privilège, activer un pare-feu WAF et HTTPS en production).

PrestaShop présente un profil de risque encore plus critique en raison de la **sensibilité financière et personnelle des données** qu'il traite (adresses postales, historiques d'achats, factures). Les mesures natives y sont plus strictes dès l'installation (suppression obligatoire du dossier `install/`, renommage recommandé du dossier `admin/`, jetons CSRF systématiques dans le Back Office Symfony, séparation employés/clients). Toutefois, ses modules tiers payants ou gratuits demeurent également un vecteur documenté de failles critiques (injections SQL, exécution de code à distance), rendant indispensable une veille de sécurité active et le maintien strict de la compatibilité PHP.

## 4.6 Performances, ressources et évolutivité

Sur un serveur modeste (XAMPP local ou hébergement mutualisé d'entrée de gamme), **WordPress** se montre généralement plus léger à l'exécution initiale : moins de fichiers à charger en mémoire PHP, schéma SQL compact et démarrage quasi instantané. Pour un site vitrine à fort trafic de lecture, la mise en cache statique HTML ou via CDN suffit à absorber des milliers de requêtes simultanées à coût minimal.

**PrestaShop**, en raison de l'amorçage Symfony, de la compilation des gabarits Smarty/Twig et des requêtes multi-tables de prix/taxes/stocks sur un panier dynamique (non cachable intégralement côté serveur), exige davantage de **mémoire vive PHP** (`memory_limit` ≥ 256 Mo recommandé) et d'optimisations côté SGBDR (indexation InnoDB, *OPcache*, Redis/Memcached pour les sessions et le cache d'objets). En revanche, à mesure que le catalogue franchit le seuil de plusieurs milliers de références assorties de déclinaisons, son schéma normalisé résiste mieux à la montée en charge transactionnelle qu'un modèle EAV WordPress générique.

## 4.7 Extensibilité, coût total de possession et cas d'utilisation

Le **coût total de possession** (*Total Cost of Ownership*, TCO) des deux solutions suit une logique économique asymétrique :

- **WordPress** affiche un coût d'entrée extrêmement faible pour un site vitrine, un blog universitaire ou un portail éditorial (le répertoire officiel propose des dizaines de milliers d'extensions et thèmes gratuits). En revanche, transformer WordPress en plateforme e-commerce avancée exige souvent l'empilement de multiples extensions payantes (abonnements annuels pour réservations, B2B, facturation avancée, connecteurs transporteurs), ce qui alourdit progressivement la maintenance et les risques de conflits.
- **PrestaShop** présente un coût d'intégration initial plus élevé (configuration fiscale, logistique, design Smarty, hébergement dimensionné) et un écosystème de modules officiels (*PrestaShop Addons*) majoritairement payants. En contrepartie, ses fonctions marchandes natives réduisent la dépendance aux plugins dès que le cœur d'activité est le commerce en ligne.

## 4.8 Tableau comparatif multicritère synthétique

Le tableau 4.2 consolide l'ensemble de l'évaluation sur vingt-deux critères opérationnels, techniques, sécuritaires et stratégiques.

| # | Critère d'évaluation | WordPress 7.2 | PrestaShop 8.x |
|---:|---|---|---|
| 1 | Vocation première | Publication éditoriale et vitrine | Commerce électronique transactionnel |
| 2 | Complexité d'installation locale | Faible (très rapide) | Modérée à élevée (extensions PHP strictes) |
| 3 | Compatibilité PHP 8.3 (contexte TP) | Vérifiée sur WordPress 7.2 | **Incompatible avec PS 8.0–8.2** (max PHP 8.1) ; requiert **PrestaShop 9.0** ou PHP 8.1 |
| 4 | Architecture logicielle | Procédurale / Hooks / Blocs React | Hybride Legacy MVC + Symfony / CQRS |
| 5 | Structure de base de données | ~12 tables (générique + EAV) | > 200 tables (normalisée métier) |
| 6 | Richesse éditoriale native | **Excellente** (Gutenberg / FSE) | Limitée (pages CMS simples) |
| 7 | Gestion native des produits & SKU | Absente (nécessite WooCommerce) | **Native et complète** |
| 8 | Déclinaisons et attributs | Absents nativement | **Natifs** (stocks par variante) |
| 9 | Arborescence de catégories | Hiérarchique simple | Hiérarchique *Nested Sets* performante |
| 10 | Marques et fournisseurs | Absents nativement | **Natifs** et distincts |
| 11 | Groupes clients et remises globales | Absents nativement | **Natifs** (ex. *Étudiants -10 %*) |
| 12 | Panier, commandes et états | Absents nativement | **Natifs** avec machine à états complète |
| 13 | Factures et bons de livraison PDF | Absents nativement | **Natifs** (numérotation légale) |
| 14 | Gestion des stocks et ruptures | Absente nativement | **Native** et journalisée |
| 15 | Transporteurs et zones | Absents nativement | **Natifs** (tranches poids/prix) |
| 16 | Taxes, TVA et multi-devises | Absents nativement | **Natifs** (HT/TTC, règles par pays) |
| 17 | Modèle RBAC Back Office | 6 rôles éditoriaux simples | Profils employés granulaires (CRUD par onglet) |
| 18 | Sécurité par défaut | Bonne sur le cœur ; risques via plugins | Stricte (`install/` bloquant, `admin/` renommable) |
| 19 | Empreinte mémoire / CPU initiale | **Légère** | Plus exigeante (Symfony + Smarty) |
| 20 | SEO natif et permaliens | Très bon (REST, URLs propres) | Bon (URLs amicales, `gsitemap`) |
| 21 | Coût des extensions courantes | Beaucoup de solutions gratuites | Écosystème Addons souvent payant |
| 22 | Courbe d'apprentissage | **Rapide** | Plus progressive (vocabulaire métier e-commerce) |

**Tableau 4.2** — *Tableau comparatif multicritère approfondi : WordPress 7.2 face à PrestaShop 8.x.*

## 4.9 Grille d'aide à la décision et interprétation critique

L'interprétation des résultats de cette comparaison réfute toute vision manichéenne cherchant à désigner un « meilleur CMS absolu ». Le choix architectural pertinent dépend étroitement de la nature du projet, du volume transactionnel visé, des compétences de l'équipe et de la trajectoire d'évolution prévue (tableau 4.3).

| Profil de projet | Solution recommandée | Justification principale |
|---|---|---|
| Site vitrine universitaire, laboratoire, portail pédagogique (*Culture Digitale SDIA*) | **WordPress** | Éditeur Gutenberg riche, déploiement rapide, gestion éditoriale intuitive, coûts réduits |
| Magazine en ligne, blog scientifique, base de connaissances | **WordPress** | Taxonomies souples, SEO éditorial, API REST exploitable en *headless* |
| Site éditorial vendant occasionnellement 5 à 30 produits simples | **WordPress + WooCommerce** | Maintien d'un outil unique si l'éditorial domine très largement le commerce |
| Boutique e-commerce dédiée (100 à 10 000+ SKU, déclinaisons, B2C/B2B, *SDIA Tech Store* en production) | **PrestaShop** | Schéma normalisé, taxes/devises/transport/stocks natifs, facturation rigoureuse |
| Architecture omnicanale sur mesure ou IA avancée | **Headless / API** (WordPress REST, PrestaShop Webservice ou Node.js/Symfony dédié) | Découplage complet du Front Office, performances, intégration native de pipelines Data/IA |

**Tableau 4.3** — *Matrice d'aide à la décision technologique entre WordPress, WordPress + WooCommerce, PrestaShop et architectures découplées.*

En définitive, WordPress excelle dans la **gestion de la connaissance et de l'attention éditoriale**, tandis que PrestaShop excelle dans la **rigueur de la transaction et de la logistique marchande**. Confier un catalogue complexe multidevises à un CMS éditorial dépourvu de normalisation crée une dette technique rapide ; inversement, déployer une plateforme e-commerce de deux cents tables pour publier six pages universitaires constitue une sur-ingénierie inutile et coûteuse en maintenance.

## 4.10 Comparaison tripartite (WordPress / WooCommerce HPOS / PrestaShop), TCO sur 3 ans et montée en charge

Pour éclairer une décision industrielle réaliste, il convient d'inclure la voie intermédiaire **WordPress + WooCommerce** (en particulier depuis l'introduction du stockage haute performance des commandes **HPOS** — tables dédiées `wc_orders`, `wc_order_addresses` et `wc_orders_meta` — conçu pour dépasser la limite historique `wp_posts`/`wp_postmeta`). Le tableau 4.4 compare ces trois options sur un horizon de **trois ans** (ordres de grandeur qualitatifs/structurels hors coûts de personnel interne et hors développements métier sur mesure).

| Poste de coût / capacité (horizon 3 ans) | WordPress nu (site vitrine / portail) | WordPress + WooCommerce (HPOS) | PrestaShop 8.2+ (boutique dédiée) |
|---|---|---|---|
| Licence logicielle cœur | 0 € (GPLv2+) | 0 € (GPLv2+ / noyau gratuit) | 0 € (OSL 3.0) |
| Hébergement typique adapté | Mutualisé léger / VPS d'entrée | VPS dimensionné (PHP + Redis recommandé) | VPS dimensionné (≥ 2 vCPU, 4 Go RAM, Redis) |
| Extensions / modules métier indispensables | Faible (formulaire + sécurité + cache) | Moyen à élevé (abonnements annuels B2B, facturation PDF, transporteurs) | Modéré à élevé (modules Addons ponctuels ou licences annuelles) |
| Charge de maintenance & régressions | **Faible** | **Élevée** (coexistence noyau WP + WC + plugins tiers) | **Modérée** (cycle unifié, vigilance compatibilité PHP) |
| Architecture de cache efficace | Cache page HTML complet / CDN (> 90 % des requêtes) | Hybride (pages catalogue cachables, panier/checkout exclus) | Hybride (Smarty/Twig + OPcache + Redis ; checkout non cachable) |
| Intégrité transactionnelle catalogue large | Non applicable | Bonne depuis HPOS (dépendance persistante à `wp_postmeta` pour produits) | **Native et éprouvée** (schéma normalisé `ps_*`) |

**Tableau 4.4** — *Comparaison structurelle et TCO sur 3 ans entre WordPress nu, WordPress + WooCommerce (HPOS) et PrestaShop 8.2+.*

Sur le plan de la **montée en charge** (*scalability*), deux profils d'accès s'opposent nettement :
- Un site **orienté lecture** (*Culture Digitale SDIA*) peut être servi quasi intégralement depuis un cache mémoire (Varnish, Redis, CDN Edge) ou même exporté en site statique/Node.js découplé : la base SQL n'est sollicitée que lors des publications ou soumissions de formulaires.
- Une boutique **orientée transactions** (*SDIA Tech Store*) combine un trafic de consultation (fiches produits, catégories cachables par segments) et un trafic dynamique hautement concurrentiel (paniers, remises de groupe *Étudiants*, verrous de stock `ps_stock_available`, paiements) qui **exige des transactions ACID InnoDB** et l'exclusion stricte des pages `/panier`, `/commande` et `/mon-compte` de tout cache public afin d'éviter la fuite croisée de données entre clients.

