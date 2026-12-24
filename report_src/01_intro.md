<!-- PAGE_BREAK -->

# PARTIE I — INTRODUCTION GÉNÉRALE

## 1.1 Contexte de l'économie numérique et de l'économie de l'attention

L'économie numérique contemporaine ne se réduit ni à l'informatisation des processus administratifs ni au seul commerce de biens matériels sur Internet. Elle constitue un écosystème socio-technique intégré dans lequel les infrastructures réseau, les plateformes logicielles, les données comportementales, les systèmes de recommandation algorithmique et les mécanismes de paiement électronique redéfinissent profondément les chaînes de création, de capture et de redistribution de la valeur. Selon les analyses publiées par l'Organisation de coopération et de développement économiques (OCDE), la numérisation transforme simultanément la structure des coûts de transaction, la portée géographique des marchés et les modalités de coordination entre producteurs, intermédiaires et consommateurs.

Au cœur de cette mutation se déploie un phénomène théorisé dès 1971 par l'économiste et prix Nobel Herbert A. Simon : l'économie de l'attention. Comme le rappelle la formule fréquemment citée dans le cadre du Sujet 5 du module *Culture digitale*, « la richesse de l'information crée une pauvreté de l'attention ». À mesure que le volume de contenus éditoriaux, commerciaux et audiovisuels croît de façon exponentielle, la ressource réellement rare n'est plus l'accès à l'information, mais le temps cognitif disponible des utilisateurs humains. Les plateformes numériques contemporaines — moteurs de recherche, réseaux sociaux, places de marché et portails de contenu — conçoivent dès lors leurs interfaces, leurs systèmes de notifications, leurs flux de recommandation et leurs parcours d'achat autour de la captation, du maintien et de la monétisation de cette attention.

Dans le prolongement de cette logique, la sociologue Shoshana Zuboff a forgé le concept de *capitalisme de surveillance* pour désigner les modèles économiques reposant sur la collecte massive de traces numériques comportementales, transformées par des modèles prédictifs en revenus publicitaires ou en leviers d'optimisation commerciale. Face à ces asymétries de pouvoir et d'information, les cadres réglementaires internationaux — notamment le Règlement général sur la protection des données (RGPD) et le Règlement européen sur les marchés numériques (*Digital Markets Act*, DMA) — tentent de rétablir des exigences de transparence, de consentement explicite, d'interopérabilité et de loyauté concurrentielle.

Pour des étudiantes et étudiants de Master en Sciences des Données et Intelligence Artificielle (SDIA), étudier concrètement les outils de publication web (**WordPress**) et de commerce électronique (**PrestaShop**) ne relève pas d'une simple initiation bureautique ou logicielle. Il s'agit d'ouvrir la « boîte noire » des plateformes qui structurent le web contemporain, afin d'examiner comment les choix d'architecture technique, d'ergonomie, de taxonomie, de collecte de données et de sécurité traduisent des choix économiques, organisationnels et éthiques précis.

## 1.2 Transformation digitale des organisations et des établissements universitaires

La transformation digitale désigne l'ensemble des changements structurels, culturels, technologiques et opérationnels qu'engage une organisation pour tirer parti des technologies numériques dans l'exécution de ses missions. Elle dépasse la simple numérisation de documents papier (dématérialisation) pour englober la refonte des processus de communication, la gouvernance des connaissances, l'automatisation des services aux usagers et le pilotage par les données (*data-driven decision making*).

Dans le secteur de l'enseignement supérieur et de la recherche, cette transformation s'exprime à travers deux besoins complémentaires. D'une part, les départements universitaires et les formations spécialisées doivent disposer de portails éditoriaux fiables, accessibles et structurés, capables de diffuser la production pédagogique, l'actualité scientifique, les ressources de cours et les modalités de contact. C'est précisément la finalité fonctionnelle d'un site vitrine éditorial tel que **Culture Digitale SDIA**, objet du travail pratique **TP5 (WordPress)**. D'autre part, les organisations marchandes, les coopératives, les petites et moyennes entreprises et les projets entrepreneuriaux issus de l'université ont besoin d'infrastructures transactionnelles complètes permettant d'exposer un catalogue, d'appliquer des règles tarifaires différenciées, de gérer des stocks, d'orchestrer des cycles de commandes et de sécuriser les paiements. Telle est la finalité d'une boutique en ligne comme **SDIA Tech Store**, étudiée dans le cadre du travail pratique **TP6 (PrestaShop)**.

La réussite d'une transformation digitale ne dépend toutefois pas uniquement de la sophistication des outils déployés. Les retours d'expérience académiques et industriels montrent que trois facteurs conditionnent la pérennité d'une plateforme web : l'adéquation entre le besoin métier et l'architecture logicielle retenue ; la maîtrise de la gouvernance opérationnelle (rôles, sauvegardes, mises à jour, documentation fidèle) ; et l'intégration dès la conception (*by design*) des principes de sécurité, d'accessibilité et de protection des données personnelles.

## 1.3 Présentation générale des systèmes de gestion de contenu (CMS)

Un système de gestion de contenu (*Content Management System*, CMS) est une plateforme logicielle permettant de créer, structurer, modifier, administrer et publier des contenus numériques (textes, médias, fiches structurées, pages dynamiques, catalogues marchands) au moyen d'une interface d'administration graphique, sans exiger la réécriture manuelle du code source HTML, CSS ou PHP à chaque mise à jour éditoriale. Fondamentalement, un CMS réalise une séparation architecturale entre trois couches : la **couche de données** (stockage structuré dans une base relationnelle telle que MariaDB ou MySQL), la **couche logique applicative** (moteur PHP, routage, gestion des utilisateurs, des permissions et des extensions) et la **couche de présentation** (thèmes graphiques, modèles de pages et feuilles de style responsives).

L'écosystème mondial des CMS peut être regroupé en quatre grandes familles fonctionnelles, synthétisées dans le tableau 1.1. Cette classification permet de situer avec rigueur les deux solutions mobilisées dans le présent ouvrage.

| Famille de CMS | Objectif principal | Exemples représentatifs | Cas d'usage typiques |
|---|---|---|---|
| CMS éditoriaux et généralistes | Publication de pages, articles, blogs, portails institutionnels | **WordPress**, Drupal, Joomla, TYPO3 | Sites vitrines universitaires, médias, portfolios, intranets éditoriaux |
| CMS e-commerce spécialisés | Vente en ligne, catalogues, paniers, commandes, paiements, logistique | **PrestaShop**, Magento (Adobe Commerce), OpenCart, Sylius | Boutiques B2C/B2B, PME commerciales, catalogues multidevises |
| CMS hybrides (CMS + plugin) | Extension d'un socle éditorial par un module marchand | WordPress + WooCommerce | Sites de contenu proposant une boutique de taille modérée |
| CMS *headless* et découplés | Exposition de contenus via API REST/GraphQL pour clients multiples | Strapi, Directus, Contentful, Sanity | Applications mobiles, architectures Jamstack, omnicanal |

**Tableau 1.1** — *Typologie générale des systèmes de gestion de contenu (CMS) et positionnement de WordPress et PrestaShop.*

Le choix d'étudier successivement **WordPress** et **PrestaShop** présente un intérêt pédagogique majeur : bien que tous deux reposent sur la même pile technologique open source LAMP/XAMPP (Apache, PHP, MariaDB/MySQL), ils illustrent deux philosophies d'ingénierie logicielle radicalement distinctes. WordPress privilégie la souplesse éditoriale, une courbe d'apprentissage rapide et une architecture historique centrée sur les publications (*posts*), les taxonomies et les crochets d'extension (*hooks*). PrestaShop, quant à lui, adopte une architecture fortement orientée métier transactionnel, intégrant progressivement le framework **Symfony**, l'ORM **Doctrine** et des invariants stricts relatifs aux prix, aux taxes, aux stocks, aux états de commandes et à la conformité comptable.

## 1.4 Problématique

À l'intersection des enjeux techniques de l'ingénierie web et des enjeux socio-économiques du module *Culture digitale*, la problématique centrale de ce travail peut être formulée de la manière suivante :

> **Dans quelle mesure l'étude, le déploiement local et l'audit critique de deux plateformes open source représentatives — WordPress pour la publication éditoriale (TP5) et PrestaShop pour le commerce électronique (TP6) — permettent-ils de maîtriser les choix architecturaux, sécuritaires, fonctionnels et documentaires d'un système d'information web moderne, tout en mettant en lumière les exigences de fiabilité factuelle et les mécanismes de l'économie de l'attention ?**

Cette problématique principale se décline en trois sous-questions directrices qui structurent la démonstration tout au long de l'ouvrage :

1. **Question architecturale et fonctionnelle :** Quelles différences structurelles séparent un CMS généraliste orienté contenu (WordPress) d'une plateforme transactionnelle orientée commerce électronique (PrestaShop), et comment ces écarts influencent-ils la modélisation des données, la gestion des rôles, l'extensibilité et la sécurité ?
2. **Question opérationnelle et méthodologique :** Quels obstacles concrets (configuration d'environnement Windows/XAMPP, conflits de ports, compatibilité des thèmes blocs, restrictions réseau, qualité documentaire) conditionnent le passage d'un cahier des charges pédagogique à une installation locale véritablement vérifiée ?
3. **Question critique et socio-économique :** Comment les principes de conception observés sur ces deux plateformes (hiérarchisation de l'information, appels à l'action, segmentation tarifaire, collecte de consentement newsletter, référencement SEO) reflètent-ils les dynamiques de l'économie numérique et de l'économie de l'attention ?

## 1.5 Objectifs pédagogiques et techniques

Les objectifs poursuivis par l'association des travaux pratiques TP5 et TP6 s'articulent autour de trois dimensions complémentaires, adaptées au niveau d'exigence d'un Master SDIA.

Sur le plan **technique**, il s'agit de maîtriser l'ensemble du cycle de déploiement local d'une application PHP/MariaDB sous XAMPP : diagnostic des prérequis systèmes et des extensions PHP, création et isolement de bases de données relationnelles (`wordpress_sdia` avec préfixe `tp5wp_` ; `sdia_tech_store_db` avec préfixe `ps_`), exécution des procédures d'installation sécurisées, configuration des permaliens et paramètres linguistiques, personnalisation graphique responsive, gestion des médias et administration des rôles d'utilisateurs.

Sur le plan **méthodologique et qualité**, l'objectif consiste à développer une posture d'ingénieur rigoureux fondée sur la preuve vérifiable : réalisation de sauvegardes préalables avant toute écriture destructive, séparation explicite entre les identifiants sensibles (isolés dans des répertoires privés) et la documentation partageable, contrôle de validité des livrables (formats DOCX/PNG réels), automatisation ou systématisation des captures d'écran et refus absolu de présenter une manipulation non exécutée comme acquise.

Sur le plan **analytique et stratégique**, l'ambition est de confronter les mécanismes concrets des CMS à la culture scientifique du Sujet 5 : compréhension des modèles économiques open source (*freemium*, place de marché de modules payants, hébergement), maîtrise des enjeux RGPD liés aux formulaires et aux lettres d'information, et ouverture vers les apports futurs de l'intelligence artificielle et de la science des données pour le pilotage éditorial et commercial.

## 1.6 Méthodologie de travail et protocole d'audit factuel

Afin de garantir l'intégrité scientifique du présent mémoire, une méthodologie stricte d'inspection et de traçabilité a été appliquée aux deux dossiers de projet présents dans le dépôt (`TP5_WORDPRESS/` et `TP6_PRESTASHOP/`). Ce protocole repose sur quatre règles impératives :

1. **Lecture intégrale des sources primaires :** tous les fichiers de synthèse, rapports, fiches de configuration, listes de contrôle, inventaires de captures, guides TP et journaux d'audit ont été examinés afin de recenser l'état réel de chaque projet, y compris les divergences internes entre documents.
2. **Contrôle binaire des artefacts :** les fichiers de captures d'écran ont été inspectés au niveau de leurs signatures PNG, dimensions exactes et poids en octets, et les fichiers portant l'extension `.docx` ont été contrôlés quant à leur nature réelle (archive Word Open XML valide ou simple fichier texte Markdown mal étiqueté).
3. **Qualification explicite du niveau de preuve :** chaque information technicalisée dans cet ouvrage est classée selon son statut réel — *vérifié sur instance locale*, *observé dans le code ou les captures du dépôt*, *spécifié dans les guides TP*, *contradictoire entre sources* ou *non documenté*.
4. **Confidentialité stricte des secrets :** aucun mot de passe administrateur, identifiant de test privé ou donnée sensible issu des dossiers `private/` n'est reproduit dans le présent document.

Le tableau 1.2 résume la photographie factuelle issue de cet audit préalable, qui sert de socle incontournable à l'ensemble des chapitres suivants.

| Projet | État réel vérifié dans les sources | Sources principales examinées | Artefacts visuels présents |
|---|---|---|---|
| **TP5 — WordPress** (*Culture Digitale SDIA*) | **INCOMPLET** (WordPress 7.2 installé et fonctionnel en local, mais contenu de démarrage, thème `ipsum` actif, WPForms/Wordfence et rôles Éditeur/Auteur absents) | `RAPPORT_FINAL.md`, `AUDIT_INITIAL.md`, `documentation/rapport_TP5.md`, `documentation/fiche_configuration.md`, `documentation/CAPTURES_INVENTAIRE.md`, `CHECKLIST_REMISE.md`, `TP5-Guide-WordPress.md` | **12 PNG valides** (10 desktop 1100 × 700 px inventoriés + 2 mobiles complémentaires d'un prototype de thème) ; `09_wpforms.png` et `10_wordfence.png` absents |
| **TP6 — PrestaShop** (*SDIA Tech Store* / *TechCampus*) | **NON RÉALISÉ / CONTRADICTOIRE** (`fiche_configuration.md` atteste que l'installation n'a pas été faite ; `FINAL_SUMMARY.md` et le faux DOCX `rapport_TP6.docx` décrivent un scénario complet non prouvé) | `TP6_PRESTASHOP/README.md`, `TP6_PRESTASHOP/FINAL_SUMMARY.md`, `TP6_PRESTASHOP/documentation/fiche_configuration.md`, `TP6_PRESTASHOP/documentation/rapport_TP6.docx` (texte Markdown), `TP6-Guide-PrestaShop.md` | **0 capture d'écran** PrestaShop présente dans le dépôt (`captures/` absent) |

**Tableau 1.2** — *Synthèse de l'état factuel vérifié des deux projets TP5 et TP6 au moment de la rédaction.*

## 1.7 Organisation générale de l'ouvrage

Le présent mémoire est structuré en cinq grandes parties suivies d'une conclusion générale et d'annexes techniques :

- **Partie I (Introduction générale)** établit le cadre conceptuel de l'économie numérique et de l'économie de l'attention, présente la typologie des CMS, formule la problématique et expose le protocole d'audit factuel.
- **Partie II (TP5 — WordPress)** couvre en dix-sept chapitres l'analyse théorique, architecturale, opérationnelle et critique de WordPress 7.2, en s'appuyant sur le site réel **Culture Digitale SDIA**, ses douze captures d'écran et l'écart documenté avec les objectifs du guide.
- **Partie III (TP6 — PrestaShop)** décline en vingt-et-un chapitres l'ingénierie d'une boutique e-commerce PrestaShop 8, en distinguant rigoureusement les mécanismes du framework, les spécifications du scénario *SDIA Tech Store / TechCampus*, les contradictions internes détectées et l'absence de déploiement vérifié.
- **Partie IV (Étude comparative WordPress / PrestaShop)** confronte les deux plateformes sur plus de vingt dimensions architecturales, fonctionnelles, sécuritaires et économiques, assorties d'une matrice d'aide à la décision.
- **Partie V (Analyse et perspectives)** synthétise les compétences acquises, tire les enseignements critiques sur la qualité documentaire et ouvre sur les apports de l'intelligence artificielle et de l'analyse de données dans les CMS modernes.
- **Conclusion générale et Annexes** clôturent l'ouvrage par une réponse directe à la problématique, l'inventaire exhaustif des preuves visuelles, les paramètres techniques nettoyés de tout secret, les arborescences des projets, des extraits de code représentatifs, les procédures de reprise et la bibliographie vérifiée.
