<!-- COVER_PAGE -->
# UNIVERSITÉ MOULAY ISMAÏL
## FACULTÉ DES SCIENCES DE MEKNÈS
### Département d'Informatique — Master SDIA (Semestre 7)

**Année universitaire : 2026 – 2027**  
**Module : Culture digitale**  
**Thématique : Sujet 5 — Économie du numérique et économie de l'attention**

---

# CONCEPTION, AUDIT ET ANALYSE COMPARATIVE DE DEUX PLATEFORMES CMS OPEN SOURCE

## Travaux Pratiques TP5 (WordPress — *Culture Digitale SDIA*) et TP6 (PrestaShop — *SDIA Tech Store*)

*Ouvrage académique de synthèse, d'audit technique factuel et d'évaluation comparative*

---

| Champ académique | Renseignement |
|---|---|
| Établissement | Université Moulay Ismaïl — Faculté des Sciences de Meknès |
| Formation | Master Sciences des Données et Intelligence Artificielle (SDIA — S7) |
| Module | Culture digitale |
| Sujet rattaché | Sujet 5 : Économie du numérique et économie de l'attention |
| Réalisé par | [Nom Prénom de l'étudiant — non renseigné dans les sources] |
| Groupe | [G1 ou G2 — non renseigné dans les sources] |
| Encadrant | [Nom de l'enseignant — non renseigné dans les sources] |
| Dates des constats sources | 17 décembre 2026 (TP6) et 18 décembre 2026 (TP5) |
| Édition de synthèse | Décembre 2026 |

<!-- PAGE_BREAK -->

# Dédicace

À mes proches, dont le soutien constant, la patience et la confiance m'accompagnent tout au long de ce parcours universitaire en Master Sciences des Données et Intelligence Artificielle.

À l'ensemble des étudiantes et étudiants du Département d'Informatique de la Faculté des Sciences de Meknès qui s'engagent chaque jour dans la compréhension rigoureuse, critique et responsable des systèmes numériques contemporains.

À toutes celles et ceux qui considèrent que l'informatique ne se limite pas à l'assemblage rapide d'outils logiciels, mais exige une démarche scientifique de vérification, de documentation honnête et de discernement face aux transformations de l'économie numérique.

---

# Remerciements

Je tiens à exprimer ma gratitude envers l'équipe pédagogique du module **Culture digitale** du Master SDIA-S7 à la Faculté des Sciences de Meknès (Université Moulay Ismaïl), ainsi qu'envers l'enseignant encadrant ([Nom du professeur — non renseigné dans les documents sources]), pour l'orientation méthodologique et conceptuelle apportée autour du Sujet 5 consacré à l'économie du numérique et à l'économie de l'attention.

Ces deux travaux pratiques — le premier consacré au système de gestion de contenu éditorial **WordPress** et le second au système de gestion de commerce électronique **PrestaShop** — constituent un terrain d'expérimentation précieux pour relier les principes abstraits des plateformes numériques (architectures modulaires, gouvernance des données, effets de réseau, sécurité applicative, conception centrée sur l'attention) à des environnements concrets d'hébergement local sous Apache, PHP et MariaDB.

Je remercie également l'équipe technique et la communauté open source internationale qui maintiennent et documentent librement WordPress, PrestaShop, Symfony, Apache HTTP Server, PHP, MariaDB et les référentiels institutionnels de l'OCDE, de l'UNESCO, du NIST, de la CISA et de la Commission européenne, dont les ressources publiques permettent d'adosser toute analyse académique à des sources vérifiables.

Enfin, une attention particulière est portée à l'exigence d'intégrité scientifique qui guide le présent mémoire : chaque constat technique a été confronté aux preuves réellement présentes dans le dépôt (journaux d'audit, fiches de configuration, captures d'écran PNG validées et textes sources), afin de distinguer avec clarté ce qui est effectivement réalisé et vérifié de ce qui demeure spécifié, incomplet ou non documenté.

<!-- PAGE_BREAK -->

# Résumé

Le présent ouvrage académique rassemble, analyse et met en perspective deux travaux pratiques majeurs du module *Culture digitale* du Master SDIA (Semestre 7, Faculté des Sciences de Meknès, Université Moulay Ismaïl, année universitaire 2026-2027) : le **TP5**, consacré à la conception et à l'administration d'un site vitrine sous **WordPress** (*Culture Digitale SDIA*), et le **TP6**, consacré à l'étude et à la spécification d'une boutique de commerce électronique sous **PrestaShop** (*SDIA Tech Store*, dénommée *TechCampus* dans le guide méthodologique initial).

Rédigé dans une perspective d'audit factuel conforme aux exigences de la recherche appliquée en informatique, ce document confronte systématiquement l'état de l'art technique (architectures logicielles, modèles de données, mécanismes d'extensibilité, politiques de sécurité, conformité réglementaire et enjeux de l'économie de l'attention) aux artefacts réellement observés dans les dossiers des deux projets. Pour le **TP5**, l'audit local du 18 décembre 2026 confirme l'installation opérationnelle de WordPress 7.2 sous XAMPP (Apache 2.4.71, PHP 8.3.37, MariaDB 10.11.19), le préfixe de tables isolé `tp5wp_`, la désactivation de l'indexation publique (`blog_public=0`), l'accès administrateur (`admin_sdia`), ainsi que douze captures PNG présentes sur disque (dix captures desktop 1100 × 700 px et deux captures mobiles complémentaires d'un prototype de thème sur mesure). Toutefois, le site WordPress local demeure au stade de démarrage (thème actif `ipsum`, deux pages de démarrage, un article par défaut, un seul compte Administrateur, absences de WPForms Lite et Wordfence), justifiant un statut **INCOMPLET**.

Pour le **TP6**, l'examen critique des fichiers révèle une contradiction documentaire déterminante : alors que le résumé `FINAL_SUMMARY.md` et le fichier texte Markdown nommé à tort `rapport_TP6.docx` décrivent une boutique entièrement déployée et validée, la fiche technique `fiche_configuration.md` atteste explicitement que **l'installation de PrestaShop n'a pas été réalisée** (blocage du téléchargement), qu'aucun produit, client ni module n'a été créé, et qu'aucune capture d'écran n'est disponible dans le dépôt. En outre, plusieurs incohérences internes sont identifiées et analysées (erreur de calcul sur le panier de la commande 1, domaine de messagerie `.dz`, saut de numérotation des captures, divergence mineure de version Apache).

Une étude comparative approfondie oppose enfin WordPress et PrestaShop selon plus de vingt critères techniques, fonctionnels, sécuritaires et économiques, avant de proposer une analyse critique des compétences acquises et des perspectives d'intégration de l'intelligence artificielle, de l'analyse de données décisionnelles et de pratiques d'ingénierie logicielle reproductibles dans les écosystèmes CMS et e-commerce.

**Mots-clés :** WordPress, PrestaShop, CMS, e-commerce, architecture web, LAMP/XAMPP, MariaDB, Symfony, Gutenberg, sécurité applicative, RBAC, RGPD, économie numérique, économie de l'attention, audit factuel, Master SDIA.

<!-- PAGE_BREAK -->

# Abstract

This academic monograph gathers, audits, and critically evaluates two core laboratory projects conducted within the *Digital Culture* module of the Master SDIA programme (Semester 7, Faculty of Sciences of Meknès, Moulay Ismaïl University, 2026–2027 academic year): **TP5**, focused on the design and administration of a **WordPress** showcase website (*Culture Digitale SDIA*), and **TP6**, focused on the study and specification of an e-commerce storefront powered by **PrestaShop** (*SDIA Tech Store*, referred to as *TechCampus* in the original instructional guide).

Grounded in a strict factual-audit methodology aligned with applied computer science standards, this document systematically contrasts software engineering theory—technical architectures, relational database schemas, extensibility mechanisms, security hardening, regulatory compliance, and attention-economy dynamics—with the verifiable artefacts stored in the project repositories. Regarding **TP5**, the local audit conducted on December 18, 2026 confirms an operational WordPress 7.2 installation on XAMPP (Apache 2.4.71, PHP 8.3.37, MariaDB 10.11.19) using an isolated `tp5wp_` table prefix, search-engine indexing disabled (`blog_public=0`), verified administrator access (`admin_sdia`), and twelve valid PNG screenshots on disk (ten 1100 × 700 px desktop captures and two additional mobile captures of a custom theme prototype). Nevertheless, the live local WordPress site remains a baseline starter instance (active block theme `ipsum`, default sample page and post, single administrator account, WPForms Lite and Wordfence absent), resulting in an **INCOMPLETE** submission status.

Regarding **TP6**, forensic inspection uncovers a critical documentary contradiction: whereas `FINAL_SUMMARY.md` and the plain UTF-8 Markdown file misnamed `rapport_TP6.docx` claim a completed storefront with 17/17 passing tests, `fiche_configuration.md` explicitly records that **PrestaShop installation was not completed** due to download restrictions, that zero products, customers, or modules were created, and that no screenshots exist in the repository. Several internal inconsistencies are also highlighted and examined, including a discount calculation error in the specified student order, a mismatched `.dz` email domain, screenshot numbering gaps, and a minor Apache version discrepancy.

Finally, a multi-criteria comparative study contrasts WordPress and PrestaShop across more than twenty architectural, functional, security, performance, and economic dimensions. The monograph concludes with a critical assessment of acquired competencies, documentary hygiene recommendations, and forward-looking perspectives on artificial intelligence integration and e-commerce data analytics.

**Keywords:** WordPress, PrestaShop, CMS, e-commerce, web architecture, LAMP/XAMPP, MariaDB, Symfony, Gutenberg, application security, RBAC, GDPR, digital economy, attention economy, factual audit, Master SDIA.

<!-- PAGE_BREAK -->

<!-- LIST_OF_FIGURES -->

<!-- LIST_OF_TABLES -->

<!-- PAGE_BREAK -->

# Liste des abréviations et acronymes

| Abréviation | Signification complète |
|---|---|
| ACL | Access Control List (liste de contrôle d'accès) |
| API | Application Programming Interface (interface de programmation applicative) |
| B2B / B2C | Business to Business / Business to Consumer |
| BDD | Base de données |
| BL | Bon de livraison |
| CDN | Content Delivery Network (réseau de diffusion de contenu) |
| CMS | Content Management System (système de gestion de contenu) |
| CRUD | Create, Read, Update, Delete (opérations de base sur les données) |
| CSRF | Cross-Site Request Forgery (falsification de requête intersites) |
| CSS | Cascading Style Sheets (feuilles de style en cascade) |
| CTA | Call to Action (bouton ou lien d'appel à l'action) |
| DMA | Digital Markets Act (règlement européen sur les marchés numériques) |
| DOM | Document Object Model (modèle objet de document) |
| DOCX | Format Office Open XML (archive ZIP contenant des fichiers XML Word) |
| FSE | Full Site Editing (édition complète du site dans WordPress) |
| GDPR / RGPD | General Data Protection Regulation / Règlement général sur la protection des données |
| GPL | GNU General Public License (licence libre) |
| HT / TTC | Hors taxes / Toutes taxes comprises |
| HTML | HyperText Markup Language |
| HTTP / HTTPS | HyperText Transfer Protocol (Secure) |
| IA | Intelligence artificielle |
| IBAN | International Bank Account Number |
| JSON | JavaScript Object Notation |
| LAMP | Linux, Apache, MySQL/MariaDB, PHP |
| MAD | Dirham marocain (code ISO 4217) |
| MVC | Model–View–Controller (architecture Modèle-Vue-Contrôleur) |
| NIST | National Institute of Standards and Technology |
| OCDE | Organisation de coopération et de développement économiques |
| OMS | Organisation mondiale de la santé |
| ORM | Object-Relational Mapping (mapping objet-relationnel) |
| OSL | Open Software License (licence utilisée par PrestaShop) |
| PDF | Portable Document Format |
| PHP | PHP: Hypertext Preprocessor |
| PNG | Portable Network Graphics |
| RBAC | Role-Based Access Control (contrôle d'accès basé sur les rôles) |
| REST | Representational State Transfer |
| SDIA | Sciences des Données et Intelligence Artificielle |
| SEO | Search Engine Optimization (référencement naturel) |
| SMTP | Simple Mail Transfer Protocol |
| SQL | Structured Query Language |
| SSL / TLS | Secure Sockets Layer / Transport Layer Security |
| TVA | Taxe sur la valeur ajoutée |
| UI / UX | User Interface / User Experience |
| UMI | Université Moulay Ismaïl (Meknès) |
| URL | Uniform Resource Locator |
| WAF | Web Application Firewall (pare-feu applicatif web) |
| WCAG | Web Content Accessibility Guidelines |
| XAMPP | Cross-Platform, Apache, MariaDB, PHP, Perl |
| XML | eXtensible Markup Language |
| XSS | Cross-Site Scripting (injection de script intersites) |

<!-- PAGE_BREAK -->

<!-- TABLE_OF_CONTENTS -->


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


<!-- PAGE_BREAK -->

# PARTIE II — TP5 : CONCEPTION ET ADMINISTRATION D'UN SITE WORDPRESS

> **Note de transparence factuelle (TP5).** L'instance WordPress locale observée sur `DESKTOP-HN7JN88` (`http://localhost/wordpress/`) correspond à **WordPress 7.2**, intitulé **Culture Digitale SDIA**, dans un état d'audit final **INCOMPLET** au 18 décembre 2026. Chaque chapitre ci-dessous articule systématiquement : (1) l'explication académique et technique approfondie du mécanisme WordPress étudié ; (2) le constat réel vérifié sur l'instance locale et ses captures PNG ; et (3) l'écart éventuel avec les exigences du guide `TP5-Guide-WordPress.md` ou les artefacts du prototype de thème présent dans le dépôt.

## Chapitre 1 — Présentation générale de WordPress

Créé en 2003 par Matt Mullenweg et Mike Little comme fourche (*fork*) du projet b2/cafelog, **WordPress** est passé en deux décennies du statut de moteur de blog minimaliste à celui de système de gestion de contenu dominant à l'échelle mondiale. Distribué sous licence libre **GNU General Public License version 2 ou ultérieure (GPLv2+)**, le projet open source `WordPress.org` repose sur une gouvernance communautaire animée par des milliers de contributeurs, distincte de l'offre commerciale hébergée `WordPress.com` exploitée par la société Automattic.

Cette dualité entre un noyau logiciel libre et un écosystème commercial de thèmes premium, d'extensions *freemium* et d'hébergements spécialisés constitue un exemple paradigmatique d'économie de plateforme open source. Le succès de WordPress tient historiquement à trois propriétés fondamentales : la simplicité de déploiement (la célèbre « installation en cinq minutes » sur un environnement LAMP/XAMPP), la richesse de son répertoire d'extensions et de thèmes permettant d'adapter la plateforme à des besoins allant du portail universitaire à l'application métier, et une rétrocompatibilité remarquable qui protège les investissements éditoriaux au fil des versions majeures.

Dans sa génération moderne — dont relève la version **7.2** constatée dans les fichiers du cœur et sur les écrans d'administration du TP5 — WordPress intègre pleinement l'éditeur de blocs **Gutenberg** ainsi que le paradigme d'**édition complète du site** (*Full Site Editing*, FSE). L'utilisateur ne compose plus uniquement le corps d'un article à l'aide d'un éditeur de texte enrichi ; il assemble des blocs structurés (paragraphes, titres, images, galeries, menus de navigation, en-têtes, pieds de page) pilotés par des fichiers déclaratifs JSON (`theme.json`). Cette évolution rapproche WordPress des constructeurs visuels modernes tout en soulevant de nouvelles contraintes de compatibilité avec les écrans historiques d'administration, comme l'illustre concrètement l'incompatibilité constatée durant le TP5 entre le thème bloc `ipsum` et l'ancien gestionnaire `nav-menus.php`.

## Chapitre 2 — Architecture technique et fonctionnement interne du CMS

### 2.1 Cycle de vie d'une requête HTTP dans WordPress

Contrairement à une application MVC moderne dotée d'un routeur déclaratif centralisé comme Symfony, WordPress s'appuie sur une architecture historique **procédurale et événementielle** centrée sur un point d'entrée unique : le fichier `index.php` situé à la racine du site. Lorsqu'un navigateur sollicite une ressource publique telle que `http://localhost/wordpress/`, le serveur web Apache transmet la requête à l'interpréteur PHP 8.3 qui déroule successivement les étapes suivantes :

1. **Amorçage (`wp-blog-header.php` et `wp-load.php`) :** chargement du fichier de configuration `wp-config.php`, qui déclare les paramètres de connexion à la base MariaDB (`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`), le préfixe de tables (`$table_prefix = 'tp5wp_'` dans le TP5), les clés cryptographiques d'authentification (*salts*) et les constantes de débogage (`WP_DEBUG`).
2. **Initialisation du noyau (`wp-settings.php`) :** instanciation de l'objet d'accès aux données `$wpdb`, chargement des extensions obligatoires (*mu-plugins*), des extensions actives enregistrées en base, des fonctions du thème actif (`functions.php`), des objets de localisation et de l'API de crochets (*hooks*).
3. **Analyse de l'URL et requête principale (`WP` et `WP_Query`) :** interprétation des règles de réécriture liées aux permaliens, traduction de la requête HTTP en requête SQL paramétrée contre la base `wordpress_sdia`, et hydratation des résultats dans la boucle principale (*The Loop*).
4. **Résolution du modèle (*Template Hierarchy*) :** sélection du gabarit PHP ou du modèle de bloc HTML adapté à la nature de la ressource demandée (page d'accueil statique, page simple, article unique, archive de catégorie, résultats de recherche ou erreur 404).
5. **Rendu HTML et transmission HTTP :** exécution des blocs ou modèles, déclenchement des crochets `wp_head()` et `wp_footer()` permettant l'injection des feuilles de style et scripts, puis renvoi de la réponse HTTP (code `200 OK` constaté sur le site public après initialisation).

### 2.2 Mécanisme d'extensibilité : actions et filtres (*Hooks*)

Le pilier conceptuel de l'extensibilité WordPress réside dans son patron de conception *Observer* / médiateur matérialisé par deux catégories de crochets (*hooks*). Les **actions** (`add_action` / `do_action`) permettent d'exécuter une fonction PHP supplémentaire à un instant précis du cycle de vie — par exemple enregistrer un menu de navigation lors de `after_setup_theme`, charger une feuille de style lors de `wp_enqueue_scripts`, ou journaliser une tentative de connexion. Les **filtres** (`add_filter` / `apply_filters`) interceptent une donnée en transit, la transforment et la retournent au moteur — par exemple modifier la longueur des extraits (`excerpt_length`), réécrire le titre HTML d'une page ou assainir du contenu avant affichage.

Ce mécanisme garantit une règle d'or d'ingénierie logicielle : **ne jamais modifier directement les fichiers du cœur WordPress**. Toute personnalisation fonctionnelle est isolée dans un thème enfant, un thème sur mesure ou une extension dédiée, afin de préserver la capacité d'appliquer les mises à jour de sécurité du noyau sans écraser les développements spécifiques.

### 2.3 Organisation des fichiers et séparation des responsabilités

Une installation standard de WordPress distingue strictement trois répertoires fondamentaux à la racine du serveur web (`C:\xampp\htdocs\wordpress\`), complétés par les fichiers d'amorçage :

| Répertoire / Fichier | Rôle architectural | Règle d'administration |
|---|---|---|
| `wp-admin/` | Interface d'administration (Back Office), écrans de gestion des articles, pages, utilisateurs, extensions et réglages | Ne jamais modifier manuellement ; mis à jour avec le noyau |
| `wp-includes/` | Bibliothèques PHP et JavaScript du cœur (`WP_Query`, `$wpdb`, REST API, blocs Gutenberg, sécurité) | Noyau en lecture seule pour l'administrateur |
| `wp-content/` | Contenus spécifiques du site : `themes/`, `plugins/`, `uploads/` (médias) et `languages/` | Répertoire principal de personnalisation et de sauvegarde |
| `wp-config.php` | Paramètres de connexion BDD, préfixe `tp5wp_`, clés de salage et constantes de sécurité | Absent lors de l'audit initial ; généré à l'installation ; droits restreints |
| `.htaccess` | Règles de réécriture Apache (`mod_rewrite`) pour les permaliens propres et durcissement | Sauvegarder avant toute modification |

**Tableau 2.1** — *Architecture de répertoires d'une installation WordPress et règles de maintenance.*

### 2.4 Modèle relationnel des données et préfixe isolé

Par défaut, WordPress crée douze tables relationnelles préfixées par `wp_`. Dans le cadre du TP5, le préfixe a été volontairement personnalisé en **`tp5wp_`** afin d'isoler proprement le schéma WordPress de tout contenu préexistant dans la base `wordpress_sdia` (notamment la table `test_table` observée vide lors de l'audit initial). Cette architecture se caractérise par sa généricité : la majorité des objets éditoriaux — articles (`post`), pages (`page`), pièces jointes média (`attachment`), menus de navigation bloc (`wp_navigation`) et révisions (`revision`) — partagent la même table centrale `tp5wp_posts`, distingués par la colonne `post_type` et complétés par le modèle entité-attribut-valeur (EAV) de `tp5wp_postmeta`.

| Table (préfixe `tp5wp_`) | Fonction principale | Observations spécifiques au TP5 |
|---|---|---|
| `tp5wp_options` | Paramètres globaux du site (clé/valeur) : `blogname`, `blog_public`, `template`, `stylesheet`, `permalink_structure` | `blogname` = `Culture Digitale SDIA` ; `blog_public` = `0` ; thème actif `ipsum` |
| `tp5wp_posts` | Articles, pages, médias, révisions et objets de navigation `wp_navigation` | 1 article publié, 1 page publiée, 1 brouillon, 2 objets `wp_navigation` |
| `tp5wp_postmeta` | Métadonnées additionnelles (image mise en avant, champs SEO, métas personnalisées) | Extensible par les extensions |
| `tp5wp_users` | Comptes utilisateurs (identifiant, mot de passe haché, e-mail, date d'inscription) | 1 seul compte constaté : `admin_sdia` |
| `tp5wp_usermeta` | Métadonnées utilisateur dont les capacités et le rôle (`tp5wp_capabilities`) | Rôle Administrateur attribué à `admin_sdia` |
| `tp5wp_terms` / `term_taxonomy` / `term_relationships` | Taxonomies (catégories, étiquettes, menus classiques) et liaisons aux publications | 1 catégorie : `Non classé` |
| `tp5wp_comments` / `commentmeta` | Commentaires publiés, en attente ou indésirables et métadonnées associées | 1 commentaire de démonstration visible sur l'accueil |

**Tableau 2.2** — *Schéma relationnel fondamental de WordPress appliqué au préfixe isolé `tp5wp_` du TP5.*

Ce modèle EAV offre une flexibilité exceptionnelle pour stocker des champs hétérogènes sans altérer le schéma SQL, mais présente une contrepartie bien connue en bases de données : les requêtes filtrant simultanément sur de multiples métadonnées (`META_QUERY`) deviennent coûteuses en jointures lorsque la volumétrie dépasse plusieurs dizaines de milliers d'enregistrements — un point déterminant dans la comparaison ultérieure avec PrestaShop.

### 2.5 Hiérarchie des modèles et API REST

WordPress associe à son moteur PHP deux couches d'exposition complémentaires. La première est la **hiérarchie des modèles** (*Template Hierarchy*), qui détermine l'ordre de priorité de recherche des fichiers de rendu : pour afficher une page dédiée, WordPress recherche d'abord un modèle personnalisé, puis `page-{slug}.php`, puis `page-{id}.php`, `page.php`, `singular.php` et enfin `index.php`. Dans un thème bloc (FSE) tel que `ipsum` ou `Twenty Twenty-Four`, ces fichiers PHP cèdent la place à des gabarits HTML déclarant des commentaires de blocs (`templates/*.html`) et des éléments réutilisables (`parts/*.html`).

La seconde couche est l'**API REST native** (`/wp-json/wp/v2/`), introduite dans le cœur pour permettre à l'éditeur Gutenberg (écrit en React) de communiquer de manière asynchrone avec la base de données, tout en ouvrant la voie à des usages *headless* (applications mobiles, front-ends JavaScript découplés ou pipelines automatisés de science des données).

### 2.6 Ordre d'exécution des crochets (*hooks*) et points de terminaison REST API

Une compréhension rigoureuse du séquencement des actions WordPress est indispensable pour diagnostiquer les erreurs d'extension ou de thème. Le tableau 2.2 bis récapitule les principaux crochets exécutés à chaque requête publique ainsi que les points de terminaison standards de l'API REST v2.

| Étape / Crochet (*Action*) | Moment d'exécution | Usage technique typique | Point REST API correspondant |
|---|---|---|---|
| `plugins_loaded` | Après chargement de toutes les extensions actives | Initialisation des traductions et dépendances entre extensions | — |
| `after_setup_theme` | Après lecture de `functions.php` du thème actif | Déclaration des menus (`register_nav_menus`), miniatures, support HTML5 | — |
| `init` | Une fois WordPress entièrement amorcé | Enregistrement des types de contenus personnalisés (`CPT`) et taxonomies | `/wp-json/wp/v2/types` |
| `rest_api_init` | À l'appel d'une route `/wp-json/` | Enregistrement de routes REST métier personnalisées | `/wp-json/wp/v2/posts`, `/pages` |
| `wp_enqueue_scripts` | Pendant le rendu de `wp_head()` en Front Office | Chargement ordonné des feuilles CSS et scripts JS sans doublons | — |
| `template_redirect` | Avant sélection finale du modèle HTML/PHP | Redirections 301/302, contrôle d'accès privé, gestion SEO | `/wp-json/wp/v2/categories` |
| `shutdown` | En fin d'exécution PHP | Journalisation asynchrone, nettoyage de caches temporaires | `/wp-json/wp/v2/users` (restreint) |

**Tableau 2.2 bis** — *Chronologie d'exécution des crochets WordPress et principaux points d'entrée REST API v2.*

Il convient de noter que l'exposition publique de `/wp-json/wp/v2/users` constitue une source fréquente d'énumération d'identifiants administrateurs (tels que `admin_sdia` si le site était mis en ligne) : en production, un durcissement applicatif ou un pare-feu WAF restreint cet accès aux seuls utilisateurs authentifiés.

### 2.7 Impact de l'option `autoload` et gouvernance des performances SQL

Dans la table `tp5wp_options`, une colonne booléenne `autoload` (valeur `yes` ou `on` selon les versions récentes) détermine les réglages chargés systématiquement en mémoire PHP à **chaque** requête HTTP via la fonction `wp_load_alloptions()`. Tant que la taille totale de ces options autoloadées reste inférieure à quelques centaines de kilo-octets (cas d'une installation récente comme celle du TP5), l'impact est négligeable. En revanche, l'installation puis la désinstallation désordonnée d'extensions tierces qui laissent des données transitoires (*transients*) ou des configurations orphelines en `autoload = yes` provoque une dégradation progressive du temps de réponse serveur (*Time To First Byte*, TTFB) et une consommation mémoire excessive.

Un audit périodique des performances SQL d'une instance WordPress repose donc sur la surveillance régulière du volume autoloadé, la suppression des révisions excessives dans `tp5wp_posts`, le nettoyage des commentaires indésirables et la vérification des index sur les colonnes `post_type`, `post_status` et `post_date`.

## Chapitre 3 — Environnement de développement et prérequis

Le déploiement d'un CMS dynamique en local exige une pile logicielle reproduisant le comportement d'un serveur d'hébergement web tout en isolant l'environnement des risques d'exposition sur Internet. Dans le cadre du TP5, la suite intégrée **XAMPP** (Cross-Platform, Apache, MariaDB, PHP, Perl) a été utilisée sur un poste Windows 10 (`DESKTOP-HN7JN88`). Le tableau 2.3 récapitule les versions logicielles effectivement vérifiées lors de l'audit du 18 décembre 2026.

| Composant technique | Version / Valeur vérifiée | Rôle dans l'environnement TP5 |
|---|---|---|
| Poste hôte | `DESKTOP-HN7JN88` | Station Windows 10 locale de développement et d'audit |
| Suite serveur locale | XAMPP (`C:\xampp`) | Orchestration locale d'Apache et de MariaDB |
| Serveur HTTP | Apache **2.4.71** | Traitement des requêtes HTTP locales (port 80) et réécriture d'URL |
| Interpréteur serveur | PHP **8.3.37** | Exécution du cœur WordPress, du thème et des extensions |
| SGBDR | MariaDB **10.11.19** | Stockage relationnel de la base `wordpress_sdia` |
| Noyau CMS | WordPress **7.2** | Plateforme de publication web auditée |
| Automatisation des tests | Node.js **22.23.1**, npm **11.18.0**, Playwright **1.66.1** | Pilote automatisé des captures PNG d'audit |
| Navigateur vérifié | Microsoft Edge | Navigation authentifiée et captures d'écran de l'administration |

**Tableau 2.3** — *Spécifications vérifiées de l'environnement technique du TP5 WordPress (audit du 18 décembre 2026).*

Il convient de souligner la modernité de la pile observée : **PHP 8.3.37** apporte des gains substantiels de performance (compilation JIT améliorée, typage strict) par rapport aux anciennes branches PHP 7.x, mais impose aussi une vigilance accrue sur la compatibilité des extensions et thèmes anciens susceptibles de déclencher des avertissements de dépréciation. De même, le recours à **Playwright 1.66.1** pilotant **Microsoft Edge** représente une pratique d'ingénierie qualité notable : il garantit des captures d'écran reproductibles à résolution fixe (1100 × 700 px) directement issues du rendu réel du navigateur, évitant les défauts de recadrage manuel.

## Chapitre 4 — Installation et configuration locale avec XAMPP

### 4.1 Photographie initiale : l'audit en lecture seule préalable

Une bonne pratique d'administration système consiste à inspecter l'état existant avant toute écriture en base de données ou modification de configuration. L'audit initial consigné dans `TP5_WORDPRESS/AUDIT_INITIAL.md` le 18 décembre 2026 a établi un diagnostic précis en lecture seule :

- Le répertoire `C:\xampp\htdocs\wordpress` existait déjà et contenait les fichiers du cœur WordPress, mais `wp-config.php` était **absent** (seul le modèle `wp-config-sample.php` était présent).
- Les requêtes HTTP vers `http://localhost/wordpress/` et `http://localhost/wordpress/wp-admin/` renvoyaient un code de redirection **HTTP 302** vers `/wp-admin/setup-config.php`, confirmant que le site n'avait pas encore été initialisé.
- Les processus XAMPP `httpd.exe` (Apache) et `mysqld.exe` (MariaDB) étaient actifs en mémoire.
- La base `wordpress_sdia` existait mais ne contenait qu'une table `test_table` à 0 ligne, sans schéma WordPress.
- Sur disque, les thèmes `twentytwentyfour`, `twentytwentyfive` et `twentytwentythree` étaient présents, ainsi que les extensions `akismet` et `hello.php`. Les dossiers **Wordfence** et **WPForms** étaient déjà absents sur disque.
- Les anciens fichiers `.docx` présents dans `documentation/` avant révision contenaient en réalité du texte Markdown brut et ne constituaient pas de véritables archives Open XML valides.

### 4.2 Sauvegarde préalable et procédure d'initialisation autorisée

Conformément au principe de réversibilité des opérations système, aucune initialisation n'a été déclenchée avant l'obtention d'une autorisation explicite et la réalisation d'une sauvegarde complète des fichiers WordPress et de la base de données. Cette sauvegarde est référencée dans les documents sources sous le chemin local :

`C:\Users\Abde\wordpress-capture-automation\pre-install-wordpress-20261218-095802`

Par ailleurs, une sauvegarde documentaire antérieure à la mise à jour des rapports a été conservée dans `pre-edit-backup-2026-12-18`. L'installation proprement dite a ensuite été exécutée via l'assistant de configuration WordPress en renseignant les paramètres de connexion à `wordpress_sdia`, en imposant le préfixe isolé **`tp5wp_`**, en attribuant le titre **Culture Digitale SDIA**, en créant le compte administrateur `admin_sdia` (doté d'un mot de passe généré aléatoirement et isolé dans un fichier privé à droits restreints) et en désactivant l'indexation par les moteurs de recherche (`blog_public = 0`).

### 4.3 Vérification post-installation

À l'issue de l'initialisation, les contrôles HTTP ont confirmé le basculement du comportement du serveur :

- La racine publique `http://localhost/wordpress/` renvoie désormais **HTTP 200 OK** et affiche la page d'accueil active de WordPress.
- Une requête non authentifiée vers `/wp-admin/` est correctement redirigée vers l'écran de connexion `wp-login.php`, attestant le fonctionnement du contrôle d'accès par session et cookies sécurisés.
- L'accès authentifié dans Microsoft Edge permet de charger le tableau de bord complet de l'administration (`admin_sdia`).

On note toutefois un écart important par rapport au guide `TP5-Guide-WordPress.md`, qui proposait le nom de dossier `clubinfo` et le titre *Club Informatique — Département d'informatique*. Le projet réel a retenu le répertoire `wordpress` et le titre académique **Culture Digitale SDIA**.

## Chapitre 5 — Configuration de la base de données MySQL/MariaDB

### 5.1 Choix du SGBDR et gestion de l'encodage

Bien que la documentation pédagogique emploie fréquemment le terme générique « MySQL », la version installée par XAMPP 3.3.x et vérifiée lors de l'audit est **MariaDB 10.11.19**, fourche open source hautement compatible avec MySQL et dotée du moteur transactionnel **InnoDB**. L'interclassement (*collation*) recommandé par le guide WordPress est **`utf8mb4_unicode_ci`**, indispensable pour stocker sans troncature l'intégralité du jeu de caractères Unicode (accents français, ligatures typographiques, caractères arabes éventuels et symboles mathématiques ou graphiques).

### 5.2 Isolement par préfixe de tables et préservation des données existantes

L'une des décisions techniques les plus pertinentes relevées lors de l'audit TP5 est l'adoption du préfixe personnalisé **`tp5wp_`** en remplacement du préfixe par défaut `wp_`. Cette précaution répond à deux objectifs :

1. **Coexistence sûre dans une base partagée :** la table préexistante `test_table` observée dans `wordpress_sdia` lors de l'audit initial a été intégralement préservée sans collision ni suppression.
2. **Hygiène sécuritaire élémentaire :** bien que le renommage du préfixe ne remplace jamais l'usage de requêtes préparées contre les injections SQL, il réduit l'efficacité des scripts automatisés aveugles ciblant systématiquement `wp_users` ou `wp_options`.

Il faut néanmoins rappeler qu'en environnement local XAMPP, l'utilisateur par défaut `root` sans mot de passe ne convient strictement qu'aux tests locaux isolés sur `127.0.0.1` / `localhost`. Tout déploiement sur un serveur exposé exigerait la création d'un utilisateur applicatif dédié disposant des seuls privilèges DML/DDL nécessaires sur `wordpress_sdia` (`SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE`, `ALTER`, `INDEX`, `DROP`), associé à un mot de passe robuste.

## Chapitre 6 — Découverte et analyse du tableau de bord

Une fois l'installation achevée, deux interfaces complémentaires coexistent : le **Front Office** (site public visité par les lecteurs) et le **Back Office** (tableau de bord d'administration accessible via `/wp-admin/`). Les captures réelles réalisées dans Microsoft Edge le 18 décembre 2026 illustrent fidèlement cet état de démarrage.

![Page d'accueil publique réelle de WordPress 7.2 — Culture Digitale SDIA (état de démarrage)](/TP5_WORDPRESS/documentation/captures/01_accueil.png)

L'examen attentif de la figure 2.1 (`01_accueil.png`, 1100 × 700 px, 22 003 octets) met immédiatement en évidence la réalité du site public à l'issue de l'audit : la barre d'administration noire supérieure confirme la session authentifiée de `admin_sdia` et le titre **Culture Digitale SDIA**. L'en-tête affiche uniquement le lien vers la « Page d'exemple » à droite. Le corps central restitue l'article par défaut « Bonjour tout le monde ! » daté du 18 décembre 2026, classé dans « Non classé », accompagné du commentaire initial WordPress. Le pied de page sobre mentionne « Conçu avec WordPress » et des icônes génériques. Cette capture confirme objectivement que **le site vitrine éditorial complet n'a pas encore été publié sur l'instance XAMPP locale**.

![Tableau de bord d'administration WordPress 7.2 vérifié dans Microsoft Edge](/TP5_WORDPRESS/documentation/captures/02_tableau_de_bord.png)

La figure 2.2 (`02_tableau_de_bord.png`, 1100 × 700 px, 63 337 octets) documente l'espace d'administration principal. On y distingue nettement le menu latéral gauche complet réservé au rôle Administrateur (*Tableau de bord, Articles, Médias, Pages, Commentaires, Apparence, Extensions, Comptes, Outils, Réglages*), ainsi que les modules d'information centraux :

- Le widget **« D'un coup d'œil »** atteste formellement **1 publication publiée**, **1 page publiée**, **1 commentaire**, **WordPress 7.2 avec le thème Ipsum**, et l'alerte rouge **« Moteurs de recherche refusés »** (preuve visuelle directe de `blog_public=0`).
- Le widget **« Activité »** liste l'article « Bonjour tout le monde ! » publié le jour même à 10h02 et le commentaire de démonstration en attente de modération.
- Le widget **« Brouillon rapide »** offre un point d'entrée simplifié pour la rédaction de notes éditoriales sans ouvrir l'éditeur complet.
- L'en-tête inférieur droit confirme explicitement la mention **« Version 7.2 »**.

Ces deux captures constituent des preuves primaires irréfutables corroborant en tous points les conclusions écrites du rapport d'audit `RAPPORT_FINAL.md`.

## Chapitre 7 — Gestion des utilisateurs, des rôles et du contrôle d'accès (RBAC)

### 7.1 Principes théoriques du modèle RBAC dans WordPress

WordPress implémente un système natif de contrôle d'accès basé sur les rôles (*Role-Based Access Control*, RBAC), fondé sur l'attribution de **capacités atomiques** (*capabilities*) regroupées en six rôles standard hiérarchisés : *Super Administrateur* (multisite uniquement), *Administrateur*, *Éditeur*, *Auteur*, *Contributeur* et *Abonné*. Ce modèle respecte le **principe du moindre privilège** : chaque membre d'une équipe éditoriale universitaire ne doit disposer que des permissions strictement nécessaires à sa fonction, afin de limiter l'impact d'une erreur de manipulation ou d'une compromission de compte.

Le tableau 2.4 met en correspondance la matrice de permissions théorique attendue par le guide `TP5-Guide-WordPress.md` avec l'état réellement vérifié sur l'instance WordPress locale.

| Action / Capacité WordPress | Administrateur | Éditeur | Auteur | État constaté dans le TP5 |
|---|---|---|---|---|
| Accéder au tableau de bord (`read`) | Oui | Oui | Oui | Vérifié pour `admin_sdia` |
| Publier ses propres articles (`publish_posts`) | Oui | Oui | Oui | Vérifié pour `admin_sdia` |
| Modifier / supprimer l'article d'un tiers (`edit_others_posts`) | Oui | Oui | Non | Non testable (comptes tiers absents) |
| Créer / modifier des pages (`edit_pages`) | Oui | Oui | Non | Non testable (comptes tiers absents) |
| Gérer les catégories et étiquettes (`manage_categories`) | Oui | Oui | Non | Non testable (comptes tiers absents) |
| Modérer les commentaires (`moderate_comments`) | Oui | Oui | Non | Non testable (comptes tiers absents) |
| Installer / activer des thèmes et extensions (`install_plugins`) | Oui | Non | Non | Non testable (comptes tiers absents) |
| Gérer les comptes utilisateurs (`list_users`, `create_users`) | Oui | Non | Non | Non testable (comptes tiers absents) |

**Tableau 2.4** — *Matrice RBAC de WordPress comparée à l'état réellement testable lors de l'audit TP5.*

### 7.2 Constat réel sur l'instance locale

![Écran Comptes de WordPress 7.2 montrant l'unique utilisateur admin_sdia](/TP5_WORDPRESS/documentation/captures/11_utilisateurs.png)

La figure 2.3 (`11_utilisateurs.png`, 1100 × 700 px, 34 124 octets) établit de façon incontestable qu'un **unique compte** est présent sur l'installation locale : **`admin_sdia`**, associé au rôle *Administrateur/administratrice*, auteur de l'unique article publié (compteur « 1 » dans la colonne *Articles*) et lié à une adresse e-mail configurée (volontairement non reproduite en clair dans le texte par souci de confidentialité). **Aucun compte Éditeur ni Auteur** n'est créé dans la base WordPress locale, ce qui empêche toute capture ou validation expérimentale du refus d'accès aux menus *Extensions* ou *Apparence* pour un compte restreint.

Il convient de noter que le script de finalisation présent dans le dépôt (`TP5_WORDPRESS/tools/finalize_wordpress.php`, ultérieurement retiré après migration applicative) prévoyait la création de deux comptes pédagogiques (`editeur_sdia` et `auteur_sdia` sous le domaine réservé `.example`), mais ce script n'a pas été exécuté sur l'instance auditée le 18 décembre 2026.

## Chapitre 8 — Création, édition et organisation des pages

### 8.1 Distinction architecturale entre Pages et Articles

Dans WordPress, bien que les pages (`post_type = 'page'`) et les articles (`post_type = 'post'`) partagent la même table `tp5wp_posts`, leurs fonctions éditoriales diffèrent radicalement. Les **pages** représentent des contenus pérennes, structurants et hiérarchisables (une page peut posséder une page parente afin de former une arborescence d'URL), indépendants de l'ordre chronologique et généralement exempts de catégories ou d'étiquettes. Elles constituent l'ossature institutionnelle d'un site vitrine : *Accueil*, *À propos*, *Formations*, *Galerie* et *Contact*. Les **articles**, à l'inverse, forment un flux chronologique d'actualités ou d'analyses classées par taxonomies.

### 8.2 État constaté dans l'éditeur Gutenberg

![Liste réelle des pages dans WordPress 7.2 — deux pages de démarrage uniquement](/TP5_WORDPRESS/documentation/captures/03_pages_wordpress.png)

La figure 2.4 (`03_pages_wordpress.png`, 1100 × 700 px, 37 056 octets) confirme que l'instance locale ne contient que **deux pages par défaut** :
- **« Page d'exemple »**, au statut **Publiée**, rédigée par `admin_sdia` le 18 décembre 2026.
- **« Politique de confidentialité »**, au statut **Brouillon**, générée automatiquement par l'installateur WordPress pour accompagner la mise en conformité RGPD.

![Édition de la Page d'exemple dans l'éditeur de blocs Gutenberg de WordPress 7.2](/TP5_WORDPRESS/documentation/captures/04_edition_page.png)

La figure 2.5 (`04_edition_page.png`, 1100 × 700 px, 74 214 octets) illustre l'environnement d'édition par blocs **Gutenberg** ouvert sur la « Page d'exemple ». Le panneau latéral droit d'inspection révèle des métadonnées précises : **182 mots**, temps de lecture estimé **1 minute**, état **Publié**, date **18 décembre 2026 à 10 h 02 CET**, identifiant d'URL (slug) **`page-d-exemple`**, auteur `admin_sdia`, modèle `Pages`, et commentaires restreints aux seuls pings. Ce panneau démontre l'ergonomie modulaire de Gutenberg, mais confirme également l'absence des cinq pages dédiées exigées par le guide (*Accueil*, *À propos*, *Formations*, *Contact*, *Galerie*).

### 8.3 Spécifications éditoriales prévues dans le dépôt

À titre de référence documentaire (et non comme contenu publié sur XAMPP), il est utile de distinguer deux sources de textes préparatoires présentes dans le dépôt : d'une part l'Annexe A du guide `TP5-Guide-WordPress.md` (centrée sur le *Club Informatique*), et d'autre part les contenus éditoriaux plus développés rédigés dans `finalize_wordpress.php` pour le portail **Culture Digitale SDIA** (6 pages : *Accueil*, *À propos*, *Formations numériques*, *Actualités & analyses*, *Galerie numérique*, *Contact*, intégrant un espace réservé `[wpforms id=""]`). Ces contenus sont exploités dans la version Node.js/EJS migrée du dépôt, mais demeurent **non publiés dans la base XAMPP** telle qu'auditée.

## Chapitre 9 — Création et gestion des articles

Les articles constituent le moteur dynamique d'une publication éditoriale. Ils permettent d'organiser une veille scientifique, de publier des analyses critiques sur l'économie numérique, d'associer une image mise en avant (*featured image*), d'intégrer des liens internes et externes vérifiables (tels que la CNIL, l'OCDE, l'UNESCO ou le RGPD) et de favoriser l'interaction par commentaires modérés.

![Liste réelle des articles publiés dans WordPress 7.2 — article de démarrage uniquement](/TP5_WORDPRESS/documentation/captures/05_articles.png)

La figure 2.6 (`05_articles.png`, 1100 × 700 px, 35 593 octets) montre la liste réelle des articles sur l'instance auditée : **un seul article publié**, l'article d'initialisation **« Bonjour tout le monde ! »**, attribué à `admin_sdia`, rattaché à la catégorie « Non classé » et comportant le commentaire par défaut. **Les trois articles thématiques demandés par le guide** (*Économie de l'attention : quand notre temps vaut de l'or*, *Capitalisme de surveillance : l'utilisateur est-il le produit ?* et *Débat : faut-il rémunérer nos données personnelles ?*) ainsi que les cinq articles thématiques préparés dans le script de finalisation du dépôt (*IA et transformation des organisations*, *Économie numérique et plateformes*, *Économie de l'attention et algorithmes*, *Big Data et Data Science*, *Cybersécurité et protection des données*) **ne sont pas présents dans la base locale auditée**.

Du point de vue de la culture numérique (Sujet 5), cette distinction est essentielle : un site éditorial vide ou limité à « Bonjour tout le monde ! » ne permet ni d'expérimenter le maillage interne hypertexte, ni de vérifier l'attribution des métadonnées SEO, ni de valider la lisibilité typographique d'un article long sur différents écrans.


## Chapitre 10 — Gestion des catégories, des étiquettes et de la navigation

### 10.1 Taxonomies hiérarchiques et non hiérarchiques

WordPress structure la découvrabilité des articles grâce à deux taxonomies natives stockées dans le triplet `tp5wp_terms` / `tp5wp_term_taxonomy` / `tp5wp_term_relationships`. Les **catégories** constituent une taxonomie **hiérarchique** obligatoire (tout article non affecté bascule automatiquement dans la catégorie par défaut *Non classé*) : elles définissent les grands axes thématiques du site, à la manière des chapitres d'un ouvrage. Les **étiquettes** (*tags*) forment à l'inverse une taxonomie **non hiérarchique** transversale, utile pour regrouper des notions précises (*attention*, *RGPD*, *GAFAM*, *cybersécurité*) indépendamment de leur catégorie principale.

![Écran réel des catégories dans WordPress 7.2 — seule la catégorie « Non classé » existe](/TP5_WORDPRESS/documentation/captures/06_categories.png)

La figure 2.7 (`06_categories.png`, 1100 × 700 px, 55 590 octets) confirme que seule la catégorie par défaut **« Non classé »** (slug `non-classe`, compteur « 1 ») existe sur l'instance WordPress auditée. Aucune étiquette thématique n'a été constatée. Un renommage de cette catégorie par défaut ou la création de catégories thématiques (*Intelligence artificielle*, *Économie numérique*, *Attention et société*, *Data Science*, *Cybersécurité*, *Culture numérique*) demeure donc nécessaire avant toute mise en ligne.

### 10.2 Éditeur de navigation par blocs et incompatibilité de `nav-menus.php`

L'un des enseignements techniques les plus révélateurs du TP5 concerne l'évolution des menus dans WordPress 7.2. Historiquement, les menus étaient gérés via l'écran classique **`Apparence → Menus`** (`nav-menus.php`). Or, avec l'adoption d'un thème bloc (*Full Site Editing*) tel que **`ipsum`**, cet écran historique n'est plus déclaré dans la structure de navigation du thème et retourne une erreur lorsqu'on tente d'y accéder directement. La gestion moderne des menus repose désormais sur des objets de type **`wp_navigation`** manipulés via l'éditeur de site.

![Éditeur réel de navigation par blocs dans WordPress 7.2 — objet « Principal » sans liens](/TP5_WORDPRESS/documentation/captures/07_menus.png)

La figure 2.8 (`07_menus.png`, 1100 × 700 px, 23 123 octets) documente l'interface réelle accessible lors de l'audit : la base contient deux objets `wp_navigation` publiés intitulés **« Principal »**, mais l'écran de modification visible est dépourvu d'entrées de menu configurées vers les pages institutionnelles. Ce constat illustre concrètement un écart fréquent entre les guides pédagogiques rédigés autour d'anciens thèmes classiques et les versions les plus récentes de WordPress.

## Chapitre 11 — Personnalisation du thème et rendu responsive

### 11.1 Thèmes installés et thème actif constaté

Le système de thèmes WordPress découple strictement la logique métier et les données de leur habillage graphique. Un thème **classique** repose sur des fichiers PHP (`header.php`, `front-page.php`, `single.php`, `page.php`, `archive.php`, `footer.php`, `functions.php`), tandis qu'un thème **bloc** moderne exploite un fichier `theme.json` définissant la palette chromatique, la typographie et les espacements globaux.

![Écran Apparence → Thèmes de WordPress 7.2 : thème Ipsum actif et trois thèmes par défaut installés](/TP5_WORDPRESS/documentation/captures/12_apparence.png)

La figure 2.9 (`12_apparence.png`, 1100 × 700 px, 74 967 octets) révèle la présence de **quatre thèmes installés** sur l'instance locale :
- **`Ipsum`** — **thème actuellement actif** (encadré bleu « Activé : Ipsum » avec bouton « Personnaliser »).
- **`Twenty Twenty-Five`** — installé, non actif.
- **`Twenty Twenty-Four`** — installé, non actif (thème recommandé dans le guide `TP5-Guide-WordPress.md`).
- **`Twenty Twenty-Three`** — installé, non actif.

Par souci d'exactitude, il faut noter que l'audit initial `AUDIT_INITIAL.md` mentionnait seulement les dossiers `twentytwentyfour`, `twentytwentyfive` et `twentytwentythree` sur disque ; le thème `ipsum` apparaît actif après initialisation et dans les captures de l'administration, ce qui explique à la fois l'aspect visuel minimaliste de `01_accueil.png` et l'absence de `nav-menus.php`.

### 11.2 Captures mobiles complémentaires d'un prototype de thème personnalisé

Outre les dix captures desktop (1100 × 700 px) formellement recensées dans `TP5_WORDPRESS/documentation/CAPTURES_INVENTAIRE.md`, le dossier `documentation/captures/` contient **deux captures mobiles additionnelles** (`13_accueil_mobile.png`, 563 × 9566 px, 870 798 octets ; et `14_menu_mobile.png`, 585 × 1266 px, 39 556 octets) correspondant au prototype de thème éditorial sur mesure **Culture Digitale SDIA** (dont le code source figurait dans `TP5_WORDPRESS/theme/` avant sa migration vers Express + EJS dans le présent dépôt).

![Capture mobile du prototype de thème Culture Digitale SDIA (563 × 9566 px) révélant un débordement horizontal](/TP5_WORDPRESS/documentation/captures/13_accueil_mobile.png)

L'inspection visuelle de la figure 2.10 (`13_accueil_mobile.png`) constitue une analyse qualité instructive : elle montre l'identité éditoriale riche du prototype (*« Le numérique se comprend. Il se construit. »*, section *La démarche*, quatre cartes *Domaines d'exploration*, panneau *Apprendre en pratique* et cartes d'articles), **mais révèle également un défaut de conception responsive** : les sections sombres (hero et panneau d'apprentissage) ainsi que le titre principal débordent horizontalement à droite de la zone visible de la capture, traduisant une contrainte de largeur CSS (`min-width` ou élément interne non borné) à corriger avant toute mise en production mobile.

![Capture du menu mobile déplié du prototype de thème Culture Digitale SDIA (585 × 1266 px)](/TP5_WORDPRESS/documentation/captures/14_menu_mobile.png)

À l'inverse, la figure 2.11 (`14_menu_mobile.png`) atteste le bon fonctionnement du tiroir de navigation mobile piloté par JavaScript (`site.js`, bascule `aria-expanded` et classe `is-open`) : les six entrées prévues (*Accueil*, *À propos*, *Formations*, *Actualités*, *Galerie*, *Contact*) et le bouton *Nous contacter* s'affichent verticalement avec une zone tactile confortable et une hiérarchie visuelle claire. Il importe toutefois de répéter que ces deux captures mobiles reflètent le **prototype de thème personnalisé**, et **non** l'instance WordPress 7.2 active sous `ipsum`.

### 11.3 Audit CSS responsive du prototype *Culture Digitale SDIA*

L'inspection du fichier `site.css` (1 593 lignes d'origine, copiées dans `public/assets/css/site.css` lors de la migration Node.js) permet d'expliquer techniquement les forces et la faiblesse observée sur `13_accueil_mobile.png`. Le tableau 2.4 bis synthétise les points de rupture (*media queries*) déclarés.

| Point de rupture CSS | Adaptations structurelles programmées | Observation / risque responsive |
|---|---|---|
| Bureau (`> 980 px`) | Grille hero 2 colonnes (`1.05fr / 0.95fr`), domaines 4 colonnes, articles 3 colonnes, largeur max `1180 px` | Rendu équilibré et hiérarchie typographique claire (`DM Sans` / `Manrope`) |
| Tablette (`≤ 980 px`) | Navigation resserrée, grille domaines bascule à **2 colonnes**, bordures latérales réajustées | Transition fluide sans rupture sémantique |
| Mobile (`≤ 760 px`) | Bouton hamburger visible (44 × 44 px), menu `.site-nav` plein écran, grilles 1 colonne, padding réduit | **Débordement horizontal** visible sur `13_accueil_mobile.png` causé par la largeur minimale de `.hero h1` / `.learning-art__ring` ou d'un conteneur non borné |
| Accessibilité mouvement | `@media (prefers-reduced-motion: reduce)` neutralise animations et transitions | Bonne pratique d'accessibilité numérique |

**Tableau 2.4 bis** — *Audit technique des points de rupture CSS du prototype de thème Culture Digitale SDIA.*

La correction recommandée consiste à appliquer `overflow-x: clip` sur `.hero`, `.learning-panel` et `body`, à réduire le corps de `.hero h1` sur petits écrans (`clamp(30px, 8vw, 44px)`) et à vérifier via Playwright la condition automatisée `document.documentElement.scrollWidth <= window.innerWidth` à 375 px de large.

## Chapitre 12 — Extensions et fonctionnalités

### 12.1 Architecture des extensions WordPress

Les extensions (*plugins*) constituent le mécanisme privilégié pour enrichir WordPress de nouvelles fonctionnalités métier sans altérer ni le cœur ni le thème graphique. Une extension bien conçue déclare un en-tête de métadonnées dans son fichier PHP principal, s'enregistre sur les crochets du cycle de vie (`register_activation_hook`, `add_action`, `add_filter`), crée si nécessaire ses propres tables ou options, et nettoie ses artefacts lors de sa désinstallation (`uninstall.php`). En revanche, l'empilement excessif d'extensions non maintenues représente le premier vecteur de vulnérabilités et de ralentissements dans l'écosystème WordPress.

### 12.2 État constaté : extensions présentes et absences critiques

![Écran réel Extensions installées dans WordPress 7.2 — aucune extension active](/TP5_WORDPRESS/documentation/captures/08_extensions.png)

La figure 2.12 (`08_extensions.png`, 1100 × 700 px, 53 384 octets) démontre formellement la situation des extensions sur l'instance auditée :

| Extension | Version observée | Éditeur | État constaté | Observations |
|---|---|---|---|---|
| **Akismet Anti-spam: Spam Protection** | 5.7.2 | Automattic | **Installée — Inactive** | Filtrage anti-spam (nécessite une clé API externe pour être activée) |
| **Hello Dolly** | 1.7.2 | Matt Mullenweg | **Installée — Inactive** | Extension de démonstration sans utilité métier (à supprimer en production) |
| **WPForms Lite** | — | — | **Absente** | Formulaire de contact réel impossible à vérifier ; capture `09_wpforms.png` manquante |
| **Wordfence Security** | — | — | **Absente** | Pare-feu WAF et scanner de malware non vérifiables ; capture `10_wordfence.png` manquante |

**Tableau 2.5** — *Inventaire vérifié des extensions WordPress dans le TP5 (audit du 18 décembre 2026).*

L'absence simultanée de **WPForms Lite** et de **Wordfence Security** a deux conséquences directes : d'une part, la fonctionnalité de formulaire de contact exigée par le guide n'est pas opérationnelle sur l'instance XAMPP (elle l'est en revanche dans le portail migré Express + EJS grâce à la route `POST /contact`) ; d'autre part, aucune posture de sécurité applicative par pare-feu WAF ne peut être revendiquée sur WordPress local.

## Chapitre 13 — Gestion des médias et optimisation visuelle

La gestion des médias influence directement la **performance perçue** (temps de chargement, *Largest Contentful Paint*), l'**accessibilité numérique** (normes WCAG 2.1 via les textes alternatifs `alt`) et le **référencement naturel** (SEO des images). Dans WordPress, tout fichier téléversé via la médiathèque est stocké dans `wp-content/uploads/AAAA/MM/`, génère plusieurs tailles dérivées (`thumbnail`, `medium`, `large`, `medium_large`) et crée un enregistrement `attachment` dans `tp5wp_posts` accompagné de ses métadonnées `_wp_attachment_image_alt`.

Bien que la médiathèque de l'instance XAMPP locale ne comporte aucun média téléversé lors de l'audit, le dépôt contient **six photographies thématiques** au format JPEG dans `TP5_WORDPRESS/assets/images/` (issues d'Unsplash selon les crédits documentés dans `finalize_wordpress.php` et copiées dans `public/images/` lors de la migration applicative), récapitulées dans le tableau 2.6.

| Fichier image | Poids réel sur disque | Conformité au seuil guide (< 200 Ko) | Rôle thématique documenté |
|---|---:|---|---|
| `attention-reseaux.jpg` | 156 Ko (158 979 B) | **Conforme** | Article *Économie de l'attention* et galerie |
| `data-science.jpg` | 164 Ko (166 988 B) | **Conforme** | Article *Big Data et Data Science* et galerie |
| `economie-numerique.jpg` | 169 Ko (172 386 B) | **Conforme** | Article *Économie numérique* et galerie |
| `apprentissage-numerique.jpg` | 202 Ko (205 974 B) | **Légèrement au-dessus (+2 Ko)** | Visuel d'accueil (*hero*) et galerie |
| `cybersecurite.jpg` | 242 Ko (247 391 B) | **Au-dessus (+42 Ko)** | Article *Cybersécurité* et galerie |
| `intelligence-artificielle.jpg` | 318 Ko (325 164 B) | **Au-dessus (+118 Ko)** | Article *Intelligence artificielle* et galerie |

**Tableau 2.6** — *Analyse quantitative des six images thématiques présentes dans le dépôt TP5 au regard de la cible de compression (< 200 Ko).*

Cette mesure précise révèle que si trois images respectent déjà l'objectif de poids inférieur à 200 Ko fixé par le guide `TP5-Guide-WordPress.md`, trois autres mériteraient une recompression supplémentaire (idéalement conversion au format moderne **WebP** ou **AVIF**) afin d'optimiser les temps de chargement en situation réelle de réseau mobile.

## Chapitre 14 — Configuration système et sécurité

La sécurisation d'une instance WordPress repose sur une approche de **défense en profondeur** couvrant cinq couches : le système/serveur web, PHP/MariaDB, le noyau WordPress, les thèmes/extensions et les pratiques humaines. Le tableau 2.7 évalue l'état sécuritaire réel constaté sur l'installation TP5.

| Mesure de sécurité | État réel constaté (TP5) | Analyse et recommandation |
|---|---|---|
| Confidentialité des moteurs (`blog_public`) | **`0` (désactivé)** — vérifié | Pertinent pour un site local de démonstration afin d'éviter toute indexation involontaire |
| Isolement du préfixe SQL | **`tp5wp_`** — vérifié | Bonne hygiène pour isoler la table préexistante `test_table` |
| Protection des secrets administrateur | **Isolés dans `private/`** | Aucun mot de passe en clair dans les rapports Markdown ou DOCX |
| Sauvegarde préalable complète | **Présente** (`pre-install-wordpress-20261218-095802`) | Préalable indispensable à toute reprise après incident |
| Structure des permaliens | `/index.php/%year%/%monthnum%/%day%/%postname%/` | Contient `index.php` (réécriture Apache `.htaccess` non finalisée vers `/%postname%/`) |
| Pare-feu applicatif (Wordfence) | **Absent** | Aucune protection WAF ni détection d'intrusion testable |
| Compte unique / moindre privilège | **1 seul Administrateur** | Risque limité en local, mais aucun compte éditorial restreint pour la rédaction courante |
| Extensions inutilisées | **Hello Dolly** et **Akismet** inactifs | Recommandation : supprimer Hello Dolly pour réduire la surface d'attaque |
| Protocole HTTPS / TLS | **Non configuré (HTTP local)** | Obligatoire en production via certificat Let's Encrypt |

**Tableau 2.7** — *Audit de la posture de configuration et de sécurité de l'instance locale TP5 WordPress.*

Comme le rappelle le cadre **NIST Cybersecurity Framework 2.0** (gouverner, identifier, protéger, détecter, répondre, rétablir), la sécurité d'un CMS ne consiste pas à afficher un badge d'extension mais à maintenir un cycle discipliné de sauvegardes testées, de mises à jour contrôlées, de gestion stricte des accès et de réduction des composants actifs superflus.

### 14.2 Cartographie des menaces OWASP Top 10 et stratégie de sauvegarde 3-2-1

Appliqué à un portail WordPress universitaire, le référentiel **OWASP Top 10** éclaire les risques prioritaires à maîtriser lors d'un passage du poste local XAMPP vers un serveur institutionnel exposé :

| Menace OWASP | Manifestation typique sur WordPress | Contre-mesure recommandée |
|---|---|---|
| A01 — Contrôle d'accès défaillant | Compte éditorial élevé à tort en Administrateur ; route REST exposée | Appliquer le RBAC strict (`Éditeur` / `Auteur`), restreindre `/wp-json/wp/v2/users` |
| A02 — Défaillances cryptographiques | Trafic HTTP en clair, clés *salts* par défaut | HTTPS TLS 1.3 obligatoire, `FORCE_SSL_ADMIN`, rotation des clés `wp-config.php` |
| A03 — Injections (SQL, XSS) | Concaténation SQL dans une extension tierce ; sortie non échappée | Utiliser `$wpdb->prepare()`, `esc_html()`, `esc_url()`, `wp_kses_post()` |
| A05 — Mauvaise configuration | `WP_DEBUG = true` en production, listage de répertoires, `Hello Dolly` | Désactiver l'édition de fichiers (`DISALLOW_FILE_EDIT`), supprimer extensions inutiles |
| A06 — Composants vulnérables | Thèmes/plugins obsolètes ou piratés | Mises à jour planifiées après sauvegarde, sources officielles uniquement |
| A07 — Échecs d'identification | Attaque par force brute sur `/wp-login.php` ou `xmlrpc.php` | Mots de passe uniques longs, MFA, limitation de débit (WAF / Wordfence) |

**Tableau 2.7 bis** — *Application des risques majeurs OWASP Top 10 à la sécurisation d'une instance WordPress.*

En complément de la sauvegarde ponctuelle déjà réalisée dans le TP5 (`pre-install-wordpress-20261218-095802`), une exploitation durable applique la **règle 3-2-1** : conserver **3 copies** des données (base SQL + `wp-content/`), sur **2 supports distincts** (serveur de production + stockage hors ligne/cloud chiffré), dont **1 copie hors site**, assortie d'un **test trimestriel de restauration réelle** sur environnement isolé.

### 14.3 Extrait de durcissement `.htaccess` recommandé (production Apache)

```apache
# Désactiver le listage de répertoires et protéger wp-config.php
Options -Indexes
<Files wp-config.php>
    Require all denied
</Files>
# Bloquer l'exécution PHP dans wp-content/uploads/
<Directory "/var/www/html/wp-content/uploads">
    <FilesMatch "\.php$">
        Require all denied
    </FilesMatch>
</Directory>
```

## Chapitre 15 — Tests fonctionnels, audit des captures et validation du site

La validation du TP5 a combiné des tests réseau automatisés (codes HTTP), des vérifications en base de données en lecture seule, une navigation authentifiée sous Microsoft Edge et le contrôle binaire individuel des captures d'écran PNG via signature et dimensions.

| Critère de test | Méthode de vérification | Résultat constaté | Statut |
|---|---|---|---|
| Réponse du site public | Requête HTTP vers `http://localhost/wordpress/` | HTTP 200 OK, page WordPress affichée | **Validé** |
| Protection d'accès admin | Requête non authentifiée vers `/wp-admin/` | Redirection HTTP 302 vers `wp-login.php` | **Validé** |
| Connexion administrateur | Authentification `admin_sdia` dans Edge | Tableau de bord accessible | **Validé** |
| Intégrité PNG desktop (10) | Décodage image, signature PNG, taille `1100 × 700` | 10/10 fichiers conformes et lisibles | **Validé** |
| Intégrité DOCX rapport/fiche TP5 | Contrôle structure archive ZIP/XML Word 2007+ | `rapport_TP5.docx` et `fiche_configuration.docx` valides | **Validé** |
| Écran classique `nav-menus.php` | Accès sous le thème actif `ipsum` | Erreur d'incompatibilité (thème bloc) | **Échec connu** |
| Test des 3 rôles (Admin/Éditeur/Auteur) | Connexions croisées | Impossible : 1 seul compte présent | **Non vérifié** |
| Formulaire WPForms & capture 09 | Soumission d'un message réel | Impossible : extension absente | **Non réalisé** |
| Sécurité Wordfence & capture 10 | Contrôle du pare-feu / scan | Impossible : extension absente | **Non réalisé** |
| Contenus dédiés (5 pages, 3 articles) | Inspection WordPress et captures 03/05 | Contenus de démarrage uniquement | **Non réalisé** |

**Tableau 2.8** — *Synthèse de la campagne de tests et de validation du TP5 WordPress.*

Le bilan global des captures du dossier `TP5_WORDPRESS/documentation/captures/` s'établit donc à **10/12 captures attendues valides** (selon `CAPTURES_INVENTAIRE.md`), auxquelles s'ajoutent **2 captures mobiles valides mais issues du prototype de thème sur mesure** (`13_accueil_mobile.png` et `14_menu_mobile.png`), portant le total physique du répertoire à **12 fichiers PNG**. Aucune capture factice n'a été générée pour masquer l'absence de WPForms ou de Wordfence.

## Chapitre 16 — Difficultés rencontrées, anomalies documentaires et solutions

Le déroulement du TP5 a mis en évidence cinq difficultés techniques et méthodologiques majeures, toutes documentées avec précision dans les journaux d'audit :

1. **Absence initiale de `wp-config.php` :** lors du premier audit, WordPress renvoyait une redirection 302 vers `setup-config.php`. *Solution adoptée :* demande d'autorisation explicite, sauvegarde intégrale préalable (`pre-install-wordpress-20261218-095802`), puis initialisation contrôlée avec le préfixe isolé `tp5wp_`.
2. **Incompatibilité de l'écran classique `nav-menus.php` avec le thème `ipsum` :** l'interface de menus historiques échoue car `ipsum` est un thème bloc (*Full Site Editing*). *Solution documentée :* bascule vers l'éditeur de navigation par blocs (`wp_navigation`) pour la capture 07, en documentant explicitement la limitation.
3. **Absence des extensions WPForms Lite et Wordfence :** ces deux extensions n'étant pas présentes sur disque (absence de téléchargement ou de déploiement préalable), leurs interfaces et fonctionnalités n'ont pas pu être testées. *Décision rigoureuse :* ne pas simuler de fausses captures et conserver un statut **INCOMPLET**.
4. **Faux fichiers `.docx` initiaux :** l'audit initial avait détecté que les fichiers `.docx` fournis avant révision contenaient en réalité du texte Markdown brut au lieu d'archives Office Open XML. *Solution appliquée :* sauvegarde des originaux dans `pre-edit-backup-2026-12-18` et regénération de véritables archives Microsoft Word 2007+ (`rapport_TP5.docx` et `fiche_configuration.docx`), vérifiées ensuite via `file`.
5. **Débordement horizontal mobile du prototype personnalisé :** visible sur `13_accueil_mobile.png`, ce défaut CSS concerne les sections sombres (`hero` et `learning-panel`). *Recommandation corrective :* ajouter `overflow-x: clip` sur les conteneurs de section et réviser les dimensions `min-width` et positions absolues des éléments décoratifs à largeur ≤ 480 px.

## Chapitre 17 — Bilan technique, documentaire et pédagogique du TP5

Au terme de cette analyse exhaustive, le **TP5 WordPress** présente un bilan nuancé mais exemplaire sur le plan de la rigueur d'audit. Techniquement, le socle serveur Windows/XAMPP (Apache 2.4.71, PHP 8.3.37, MariaDB 10.11.19) et l'installation **WordPress 7.2** (*Culture Digitale SDIA*) fonctionnent de manière vérifiée : l'accès public renvoie HTTP 200, l'administration est opérationnelle sous `admin_sdia`, l'indexation est désactivée, le préfixe SQL `tp5wp_` isole proprement les tables et dix captures desktop PNG valides (plus deux captures mobiles du prototype) attestent chaque observation.

En revanche, au regard des exigences fonctionnelles du cahier des charges `TP5-Guide-WordPress.md`, la remise doit impérativement conserver la mention **INCOMPLET**, car les cinq pages dédiées, les trois articles thématiques, les rôles Éditeur et Auteur, les extensions WPForms Lite et Wordfence ainsi que l'activation du thème Twenty Twenty-Four n'ont pas été finalisés sur l'instance XAMPP locale. Sur le plan pédagogique, ce travail démontre qu'un audit technique honnête, adossé à des preuves reproductibles, possède une valeur académique infiniment supérieure à un rapport fictif masquant les étapes inachevées.


<!-- PAGE_BREAK -->

# PARTIE III — TP6 : CRÉATION D'UNE BOUTIQUE E-COMMERCE AVEC PRESTASHOP

> **Avertissement méthodologique majeur (TP6).** L'audit intégral du dossier `TP6_PRESTASHOP/` met au jour une **contradiction documentaire critique** qu'il est indispensable de signaler dès l'ouverture de cette partie :
> - Le fichier `TP6_PRESTASHOP/documentation/rapport_TP6.md` demandé par les consignes **n'existe pas** sous ce nom ; le fichier `rapport_TP6.docx` (53 Ko) est en réalité un **texte Markdown UTF-8 portant l'extension `.docx`**, et non une archive Microsoft Word valide.
> - Les textes `FINAL_SUMMARY.md` et `rapport_TP6.docx` (Markdown) décrivent un scénario achevé (« 17/17 tests réussis », 10 produits, 3 clients, 2 commandes, modules actifs).
> - **À l'inverse**, `TP6_PRESTASHOP/documentation/fiche_configuration.md` déclare explicitement : **« Installation PrestaShop : NON RÉALISÉE »** (téléchargement bloqué par restrictions réseau, 0 produit créé, 0 client créé, 0 module installé, 0 capture d'écran présente dans le dépôt).
> - Par conséquent, conformément à la règle d'intégrité scientifique absolue, **aucune manipulation PrestaShop n'est présentée ici comme réalisée ou testée**. Chaque chapitre expose de façon approfondie l'ingénierie et la théorie de PrestaShop 8, confrontées aux **spécifications prévues** (*SDIA Tech Store* / *TechCampus*) et à leur **statut réel non vérifié**.

## Chapitre 1 — Introduction au commerce électronique et aux plateformes numériques

Le commerce électronique (*e-commerce*) désigne l'ensemble des transactions commerciales — présentation de catalogues, négociation tarifaire, contractualisation, paiement et suivi logistique — exécutées par voie électronique sur un réseau de télécommunications, principalement le World Wide Web. Au-delà de la simple numérisation d'un point de vente physique, le e-commerce s'inscrit pleinement dans la dynamique de l'économie numérique étudiée dans le Sujet 5 : il réorganise les intermédiaires de marché (*disintermediation* et *reintermediation*), abaisse les coûts de recherche d'information, favorise les économies d'échelle et introduit une concurrence mondiale sur les prix et l'expérience utilisateur.

On distingue traditionnellement plusieurs modèles relationnels de commerce électronique : le **B2C** (*Business to Consumer*, vente directe aux particuliers — modèle illustré par une boutique étudiante comme *SDIA Tech Store* ou *TechCampus*), le **B2B** (*Business to Business*, vente entre professionnels avec tarifs dégressifs et facturation HT), le **C2C** (*Consumer to Consumer*, plateformes entre particuliers) et le modèle de **place de marché** (*marketplace*), qui coordonne plusieurs vendeurs tiers moyennant commission. Comme le souligne le cadre conceptuel de l'économie des plateformes, une boutique en ligne indépendante déployée sur un CMS open source offre au marchand une maîtrise supérieure de ses données clients et de sa relation commerciale, contrairement à une dépendance totale envers les règles de classement et les frais d'une grande place de marché.

Toutefois, un projet e-commerce impose un niveau d'exigence technique, juridique et sécuritaire nettement supérieur à celui d'un site vitrine éditorial : exactitude des calculs HT/TTC et des arrondis monétaires, intégrité transactionnelle des stocks face aux paniers simultanés, confidentialité des données personnelles et des adresses de livraison, conformité des mentions légales, traçabilité des factures et protection contre la fraude au paiement.

## Chapitre 2 — Présentation générale de PrestaShop

Créé en 2007 en France, **PrestaShop** est une solution open source de création et d'administration de boutiques en ligne distribuée sous licence libre **Open Software License (OSL 3.0)** pour le noyau (avec la licence Academic Free License **AFL 3.0** pour de nombreux modules et thèmes). Adopté notamment en Europe francophone, en Méditerranée et en Amérique latine par des centaines de milliers de PME et d'acteurs spécialisés, PrestaShop se positionne dans le segment intermédiaire entre les extensions marchandes légères (telles que WooCommerce greffé sur WordPress) et les plateformes d'entreprise lourdes à fort coût d'infrastructure (telles que Magento / Adobe Commerce).

Son modèle économique repose sur une stratégie dite **open core / marketplace** : le logiciel de base est librement téléchargeable et exécutable sur un hébergement PHP/MariaDB maîtrisé par le commerçant, tandis que l'écosystème commercial (*PrestaShop Addons*) monétise des thèmes graphiques, des connecteurs de paiement (Stripe, PayPal, CMI au Maroc), des intégrations transporteurs, des outils ERP et des offres d'hébergement clé en main. Cette structure illustre directement le Sujet 5 sur les modèles économiques des plateformes logicielles : la gratuité du socle technique favorise l'adoption et les effets de réseau entre développeurs et marchands, tandis que la valeur monétaire se concentre sur les services complémentaires, l'intégration et la maintenance.

Dans sa branche **8.x** ciblée par les documents du TP6, PrestaShop marque une étape majeure de modernisation technique : sortie de l'ancien héritage PHP procédural, abandon progressif des composants obsolètes, compatibilité améliorée avec PHP 8.x (avec réserves documentées ci-dessous concernant PHP 8.3), découplage plus net de l'interface d'administration et renforcement de la sécurité des sessions et des mots de passe.

## Chapitre 3 — Architecture technique de PrestaShop 8

### 3.1 Architecture hybride Legacy / Symfony

L'architecture interne de PrestaShop 8 est qualifiée d'**hybride** : elle assure la transition progressive entre son cœur historique MVC sur mesure (classes `ObjectModel`, contrôleurs *Front* et *Admin*, moteur de gabarits **Smarty**) et le framework PHP moderne **Symfony** (injection de dépendances, routage déclaratif YAML/annotations, ORM **Doctrine**, moteur de gabarits **Twig**, formulaires typés et commandes console).

| Couche architecturale | Composant historique (*Legacy*) | Composant moderne (*Symfony*) | Rôle dans PrestaShop 8 |
|---|---|---|---|
| Routage & Contrôleurs | `FrontController`, `AdminController`, `Dispatcher` | Contrôleurs Symfony (`src/PrestaShopBundle/Controller`) | Réception des requêtes HTTP, autorisations, orchestration métier |
| Accès aux données | `Db::getInstance()`, classes `ObjectModel` | **Doctrine ORM / DBAL**, entités et repositories | Persistance transactionnelle dans MariaDB (`ps_*`) |
| Présentation (Vues) | **Smarty** (`themes/classic/templates/*.tpl`) | **Twig** (`src/PrestaShopBundle/Resources/views/`) | Rendu HTML du Front Office (Smarty) et des pages migrées du Back Office (Twig) |
| Extensibilité | **Hooks** (`display*`, `action*`) et *overrides* | Services Symfony, *Command/Query Bus* (CQRS), hooks | Personnalisation modulaire sans altérer le cœur |
| Performances & Cache | Compilation Smarty, cache classe | `var/cache/prod/` et `var/cache/dev/` | Mise en cache du conteneur Symfony et des gabarits |

**Tableau 3.1** — *Architecture hybride Legacy/Symfony de PrestaShop 8 et répartition des responsabilités.*

Le patron **CQRS** (*Command Query Responsibility Segregation*) progressivement introduit dans PrestaShop 8 sépare les opérations de lecture (*Queries*) des opérations modifiant l'état métier (*Commands*), facilitant la testabilité unitaire, l'évolution de l'API interne et la stabilité des mises à jour.

### 3.2 Schéma relationnel métier (`ps_*`)

À la différence de WordPress qui stocke articles, pages, médias et menus dans une table unique `posts`, PrestaShop adopte un **schéma relationnel fortement normalisé** comprenant plus de deux cents tables préfixées par défaut par `ps_`. Ce découpage métier explicite garantit l'intégrité référentielle, la performance des requêtes de filtrage sur de vastes catalogues et la séparation stricte entre données multilingues (`_lang`), multiboutiques (`_shop`) et invariants transactionnels :

| Famille de tables (`ps_*`) | Tables représentatives | Rôle métier et contraintes |
|---|---|---|
| Catalogue & Produits | `ps_product`, `ps_product_lang`, `ps_product_shop`, `ps_product_attribute`, `ps_specific_price` | Définition produit, textes traduits, prix par boutique, déclinaisons et promotions |
| Catégories & Taxonomie | `ps_category`, `ps_category_lang`, `ps_category_product` | Arborescence marchande via représentation intervallaire (`nleft`, `nright`) |
| Stocks | `ps_stock_available`, `ps_stock_mvt` | Quantités disponibles par produit/déclinaison et journal des mouvements |
| Clients & Groupes | `ps_customer`, `ps_group`, `ps_customer_group`, `ps_address` | Comptes acheteurs, groupes tarifaires (*Étudiants*), adresses de livraison/facturation |
| Commandes & Facturation | `ps_cart`, `ps_orders`, `ps_order_detail`, `ps_order_history`, `ps_order_invoice` | Panier temporaire, commande figée, lignes facturées, historique d'états et factures PDF |
| Paiements & Taxes | `ps_order_payment`, `ps_tax`, `ps_tax_rule`, `ps_currency` | Règlements enregistrés, règles de TVA par zone et devises (`MAD`) |
| Sécurité & Modules | `ps_employee`, `ps_profile`, `ps_access`, `ps_module`, `ps_hook` | Comptes Back Office, droits RBAC par onglet, modules enregistrés sur les hooks |

**Tableau 3.2** — *Organisation normalisée du schéma relationnel PrestaShop (`ps_*`).*

### 3.3 Système de hooks et mécanisme d'override

Comme WordPress, PrestaShop encourage l'extension par **modules** greffés sur des points d'ancrage nommés **hooks**. Les hooks d'affichage (`displayHeader`, `displayFooter`, `displayProductAdditionalInfo`, `displayPaymentReturn`) injectent du contenu HTML dans des zones précises du thème *Classic*, tandis que les hooks d'action (`actionOrderStatusUpdate`, `actionValidateOrder`, `actionCartSave`) déclenchent des traitements métier asynchrones ou synchrones (décrémentation de stock, envoi d'e-mail, génération de facture). PrestaShop propose également un mécanisme historique d'*override* permettant de surcharger une classe du cœur dans `override/classes/` ; son usage est toutefois déconseillé au profit des services et hooks Symfony, afin d'éviter les conflits entre modules lors des mises à jour.

### 3.4 Arborescence système de référence et catalogue des hooks clés

Comprendre la structure physique d'une installation PrestaShop 8 facilite le diagnostic d'erreurs, la gestion du cache et les sauvegardes sélectives (tableau 3.2 bis).

| Répertoire PrestaShop 8 | Rôle architectural | Remarque d'exploitation / sécurité |
|---|---|---|
| `app/` | Configuration Symfony (`config/`, `AppKernel.php`), traductions | Ne pas exposer directement en HTTP |
| `classes/` | Classes métier historiques (`ObjectModel`, `Cart`, `Order`, `Product`) | Cœur Legacy — **ne jamais modifier directement** |
| `controllers/` | Contrôleurs `front/` et `admin/` historiques | Routés par `Dispatcher` |
| `src/Core/` & `src/PrestaShopBundle/` | Cœur moderne Symfony (CQRS, Doctrine, Twig, formulaires) | Socle de la migration architecturale PrestaShop 8 |
| `modules/` | Modules natifs (`ps_*`, `gsitemap`) et tiers | Vecteur fréquent de vulnérabilités si non maintenus |
| `themes/classic/` | Gabarits Smarty (`*.tpl`), CSS Bootstrap 4, JS et assets | Ne pas altérer sans thème enfant ou sauvegarde |
| `img/` | Images produits, catégories, marques et miniatures régénérées | Volumineux ; à inclure dans les sauvegardes médias |
| `override/` | Surcharges locales de classes/contrôleurs | À éviter au profit des hooks et services Symfony |
| `var/cache/` & `var/logs/` | Cache compilé Symfony/Smarty (`prod`/`dev`) et journaux | Purgeable sans perte métier après mise à jour |
| `install/` | Assistant d'installation initial | **À supprimer impérativement** après déploiement |
| `admin/` | Interface Back Office | **À renommer** en chemin aléatoire privé |

**Tableau 3.2 bis** — *Organisation des principaux répertoires d'une installation PrestaShop 8.x.*

| Hook PrestaShop | Type | Moment / zone de déclenchement | Usage typique en boutique |
|---|---|---|---|
| `displayHeader` | Affichage | Balise `<head>` du Front Office | Chargement CSS/JS, balises meta SEO, scripts analytiques |
| `displayNavFullWidth` | Affichage | Bandeau supérieur / navigation | Liens compte, devise, recherche, sélecteur de langue |
| `displayProductAdditionalInfo` | Affichage | Fiche produit (sous le bouton d'achat) | Réassurance, badges livraison, disponibilité |
| `displayFooter` | Affichage | Pied de page du thème *Classic* | Inscription newsletter (`ps_emailsubscription`), liens légaux |
| `displayPaymentReturn` | Affichage | Page de confirmation post-commande | Instructions de virement (`ps_wirepayment`) ou COD |
| `actionCartSave` | Action | Modification du panier (`ps_cart`) | Recalcul de règles panier, logs analytiques |
| `actionValidateOrder` | Action | Conversion panier → commande (`ps_orders`) | Décrémentation de stock, e-mail, facturation |
| `actionOrderStatusUpdate` | Action | Transition dans `ps_order_history` | Envoi de facture PDF, notification d'expédition |

**Tableau 3.2 ter** — *Catalogue synthétique des hooks d'affichage et d'action fondamentaux dans PrestaShop 8.*

## Chapitre 4 — Installation et environnement technique

### 4.1 Analyse critique de l'environnement annoncé

Les fichiers du dossier `TP6_PRESTASHOP/` présentent un environnement local Windows sous XAMPP 3.3.0, synthétisé et confronté à celui réellement vérifié dans TP5 dans le tableau 3.3.

| Composant | Valeur documentée TP6 (`fiche_configuration.md`) | Valeur vérifiée TP5 (18/12/2026) | Observation d'audit |
|---|---|---|---|
| Système | Windows 10/11 | Windows 10 (`DESKTOP-HN7JN88`) | Cohérent |
| Suite locale | XAMPP 3.3.0 (`C:\xampp`) | XAMPP (`C:\xampp`) | Cohérent |
| Serveur Apache | **2.4.58** (`README.md`, `fiche_configuration.md`) | **2.4.71** (en-tête HTTP vérifié) | Divergence mineure à vérifier |
| PHP | **8.3.37** | **8.3.37** | Attention : compatibilité PrestaShop 8.0 vs PHP 8.3 |
| MariaDB | **10.11.19** | **10.11.19** | Cohérent |
| phpMyAdmin | **5.2.2** | Non précisé | Cohérent avec la suite XAMPP récente |
| Base de données | `sdia_tech_store_db` (`utf8mb4_general_ci`) | `wordpress_sdia` | Annoncée créée le 17/12/2026 (non vérifiée par capture) |
| Archive PrestaShop | **PrestaShop 8.0** | — | **Non installée** (téléchargement bloqué) |

**Tableau 3.3** — *Confrontation de l'environnement documenté TP6 et de l'environnement vérifié TP5.*

Deux observations d'ingénierie méritent une attention particulière :
1. **Incompatibilité potentielle PrestaShop 8.0 / PHP 8.3 :** officiellement, la branche PrestaShop 8.0 supporte PHP 7.2.5 à 8.1 ; la prise en charge de PHP 8.2/8.3 n'arrive que sur des versions ultérieures (PrestaShop 8.1+ / 8.2+). Tenter d'installer PrestaShop 8.0 sur **PHP 8.3.37** expose à des erreurs fatales ou avertissements de dépréciation dans le conteneur Symfony ou Smarty.
2. **Blocage du téléchargement et état réel :** `TP6_PRESTASHOP/documentation/fiche_configuration.md` consigne explicitement que le téléchargement de l'archive depuis `prestashop.com` a échoué en raison de restrictions réseau, et que **l'installation via l'assistant web n'a pas été exécutée**. Le dossier `C:\xampp\htdocs\sdia-tech-store\` n'aurait contenu qu'une extraction manuelle partielle, sans installation complète ni preuve visuelle.

### 4.2 Prérequis PHP et procédure d'installation de référence (6 étapes)

Pour déployer correctement PrestaShop en local, le guide `TP6-Guide-PrestaShop.md` rappelle les extensions PHP indispensables à activer dans `C:\xampp\php\php.ini` (en supprimant le `;` de commentaire puis en redémarrant Apache) :

- `extension=curl` : communications HTTP sortantes (mises à jour, modules, taux de change) ;
- `extension=gd` : génération et redimensionnement automatique des miniatures produits (remplace l'ancien nom `gd2` sous PHP 8+) ;
- `extension=intl` : internationalisation, formatage monétaire (`MAD`) et dates localisées ;
- `extension=zip` : décompression des archives de modules et thèmes ;
- `extension=openssl` : chiffrement, jetons de sécurité et communications TLS ;
- `extension=pdo_mysql` : pilote PDO d'accès à MariaDB ;
- `extension=dom` et `mbstring` : analyse XML/HTML et gestion multioctets UTF-8.

Une fois la base créée (`sdia_tech_store_db`, interclassement `utf8mb4_general_ci`) et l'archive complète extraite dans `htdocs\sdia-tech-store\`, l'assistant d'installation PrestaShop suit six étapes normalisées : (1) choix de la langue (`Français`), (2) acceptation de la licence, (3) vérification de compatibilité système, (4) renseignements de la boutique et du compte administrateur, (5) configuration de la connexion MariaDB (hôte `localhost`, préfixe `ps_`), puis (6) création du schéma SQL, des données initiales et des traductions. Deux mesures de sécurisation immédiates sont exigées dès la fin de l'assistant : la **suppression du dossier `/install/`** (sans laquelle PrestaShop bloque volontairement l'accès au Back Office) et le **renommage du dossier `/admin/`** en une chaîne aléatoire non devinable.

### 4.3 Matrice de compatibilité PHP et grille de dépannage XAMPP

Le décalage fréquent entre les versions PHP embarquées par les dernières distributions XAMPP (PHP 8.3) et les prérequis historiques de PrestaShop constitue la principale source d'échec lors d'un TP local (tableau 3.3 bis).

| Branche PrestaShop | Versions PHP officiellement supportées | Compatibilité avec PHP 8.3.37 (XAMPP observé) | Recommandation pour le TP6 |
|---|---|---|---|
| PrestaShop 8.0.x | PHP 7.2.5 à **8.1** | **Non supportée** (erreurs fatales / dépréciations) | À éviter sur XAMPP PHP 8.3 |
| PrestaShop 8.1.x | PHP 7.2.5 à **8.1** (compatibilité partielle 8.2) | **Risque élevé** | Préférer PHP 8.1 |
| PrestaShop **8.2.x** | PHP 8.1 à **8.3** (selon correctifs mineurs 8.2.1+) | **Supportée / recommandée** | Cible privilégiée pour ce poste |

**Tableau 3.3 bis** — *Compatibilité entre les branches PrestaShop 8.x et la version PHP 8.3.37 constatée sous XAMPP.*

En environnement Windows local, les incidents d'installation récurrents et leurs remédiations vérifiées sont les suivants : blocage du port 80 par IIS/Skype (diagnostic `netstat -ano | findstr :80`, bascule sur `Listen 8080` dans `httpd.conf`), mémoire insuffisante lors de l'installation Symfony (`memory_limit = 256M`, `max_execution_time = 300`), page blanche après mise à jour de module (suppression du cache dans `var/cache/prod/`), ou miniatures produits absentes après déplacement de dossier (régénération via *Apparence → Images*).

## Chapitre 5 — Configuration initiale et localisation

La configuration initiale conditionne la cohérence linguistique, monétaire et réglementaire de la boutique. Pour le contexte marocain retenu par le Master SDIA (Meknès), les paramètres spécifiés dans les documents du TP6 sont les suivants :

- **Langue par défaut :** Français (`fr-FR`), avec chargement du pack de localisation Maroc.
- **Devise par défaut :** Dirham marocain (**`MAD`**, code ISO 4217), symbole `د.م.` ou `MAD` selon le formatage retenu. (On relève au passage une coquille dans `TP6-Guide-PrestaShop.md` ligne 44, qui écrit « Dirigent marocain » au lieu de « Dirham marocain ».)
- **Fuseau horaire :** `Africa/Casablanca` (heure légale du Maroc ; `README.md` mentionne alternativement `Europe/Paris`).
- **URLs simplifiées (permaliens) :** activation de la réécriture Apache `mod_rewrite` afin de transformer des URLs techniques `?id_product=3` en adresses sémantiques `/claviers/clavier-mechanic-pro`, favorables au référencement naturel et à la lisibilité humaine.

L'examen documentaire met également en lumière deux incohérences d'identification non corrigées dans les sources :
1. **Nom de la boutique :** le guide initial `TP6-Guide-PrestaShop.md` propose **`TechCampus`** (`techcampus_db`), tandis que le dossier `TP6_PRESTASHOP/` emploie **`SDIA Tech Store`** (`sdia_tech_store_db`).
2. **Adresse électronique fictive :** `TP6_PRESTASHOP/README.md` et `rapport_TP6.docx` mentionnent `sdia.tech.store@univ-mls.dz` (extension nationale algérienne `.dz`), alors que l'Université Moulay Ismaïl de Meknès se situe au **Maroc** (domaine institutionnel `.ac.ma` / `.ma`).

*Statut vérifié :* selon `fiche_configuration.md` section 3, **aucun de ces paramètres (langue, devise, permaliens, compte admin) n'a été configuré sur une instance réelle**.

## Chapitre 6 — Découverte et ergonomie du Back Office

Le Back Office de PrestaShop s'organise autour d'un menu latéral structuré en trois grands blocs fonctionnels qui reflètent l'architecture opérationnelle d'un commerçant :

1. **Vendre (*Sell*) :** regroupement des activités commerciales quotidiennes — *Commandes* (suivi, factures, bons de livraison, avoirs), *Catalogue* (produits, catégories, suivi, attributs et caractéristiques, marques et fournisseurs, fichiers, réductions), *Clients* (comptes, adresses, paniers) et *Service client* (messages, retours produits).
2. **Personnaliser (*Improve*) :** gestion de l'extensibilité et de l'identité — *Modules* (gestionnaire, catalogue), *Apparence* (Thème & Logo, pages CMS, positions, images), *Livraison* (transporteurs, préférences), *Paiement* (modes, préférences) et *International* (localisation, zones géographiques, taxes, traductions).
3. **Configurer (*Configure*) :** administration système — *Paramètres de la boutique* (général, commandes, produits, clients, trafic et SEO, recherche, magasins) et *Paramètres avancés* (informations, performances/cache, administration, e-mail SMTP, équipe, bases de données, journaux de logs, Webservice REST).

Comparée à celle de WordPress, l'interface d'administration PrestaShop est sensiblement plus dense : elle reflète la richesse intrinsèque des processus métier d'un progiciel commercial, mais exige une courbe d'apprentissage plus longue pour un débutant. *Statut vérifié :* aucune capture d'écran réelle du Back Office PrestaShop n'existe dans le dépôt.

## Chapitre 7 — Gestion des produits, déclinaisons et promotions

Le catalogue représente le cœur sémantique d'une boutique en ligne. Dans PrestaShop, chaque fiche produit regroupe des informations d'identification (nom, référence unique SKU, code EAN-13 optionnel), des descriptions courte et détaillée (optimisées pour le SEO), des associations de catégories, des tarifs HT/TTC avec règles de prix spécifiques (promotions temporaires, prix barré ou remise par groupe), des quantités en stock, des caractéristiques techniques figées (poids, matière, processeur) et des **déclinaisons** (*combinations*) générées à partir d'attributs variables (couleur, taille, capacité).

Le tableau 3.4 synthétise les **dix produits fictifs spécifiés** dans `TP6_PRESTASHOP/README.md` et `fiche_configuration.md` pour le scénario *SDIA Tech Store* (distincts des 10 produits d'exemple *TechCampus* figurant dans le guide initial). *Conformément à l'audit factuel, aucun de ces dix produits n'a été créé dans une base PrestaShop vérifiée.*

| # | Nom spécifié | Catégorie spécifiée | Prix (MAD) | Stock prévu | Référence (SKU) | Particularité documentée |
|---:|---|---|---:|---:|---|---|
| 1 | PC Gaming Atlas | Ordinateurs | 4 599 | 15 | `ATL-PC-GAMING` | Promo -10 % annoncée (barré 5 099 MAD) |
| 2 | PC Bureau Pro | Ordinateurs | 3 299 | 20 | `PC-BUR-PRO` | Standard |
| 3 | Clavier Mechanic Pro | Claviers et souris | 499 | 30 | `KB-MEC-PRO` | Déclinaisons couleur (Noir, Bleu, Rouge) |
| 4 | Souris Gaming Storm* | Claviers et souris | 299 | 45 | `MS-STORM-GAMING` | Orthographié « Sourise » dans les sources |
| 5 | Souris Bureautique Basic* | Claviers et souris | 129 | 100 | `MS-BAS-BASIC` | Orthographié « Sourise » dans les sources |
| 6 | SSD 1 To NVMe | Stockage | 899 | 25 | `SSD-1TB-NVME` | Standard |
| 7 | Clé USB 64 Go | Stockage | 89 | 200 | `KB-USB-64GO` | Standard |
| 8 | Processeur i7-13700 | Composants | 2 499 | 12 | `PRO-I7-13700` | Standard |
| 9 | Carte Graphique RTX 3060 | Composants | 3 299 | 8 | `GPU-RTX3060` | Promo -15 % annoncée (barré 3 799 MAD) |
| 10 | Coque iPhone 15 | Accessoires mobiles | 149 | 80 | `COQ-iP15` | Standard |

**Tableau 3.4** — *Spécification des dix produits fictifs du scénario SDIA Tech Store (non créés — état réel non installé).*

On relève une incohérence arithmétique mineure sur les prix barrés annoncés : pour le *PC Gaming Atlas*, passer de 5 099 MAD à 4 599 MAD représente une remise réelle de **-9,81 %** (et non -10,00 % exact) ; pour la *RTX 3060*, passer de 3 799 MAD à 3 299 MAD correspond à **-13,16 %** (et non -15,00 % exact). Ce type de contrôle numérique illustre l'importance d'une saisie rigoureuse des règles `ps_specific_price` directement en pourcentage ou en montant de réduction afin de laisser le moteur de prix calculer automatiquement la valeur affichée.

### 7.2 Comparaison entre les deux catalogues spécifiés (*SDIA Tech Store* vs *TechCampus*)

L'analyse croisée des sources du dépôt révèle que le guide pédagogique `TP6-Guide-PrestaShop.md` proposait un catalogue d'accessoires universitaires sous la marque **TechCampus**, tandis que le dossier `TP6_PRESTASHOP/` a reformulé l'exercice autour d'un catalogue informatique et composants nommé **SDIA Tech Store** (tableau 3.4 bis).

| Dimension de comparaison | Guide initial (`TechCampus`) | Dossier projet (`SDIA Tech Store`) | Conséquence pour le TP6 |
|---|---|---|---|
| Base de données prévue | `techcampus_db` | `sdia_tech_store_db` | Deux noms divergents à harmoniser |
| Nombre de catégories racines | **4** (*Périphériques*, *Stockage & Charge*, *Textile & Goodies*, *Éclairage bureau*) | **6** (*Ordinateurs*, *Accessoires informatiques*, *Claviers et souris*, *Composants*, *Stockage*, *Accessoires mobiles*) | Taxonomie plus large dans *SDIA Tech Store* |
| Nombre de produits spécifiés | 10 produits universitaires (accessoires et goodies) | 10 produits matériels informatiques (89 à 4 599 MAD) | Panier moyen beaucoup plus élevé dans *SDIA Tech Store* |
| Produit à déclinaisons | Mentionné en consigne générale | *Clavier Mechanic Pro* (Noir, Bleu, Rouge) | Couleur non ventilée par SKU dans les sources |
| État d'exécution vérifié | Non installé (guide seul) | **Non installé** (`fiche_configuration.md`) | Aucune fiche créée dans MariaDB |

**Tableau 3.4 bis** — *Confrontation des deux spécifications de catalogue présentes dans le dépôt TP6.*

## Chapitre 8 — Organisation des catégories et taxonomie marchande

Une taxonomie marchande claire réduit la charge cognitive de l'acheteur et structure le maillage interne SEO (fil d'Ariane, URLs hiérarchiques, navigation à facettes). Techniquement, PrestaShop modélise l'arborescence des catégories par la méthode des **ensembles imbriqués** (*Nested Sets*, colonnes `nleft` et `nright` dans `ps_category`), qui rend très rapide la récupération d'une sous-arborescence complète en une seule requête SQL au prix d'une mise à jour des bornes lors des déplacements de nœuds.

Les deux ensembles documentaires TP6 proposent des arborescences distinctes :
- **Scénario *SDIA Tech Store* (`README.md`)** : 6 catégories principales sous la racine — *Ordinateurs* (PC de bureau, Ordinateurs portables), *Accessoires informatiques* (Hubs et adaptateurs, Câbles et connectiques), *Claviers et souris* (Claviers mécaniques, Souris gaming, Souris bureautique), *Composants* (Processeurs, Cartes graphiques, Mémoire RAM), *Stockage* (Disques SSD, Disques durs HDD, Clés USB) et *Accessoires mobiles* (Coques et étuis, Chargeurs et câbles, Protections d'écran).
- **Guide initial *TechCampus* (`TP6-Guide-PrestaShop.md`)** : 4 catégories principales — *Périphériques* (Claviers, Souris, Audio), *Stockage & Charge*, *Textile & Goodies* et *Éclairage bureau*.

*Statut vérifié :* aucune catégorie ni sous-catégorie n'a été créée dans une base PrestaShop vérifiée.

### 8.2 Représentation hiérarchique et fonctionnement interne *Nested Sets*

Les deux arborescences documentées peuvent être représentées sous forme hiérarchique comparative afin de visualiser la profondeur de navigation (deux niveaux sous la racine *Accueil* dans *SDIA Tech Store*) :

```text
Arborescence spécifiée — SDIA Tech Store (README.md) [NON CRÉÉE]
Accueil (id_category = 2, nleft = 1, nright = 46)
├── Ordinateurs
│   ├── PC de bureau
│   └── Ordinateurs portables
├── Accessoires informatiques
│   ├── Hubs et adaptateurs
│   └── Câbles et connectiques
├── Claviers et souris
│   ├── Claviers mécaniques
│   ├── Souris gaming
│   └── Souris bureautique
├── Composants
│   ├── Processeurs
│   ├── Cartes graphiques
│   └── Mémoire RAM
├── Stockage
│   ├── Disques SSD
│   ├── Disques durs HDD
│   └── Clés USB
└── Accessoires mobiles
    ├── Coques et étuis
    ├── Chargeurs et câbles
    └── Protections d'écran

Arborescence du guide — TechCampus (TP6-Guide-PrestaShop.md) [NON CRÉÉE]
Accueil
├── Périphériques (Claviers, Souris, Audio)
├── Stockage & Charge
├── Textile & Goodies
└── Éclairage bureau
```

Dans la représentation en **ensembles imbriqués** (*Nested Sets*) utilisée par `ps_category`, chaque nœud reçoit deux bornes entières `nleft` et `nright` issues d'un parcours en profondeur de l'arbre. Cette modélisation offre des propriétés SQL remarquables, résumées dans le tableau 3.4 ter.

| Opération sur l'arbre de catégories | Requête / principe Nested Sets (`nleft`, `nright`) | Avantage / limite technique |
|---|---|---|
| Récupérer tous les descendants d'un nœud $C$ | `WHERE nleft > C.nleft AND nright < C.nright` | Une seule requête SQL sans récursivité |
| Calculer le nombre de descendants directs et indirects | `(nright - nleft - 1) / 2` | Calcul arithmétique instantané $O(1)$ |
| Construire le fil d'Ariane vers la racine | `WHERE nleft <= C.nleft AND nright >= C.nright ORDER BY nleft` | Indispensable pour le SEO et les URLs |
| Insérer ou déplacer une catégorie | Décalage des bornes `nleft`/`nright` des nœuds suivants | Écriture plus coûteuse ; justifie la stabilité des catégories |

**Tableau 3.4 ter** — *Propriétés algorithmiques de la représentation Nested Sets utilisée par PrestaShop dans `ps_category`.*

## Chapitre 9 — Gestion des marques et fournisseurs

PrestaShop distingue nativement deux entités organisationnelles complémentaires souvent confondues : les **marques** (*manufacturers*), destinées à l'orientation client en Front Office (filtrage par fabricant, pages marques SEO, réassurance commerciale), et les **fournisseurs** (*suppliers*), destinés aux opérations internes d'approvisionnement (références d'achat, prix de gros HT, délais de réassort).

Dans les descriptions des produits spécifiés pour *SDIA Tech Store*, plusieurs noms de marques figurent à titre indicatif (*Atlas*, *Mechanic*, *Storm*, *Basic*, *StockMax*, *DataFast*, *Intel*, *NVIDIA*, *iDefense*), sans qu'aucune fiche marque ni fiche fournisseur n'ait été créée ou documentée dans les tables `ps_manufacturer` / `ps_supplier`. La gestion des marques et fournisseurs est donc **non documentée et non vérifiée** dans le TP6.

## Chapitre 10 — Gestion des clients, groupes et segmentation tarifaire

L'un des atouts majeurs de PrestaShop réside dans la gestion native des **groupes de clients** (`ps_group`). Par défaut, tout visiteur appartient à l'un des trois groupes système : *Visiteur* (non connecté), *Invité* (commande sans compte) ou *Client* (compte enregistré). Le marchand peut créer des groupes supplémentaires dotés de règles tarifaires globales (pourcentage de remise), de modes d'affichage de prix (HT pour des clients B2B, TTC pour le B2C), de restrictions de visibilité de catégories et de méthodes de paiement autorisées.

Le scénario *SDIA Tech Store* prévoit trois clients fictifs répartis entre deux groupes, avec création d'un groupe **« Étudiants »** bénéficiant d'une **réduction globale de -10 %** (tableau 3.5).

| Client fictif spécifié | E-mail fictif | Groupe spécifié | Remise globale prévue | Statut réel vérifié |
|---|---|---|---|---|
| Yassine Amrani | `yassine@sdia.local` | Client standard | 0 % | **Non créé** |
| Fatima Zahra Benali | `fatima@sdia.local` | **Étudiants** | **-10 %** | **Non créé** |
| Omar Idrissi | `omar@sdia.local` | **Étudiants** | **-10 %** | **Non créé** |

**Tableau 3.5** — *Clients fictifs et segmentation tarifaire spécifiés dans le TP6 (état réel non créé).*

D'un point de vue technique, il convient de corriger une imprécision figurant dans `FINAL_SUMMARY.md` et `rapport_TP6.docx` (section 13, défi n°5) : lorsqu'une remise globale est définie sur le **groupe** dans `Clients → Groupes` (onglet *Prix*), PrestaShop l'applique automatiquement à l'ensemble du catalogue pour les membres connectés de ce groupe sans qu'il soit nécessaire de cocher un prix spécifique produit par produit — ce dernier mécanisme (`ps_specific_price`) servant uniquement à créer des **exceptions tarifaires** ou promotions ciblées. Cette distinction entre règle globale de groupe et prix spécifique produit constitue un point clé de la gouvernance tarifaire e-commerce.


## Chapitre 11 — Gestion des commandes et cycle de vie transactionnel

### 11.1 Orchestration d'une commande et machine à états

Dans PrestaShop, le passage d'un panier (`ps_cart`) à une commande confirmée (`ps_orders`) déclenche une transaction métier critique : figement des prix unitaires et des taux de taxe dans `ps_order_detail` (afin que les modifications futures du catalogue n'altèrent jamais l'historique comptable), copie des adresses de livraison et de facturation, création de l'entrée initiale dans `ps_order_history`, décrémentation de `ps_stock_available`, et génération des événements `actionValidateOrder`. Chaque commande évolue ensuite selon une **machine à états configurables** :

- *En attente de paiement* (virement bancaire ou paiement à la livraison) → *Paiement accepté* → *Préparation en cours* → *Expédiée* → *Livrée* (avec transitions alternatives vers *Annulée*, *Remboursée* ou *Erreur de paiement*).

À chaque changement d'état, PrestaShop peut déclencher l'envoi d'un e-mail transactionnel SMTP, la création de la **facture PDF** (numérotée séquentiellement pour conformité fiscale) et l'édition du **bon de livraison (BL) PDF** destiné à la préparation de colis.

### 11.2 Analyse critique des deux commandes spécifiées et erreur de calcul détectée

Le tableau 3.6 confronte les deux scénarios de commandes documentés dans `TP6_PRESTASHOP/README.md` et `fiche_configuration.md` aux **valeurs arithmétiques exactes** recalculées indépendamment.

| Commande | Client & Groupe | Articles spécifiés | Sous-total brut | Remise groupe (-10 %) | **Total exact recalculé** | Valeur erronée dans `fiche_configuration.md` | Paiement prévu |
|---|---|---|---:|---:|---:|---:|---|
| Commande 1 | Fatima (Étudiants) | Clavier Mechanic Pro (499 MAD) + SSD 1 To NVMe (899 MAD) | 1 398,00 MAD | -139,80 MAD | **1 258,20 MAD** | `449,10 MAD` (ne couvre que le clavier remisé !) | Paiement à la livraison |
| Commande 2 | Yassine (Standard) | PC Bureau Pro (3 299 MAD) | 3 299,00 MAD | 0,00 MAD | **3 299,00 MAD** | `3 299 MAD` (cohérent) | Virement bancaire |

**Tableau 3.6** — *Contrôle arithmétique des commandes de test spécifiées pour le TP6 PrestaShop (non exécutées).*

Ce contrôle révèle une **erreur factuelle manifeste** dans `TP6_PRESTASHOP/documentation/fiche_configuration.md` (ligne 105) : le total affiché pour la commande 1 (`449,10 MAD`) correspond exactement à `499 × 0,90`, c'est-à-dire au seul *Clavier Mechanic Pro* remisé à -10 %, **en omettant totalement le SSD 1 To NVMe (899 MAD)**. Le total exact attendu pour les deux produits avec remise étudiant est de **`1 258,20 MAD` hors frais de livraison** (ou `1 258,20 + port` si des frais de transport sont activés). *Rappel de statut :* aucune commande, facture PDF ni bon de livraison n'a été réellement généré.

### 11.3 Machine à états `ps_order_state` et décomposition fiscale HT/TVA/TTC

Le tableau 3.6 bis présente le cycle standard des états de commande natifs PrestaShop (`ps_order_state`) et les effets métier automatisés (décrémentation de stock, facturation, e-mail transactionnel).

| État PrestaShop (`ps_order_state`) | Déclencheur usuel | Facture PDF générée ? | Impact stock | E-mail client |
|---|---|---|---|---|
| En attente de virement bancaire | Commande via `ps_wirepayment` | Non | Réservé / déduit | Oui (coordonnées bancaires) |
| En attente de paiement à la livraison | Commande via `ps_cashondelivery` | Optionnelle | Déduit | Oui (confirmation) |
| Paiement accepté | Validation admin / callback passerelle | **Oui** (séquentielle) | Déduit | Oui (reçu + PDF) |
| Préparation en cours | Action logisticien Back Office | Déjà émise | Déduit | Oui |
| Expédiée | Saisie du n° de suivi transporteur | Déjà émise | Déduit | Oui (lien de suivi) |
| Livrée | Confirmation réception / COD encaissé | Déjà émise | Déduit | Oui |
| Annulée | Refus / abandon / impayé | Non (ou avoir) | Restitué si option active | Oui |
| Remboursée | Création d'avoir client | Avoir PDF | Optionnel | Oui |

**Tableau 3.6 bis** — *Principaux états de la machine transactionnelle PrestaShop (`ps_order_state`) et effets automatisés.*

Par ailleurs, puisque les sources TP6 n'indiquent **pas** si les prix du catalogue *SDIA Tech Store* s'entendent HT ou TTC, le tableau 3.6 ter recalcule la Commande 1 de Fatima dans les **deux hypothèses fiscales** (taux normal de TVA marocaine 20 %) afin d'illustrer la sensibilité arithmétique du moteur `ps_order_detail` :

| Hypothèse fiscale (TVA 20 %) | Clavier remisé (-10 %) | SSD 1 To remisé (-10 %) | Total HT | TVA (20 %) | **Total TTC à payer (hors port)** |
|---|---:|---:|---:|---:|---:|
| **Hypothèse A : prix catalogue TTC** | 449,10 MAD TTC | 809,10 MAD TTC | 1 048,50 MAD | 209,70 MAD | **1 258,20 MAD** |
| **Hypothèse B : prix catalogue HT** | 449,10 MAD HT | 809,10 MAD HT | 1 258,20 MAD | 251,64 MAD | **1 509,84 MAD** |
| Valeur erronée (`fiche_configuration.md`) | 449,10 MAD | *omis (0,00)* | — | — | `449,10 MAD` *(incorrecte)* |

**Tableau 3.6 ter** — *Reconstitution comparative de la Commande 1 selon les hypothèses TTC et HT (taux illustratif TVA 20 %, hors livraison — non exécutée).*

## Chapitre 12 — Gestion des stocks, mouvements et disponibilités

La fiabilité des stocks conditionne directement la satisfaction client et l'intégrité opérationnelle d'une boutique e-commerce. PrestaShop centralise les quantités disponibles dans `ps_stock_available`, avec granularité jusqu'à la **déclinaison individuelle** : ainsi, pour un produit décliné en trois couleurs (*Clavier Mechanic Pro* : Noir, Bleu, Rouge), la quantité globale de 30 unités doit être ventilée entre les trois variantes (par exemple 10 unités par couleur, ou pondération selon la demande), afin d'éviter la survente d'une couleur épuisée.

Le moteur de gestion propose en outre le paramétrage du comportement en cas de rupture (*refuser les commandes*, *accepter les commandes*, ou comportement par défaut), des seuils d'alerte de stock faible pour l'administrateur, et la journalisation des mouvements manuels ou liés aux commandes. *Statut vérifié :* bien que des quantités cibles figurent dans le tableau 3.4 (de 8 unités pour la RTX 3060 à 200 unités pour la clé USB 64 Go), aucun mouvement de stock ni aucune gestion de rupture n'a été exécuté ou testé dans PrestaShop.

## Chapitre 13 — Transport, zones géographiques et livraison

Dans une boutique physique numérisée, la logistique repose sur trois concepts imbriqués dans PrestaShop : les **zones géographiques** (ex. Maroc, Maghreb, Europe), les **pays/états** rattachés à chaque zone, et les **transporteurs** (*carriers*) définissant des tranches tarifaires par **poids total** (kg) ou par **montant du panier** (MAD), les délais estimés, la taxe applicable au transport et le comportement hors tranches.

Ce volet est particulièrement sensible pour une boutique visant des étudiants à Meknès : un scénario réaliste combinerait un **retrait gratuit sur le campus** (Faculté des Sciences, BP 133, 40000 Meknès) et un **transporteur national payant** (forfait ou tranche de prix avec gratuité au-delà d'un seuil). **Constat d'audit :** les documents sources du TP6 ne spécifient ni transporteur nommé, ni grille de frais de port, ni politique de franco de port ; cette composante est donc **non documentée et non vérifiée**.

### 13.2 Modèle de grille transporteurs recommandée (*spécification illustrative non configurée*)

Afin de combler cette lacune documentaire lors d'une exécution ultérieure du TP6, le tableau 3.6 quater propose une matrice tarifaire type directement transposable dans *Livraison → Transporteurs* de PrestaShop 8 :

| Transporteur proposé | Zone | Critère de tranche | Tranche 1 | Tranche 2 | Franco de port | Délai indicatif |
|---|---|---|---|---|---|---|
| **Retrait Campus (Click & Collect)** | Meknès / Local | Prix du panier | 0 MAD et + : **Gratuit** | — | Immédiat | 24 h ouvrées |
| **Messagerie Nationale (Standard)** | Maroc | Poids total (kg) | 0 à 2 kg : **35 MAD** | 2 à 10 kg : **55 MAD** | Dès **1 500 MAD** TTC | 48–72 h ouvrées |
| **Livraison Express** | Maroc (villes principales) | Poids total (kg) | 0 à 5 kg : **75 MAD** | Hors tranche : désactivé | Non | 24 h ouvrées |

**Tableau 3.6 quater** — *Modèle illustratif de configuration logistique pour une future exécution du TP6 (non configuré dans l'état actuel du dépôt).*

## Chapitre 14 — Paiements et configuration

### 14.1 Architecture sécurisée des paiements hors ligne et en ligne

Conformément à la règle pédagogique d'interdiction absolue de traiter de véritables numéros de carte bancaire en environnement local non certifié PCI-DSS, le TP6 cible exclusivement deux modules natifs de **paiement différé / hors ligne** inclus dans PrestaShop :

| Module PrestaShop | Nom technique | Principe transactionnel | Configuration prévue | État vérifié |
|---|---|---|---|---|
| **Paiement à la livraison** | `ps_cashondelivery` | Règlement en espèces (ou TPE) à la remise du colis ; zéro donnée bancaire collectée en ligne | Activation sur la zone Maroc, message d'instruction client | **Non installé** |
| **Virement bancaire** | `ps_wirepayment` | Commande créée en attente ; le client transfère manuellement le montant avec son n° de commande | IBAN fictif (`000 000 ...`), BIC fictif, consignes de virement | **Non installé** |

**Tableau 3.7** — *Modules de paiement hors ligne ciblés par le TP6 PrestaShop.*

### 14.2 Enjeux de production (paiement en ligne)

En production réelle au Maroc ou à l'international, une boutique s'appuierait sur des **passerelles de paiement certifiées PCI-DSS** (CMI au Maroc, Stripe, PayPal) fonctionnant par redirection ou jetonisation (*tokenization*) côté serveur tiers avec authentification forte **3D Secure 2**, afin que les numéros de carte ne transitent jamais par la base MariaDB de la boutique. Aucun de ces connecteurs n'est requis ni installé dans ce TP local.

### 14.3 Comparaison sécuritaire et opérationnelle des moyens de paiement

| Critère d'analyse | Paiement à la livraison (`ps_cashondelivery`) | Virement bancaire (`ps_wirepayment`) | Passerelle PCI-DSS (CMI / Stripe / PayPal) |
|---|---|---|---|
| Usage dans le TP6 local | Ciblé (hors ligne) | Ciblé (hors ligne) | **Exclu** (production uniquement) |
| Transit de données bancaires | Aucun sur la boutique | Aucun sur la boutique | Externalisé (jetonisation + TLS 1.3) |
| Authentification forte (3DS2) | Non applicable | Validation banque client | **Native (SCA / 3D Secure 2)** |
| Risque de commande non réglée | Moyen (refus à la livraison) | Élevé (expiration sans virement) | Faible (autorisation instantanée) |
| Confirmation automatique d'état | Non (manuelle à la remise) | Non (réconciliation manuelle) | **Oui** (webhook signé HMAC) |
| Coût de commission | Frais logistiques COD | Frais bancaires éventuels | % par transaction + frais fixes |

**Tableau 3.7 bis** — *Analyse sécuritaire et opérationnelle comparée des modes de paiement e-commerce.*

## Chapitre 15 — Taxes, TVA et gestion des devises

La gestion fiscale constitue une exigence légale stricte du commerce électronique. PrestaShop sépare les **taux de taxe** (`ps_tax`, par exemple la TVA normale marocaine de 20 % ou les taux réduits le cas échéant) des **règles de taxes** (`ps_tax_rule`), qui associent un taux à chaque pays ou zone géographique selon l'adresse de livraison. Chaque produit stocke son **prix HT** en base de données ; le moteur calcule dynamiquement le **prix TTC** affiché selon la règle fiscale applicable, le mode d'arrondi configuré (arrondi par article, par ligne ou sur le total) et la devise active (**`MAD`**).

*Statut vérifié :* bien que `rapport_TP6.docx` (Markdown) évoque à titre illustratif une « TVA 20 % ou selon la configuration pays », aucune règle fiscale marocaine ni aucun calcul HT/TTC détaillé n'a été configuré ou contrôlé sur une instance réelle PrestaShop. De même, les prix du tableau 3.4 ne précisent pas explicitement s'ils s'entendent HT ou TTC — une ambiguïté majeure qu'il convient de lever avant toute mise en exploitation commerciale.

### 15.2 Stratégies d'arrondi monétaire dans PrestaShop 8

Lorsque des remises en pourcentage (`-10 %`) se cumulent avec une taxe (`+20 %`), des fractions de centimes apparaissent systématiquement. PrestaShop permet de choisir entre trois niveaux d'arrondi dans *Paramètres de la boutique → Paramètres généraux* :

| Mode d'arrondi PrestaShop | Méthode de calcul | Risque / impact comptable |
|---|---|---|
| **Par article** (*round per item*) | Arrondit le prix unitaire TTC de chaque article avant multiplication par la quantité | Écart possible de quelques centimes par rapport au total HT × 1,20 |
| **Par ligne** (*round per line*) | Multiplie prix HT × quantité × taxe puis arrondit chaque ligne de facture | Compromis lisible ligne par ligne sur la facture PDF |
| **Sur le total** (*round per total*) | Conserve une précision interne étendue et arrondit uniquement le total global HT/TVA/TTC | Cohérence fiscale maximale pour la comptabilité B2B |

**Tableau 3.7 ter** — *Comparaison des modes d'arrondi monétaire paramétrables dans PrestaShop 8.*

## Chapitre 16 — Personnalisation graphique et thème Classic

Le thème par défaut **Classic** de PrestaShop 8 s'appuie sur le moteur de gabarits **Smarty**, le framework CSS **Bootstrap 4** (en cours de refonte vers un nouveau thème *Hummingbird* dans les branches récentes) et un système de grilles responsives adaptant l'affichage aux écrans bureau (≥ 1200 px), tablette (~ 768 px) et mobile (≤ 480 px).

Les spécifications graphiques prévues dans `TP6_PRESTASHOP/README.md` pour *SDIA Tech Store* définissent une identité visuelle sobre et lisible :
- **Palette chromatique :** bleu marine principal **`#2C3E50`** (en-têtes, pied de page, réassurance), cyan secondaire **`#1ABC9C`** (boutons CTA *Ajouter au panier*, surlignage), blanc `#FFFFFF` (surfaces de cartes), gris moyen `#7F8C8D` (métadonnées) et fond clair `#F8F9FA`.
- **Éléments visuels prévus :** logo carré 260 × 260 px (`logo-sdia-tech-store.png`), favicon (`favicon-sdia.ico`) et bannière d'accueil 1920 × 400 px (`banner-accueil.jpg`).

Du point de vue de l'**économie de l'attention** (Sujet 5), ces choix graphiques ne sont pas neutres : le contraste marqué entre le bleu marine institutionnel et le cyan des boutons d'appel à l'action (*Call to Action*), l'affichage de badges de promotion en prix barré et le passage progressif de 4 colonnes à 1 colonne mobile visent explicitement à réduire la friction cognitive et à canaliser l'attention visuelle vers la conversion (ajout au panier). *Statut vérifié :* aucun fichier logo, favicon ni bannière n'est présent dans le dépôt `TP6_PRESTASHOP/`.

## Chapitre 17 — Modules et extensions

À l'image des extensions WordPress, les **modules PrestaShop** encapsulent des fonctionnalités additionnelles branchées sur les hooks et le conteneur Symfony. Les documents TP6 identifient deux modules pédagogiques complémentaires (avec une divergence de nommage entre les sources) :

| Fonctionnalité | Guide initial (`TP6-Guide-PrestaShop.md`) | Dossier `TP6_PRESTASHOP/` (`README.md`) | Justification pédagogique (Sujet 5) | État vérifié |
|---|---|---|---|---|
| **Référencement naturel (SEO)** | `gsitemap` (Plan du site Google, natif et gratuit) | « Best SEO » (module tiers ou générique non identifié précisément) | Découvrabilité des produits par les moteurs de recherche via `sitemap.xml` et balises meta | **Non installé** |
| **Collecte Newsletter** | `ps_emailsubscription` (natif et gratuit) | Module officiel « Newsletter » | Fidélisation client fondée sur le **consentement explicite (RGPD)** | **Non installé** |
| **Formulaire de contact** | `contactform` (natif) | Optionnel | Support client direct | **Non installé** |

**Tableau 3.8** — *Modules fonctionnels ciblés dans le TP6 PrestaShop et divergences de nommage entre guides.*

On note la pertinence du conseil formulé dans `TP6-Guide-PrestaShop.md` : privilégier les modules **natifs déjà embarqués** (`gsitemap`, `ps_emailsubscription`, `contactform`) évite les risques d'incompatibilité et les coûts cachés de la place de marché *Addons*, tout en illustrant concrètement le RGPD (case d'opt-in newsletter, finalité déclarée, droit de désinscription).

## Chapitre 18 — Gestion des comptes employés, profils d'accès et sécurité

En Back Office, PrestaShop implémente un modèle RBAC particulièrement granulaire reposant sur des **profils employés** (`ps_profile` et `ps_access`) : *SuperAdmin* (accès total), *Logisticien* (commandes, livraisons, retours sans accès aux paiements ni aux employés), *Traducteur* (internationalisation et fiches produits) et *Commercial* (catalogue, prix, clients). Chaque onglet d'administration dispose de quatre permissions distinctes : **Voir**, **Ajouter**, **Modifier** et **Supprimer** (*CRUD*).

Sur le plan sécuritaire, un déploiement PrestaShop exige impérativement :
1. La suppression du répertoire `/install/` immédiatement après déploiement ;
2. Le renommage du répertoire `/admin/` en un chemin privé imprévisible ;
3. L'usage de mots de passe uniques et forts stockés par hachage robuste (bcrypt) et de comptes individuels (sans partage de compte `SuperAdmin`) ;
4. Le passage en **HTTPS** en production, indispensable pour chiffrer les sessions cookies et formulaires d'authentification ;
5. Le vidage maîtrisé du cache Symfony (`var/cache/`) et la mise à jour régulière des modules tiers (vecteur fréquent de failles XSS/SQLi).

*Statut vérifié :* aucun compte employé ni aucun profil personnalisé n'a été créé ou audité dans PrestaShop.

### 18.2 Matrice RBAC granulaire des profils Back Office PrestaShop (`ps_profile` / `ps_access`)

Le tableau 3.8 bis synthétise le principe du moindre privilège appliqué aux quatre profils standards PrestaShop (`C` = Créer, `R` = Voir, `U` = Modifier, `D` = Supprimer).

| Module / onglet Back Office | `SuperAdmin` | `Commercial` | `Logisticien` | `Traducteur` |
|---|---|---|---|---|
| Catalogue (produits, catégories, marques) | C / R / U / D | C / R / U / D | R (consultation) | R / U (textes) |
| Commandes & Bons de livraison | C / R / U / D | R / U (statuts) | R / U (expédition) | — |
| Clients & Groupes tarifaires | C / R / U / D | C / R / U | R (adresses) | — |
| Paiements & Modules financiers | C / R / U / D | — | — | — |
| International / Traductions | C / R / U / D | — | — | R / U |
| Paramètres avancés & Employés | C / R / U / D | — | — | — |

**Tableau 3.8 bis** — *Matrice de droits CRUD par profil employé standard dans PrestaShop 8.*

## Chapitre 19 — Stratégie de tests fonctionnels et grille de validation

Bien que `TP6_PRESTASHOP/FINAL_SUMMARY.md` et `rapport_TP6.docx` (texte Markdown) mentionnent un « score 17/17 tests réussis », l'examen factuel oblige à requalifier l'ensemble de la grille comme **non vérifiée** en raison de l'absence d'installation confirmée et de captures d'écran (tableau 3.9).

| # | Scénario de test prévu | Résultat attendu | Preuve disponible dans le dépôt | Statut réel |
|---:|---|---|---|---|
| 1 | Démarrage Apache + MariaDB | Services actifs | `fiche_configuration.md` (texte seul, sans capture) | **Déclaré non capturé** |
| 2 | Base `sdia_tech_store_db` | Base UTF8MB4 créée | Aucune capture phpMyAdmin | **Non vérifié** |
| 3 | Assistant d'installation (6 étapes) | PrestaShop opérationnel | Contredit par `fiche_configuration.md` | **Non réalisé** |
| 4 | Sécurisation (`install/` supprimé, `admin/` renommé) | Back Office accessible | Aucune capture ni log | **Non réalisé** |
| 5 | Localisation Français / MAD | Devise `MAD` active | Aucune capture | **Non réalisé** |
| 6 | Catalogue (6 catégories, 10 produits, déclinaisons) | Fiches visibles en Front Office | Aucune capture | **Non réalisé** |
| 7 | Groupe Étudiants (-10 %) et 3 clients | Remise active dans le panier | Aucune capture | **Non réalisé** |
| 8 | Commandes tests 1 et 2 + statuts + PDF | Facture et BL générés | Aucun PDF ; erreur de calcul détectée (1 258,20 vs 449,10) | **Non réalisé** |
| 9 | Paiements (`ps_cashondelivery`, `ps_wirepayment`) | 2 choix visibles au checkout | Aucune capture | **Non réalisé** |
| 10 | Modules SEO + Newsletter | Modules activés | Aucune capture | **Non réalisé** |
| 11 | Tests responsive (1200 px / 768 px / 375 px) | Adaptation fluide | Aucune capture mobile | **Non réalisé** |
| 12 | Captures d'écran (17 ou 19 selon les fichiers) | Dossier `captures/` peuplé | **0 fichier présent** (`captures/` absent) | **Non réalisé** |

**Tableau 3.9** — *Grille de validation factuelle du TP6 PrestaShop au regard des preuves réellement disponibles.*

### 19.2 Audit des anomalies de numérotation des captures et des tests TP6

L'inspection croisée des fichiers textuels de `TP6_PRESTASHOP/` met en évidence plusieurs incohérences internes qui confirment l'absence de relecture contradictoire avec une installation réelle (tableau 3.9 bis).

| Source auditée | Anomalie exacte relevée | Nature de l'écart |
|---|---|---|
| `TP6_PRESTASHOP/FINAL_SUMMARY.md` | Annonce **« 17 captures »** et **« 17/17 tests réussis »** | En contradiction avec `fiche_configuration.md` (0 capture, non installé) |
| `TP6_PRESTASHOP/README.md` | Liste **19 captures** en sautant directement du **n°12 au n°14** | Numérotation incohérente et écart de 2 fichiers vs `FINAL_SUMMARY.md` |
| `TP6_PRESTASHOP/documentation/rapport_TP6.docx` | Fichier texte Markdown UTF-8 portant l'extension `.docx` | Format invalide (non ouvrable comme archive OpenXML Word) |
| `TP6_PRESTASHOP/documentation/rapport_TP6.docx` | Doublons de numéros dans les listes de validation (`10`, `10`, `15`, `15`) | Rupture de séquencement des tests déclarés |
| `TP6_PRESTASHOP/documentation/fiche_configuration.md` | Total Commande 1 indiqué à `449,10 MAD` au lieu de **`1 258,20 MAD`** | Omission du SSD 1 To NVMe (899 MAD) |

**Tableau 3.9 bis** — *Synthèse des anomalies documentaires et de numérotation détectées dans le dossier `TP6_PRESTASHOP/`.*

## Chapitre 20 — Difficultés rencontrées, contradictions documentaires et solutions

L'audit du dossier TP6 met en évidence six problèmes techniques et documentaires majeurs :

1. **Blocage réseau du téléchargement PrestaShop :** obstacle fondamental empêchant la récupération de l'archive officielle depuis `prestashop.com` et expliquant l'état non installé documenté dans `fiche_configuration.md`. *Solution recommandée :* téléchargement hors ligne sur poste connecté ou miroir officiel GitHub (`PrestaShop/PrestaShop/releases`), puis transfert par clé USB et vérification d'intégrité SHA-256.
2. **Contradiction interne entre documents :** `FINAL_SUMMARY.md` et `rapport_TP6.docx` affirment une réalisation complète (« 17/17 »), tandis que `fiche_configuration.md` atteste honnêtement l'absence d'installation. *Correctif méthodologique :* toujours maintenir une source unique de vérité synchronisée avec l'état réel de la machine avant toute remise.
3. **Faux fichier Word (`rapport_TP6.docx`) :** bien que portant l'extension `.docx`, le fichier `TP6_PRESTASHOP/documentation/rapport_TP6.docx` est un simple texte Markdown UTF-8 illisible comme archive Office Open XML par Microsoft Word. *Solution appliquée dans le présent ouvrage :* génération d'un véritable fichier `.docx` valide et vérifié structurellement.
4. **Incompatibilité confirmée PHP 8.3 / PrestaShop 8.0–8.2 :** selon la documentation officielle PrestaShop (`devdocs.prestashop-project.org`), la branche **PrestaShop 8.0–8.2** est strictement limitée à **PHP 7.2.5–8.1** (l'installeur bloque PHP 8.2+). *Solution vérifiée :* installer **PrestaShop 9.0** (compatible **PHP 8.1–8.4**, avec `memory_limit >= 512 Mo` et MariaDB 10.2+) sur le poste PHP 8.3.37, ou basculer XAMPP vers un profil **PHP 8.1** dédié pour rester sur PrestaShop 8.x.
5. **Incohérences rédactionnelles et arithmétiques :** divergence de nom (*SDIA Tech Store* vs *TechCampus*), erreur sur le total de la commande 1 (`449,10 MAD` au lieu de `1 258,20 MAD`), domaine e-mail `.dz` au lieu de `.ac.ma`, coquilles (« Dirigent marocain », « Sourise »), écart entre **17 captures** (`FINAL_SUMMARY.md`) et **19 captures** (`README.md`, avec saut du n°12 au n°14), doublons de numéros de ligne dans les checklists de test (`10`, `10`, `15`, `15`).
6. **Absence totale de captures réelles et d'actifs visuels :** aucun fichier logo, favicon, bannière ni image produit n'est joint au dossier `TP6_PRESTASHOP/`, ce qui empêche toute preuve visuelle d'exécution.

## Chapitre 21 — Bilan technique, analytique et pédagogique du TP6

Malgré l'absence d'installation effective vérifiée, l'étude approfondie du TP6 PrestaShop demeure extrêmement formatrice pour un étudiant de Master SDIA. Sur le plan **technique**, l'analyse de l'architecture hybride Symfony/Doctrine/Smarty, du schéma normalisé `ps_*`, des règles fiscales HT/TTC, de la segmentation par groupes et des contraintes de compatibilité PHP 8.3 éclaire concrètement la complexité d'un logiciel e-commerce professionnel par rapport à un CMS éditorial.

Sur le plan **qualité et éthique scientifique**, la confrontation rigoureuse des sources du dossier TP6 constitue une véritable étude de cas : elle démontre les risques qu'introduit la génération automatisée ou précipitée de documentation déconnectée de l'environnement réel (affirmations de succès sans captures, faux fichier `.docx`, erreurs de calcul non relues). Le présent ouvrage rétablit la vérité factuelle : **le TP6 est au stade de conception/spécification documentaire et doit être exécuté localement sur une archive compatible (PrestaShop 9.0 pour PHP 8.3.37, ou PrestaShop 8.x avec PHP 8.1) avant toute validation pratique.**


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



<!-- PAGE_BREAK -->

# DOSSIER THÉMATIQUE — SUJET 5 : ÉTUDES ACADÉMIQUES APPROFONDIES

> **Traçabilité de la mise à jour (24 décembre 2026).** Après vérification de l'environnement d'exécution Linux (absence de PHP, Apache, MariaDB, XAMPP et Docker — rendant l'installation de PrestaShop 8 **impossible** dans ce conteneur), le portail web actif *Culture Digitale SDIA* (Express + EJS, migration du thème WordPress TP5) a été enrichi de **trois études académiques complètes de niveau Master SDIA-S7** et de **cinq pages thématiques dédiées** (*Économie numérique*, *GAFAM*, *Économie de l'attention*, *Microtravail*, *Débat sur les données personnelles*), sans suppression d'aucune donnée antérieure. Une sauvegarde complète préalable est conservée dans `.backups/pre-sujet5-2026-12-24/`.

## Étude 1 — Les modèles économiques des GAFAM et le capitalisme de surveillance

### S5.1.1 Introduction, problématique et objectifs

Les cinq groupes **GAFAM** — **Google (Alphabet)**, **Apple**, **Facebook (Meta)**, **Amazon** et **Microsoft** — structurent une part déterminante des infrastructures mondiales de recherche, de réseaux sociaux, de commerce électronique et d'informatique en nuage (*cloud computing*). Ils s'appuient sur des **marchés bifaces ou multifaces** (Rochet et Tirole, 2003) : un côté subventionné ou gratuit attire l'audience, tandis que l'autre côté (annonceurs, vendeurs tiers, développeurs, entreprises) finance l'écosystème. *Problématique :* comment ces modèles différenciés transforment-ils les données d'usage et les effets de réseau en rentes de position, et en quoi le concept de *capitalisme de surveillance* éclaire-t-il leurs asymétries de pouvoir ?

### S5.1.2 Effets de réseau et boucle de données

Suivant Shapiro et Varian (1999), l'économie de l'information associe des coûts fixes élevés à un coût marginal de reproduction quasi nul. Trois mécanismes amplifient la concentration : les **effets de réseau directs** (WhatsApp, Instagram, LinkedIn), les **effets de réseau croisés** (Amazon Marketplace, boutiques d'applications iOS/Android) et la **boucle de rétroaction par les données** (*data flywheel*), qui améliore les algorithmes de pertinence et élève les coûts de changement (*switching costs*).

| Acteur | Services phares | Sources dominantes de revenus | Stratégie de données | Levier de verrouillage (*lock-in*) |
|---|---|---|---|---|
| **Google (Alphabet)** | Search, YouTube, Android, Chrome, Gmail, Maps, Cloud | Publicité d'intention/programmatique, Cloud, Google Play | Central : ciblage par recherche, navigation, géolocalisation | Comptes intégrés, Chrome, Android, standard adtech |
| **Meta** | Facebook, Instagram, WhatsApp, Messenger | Publicité ciblée dans les fils et vidéos courtes | Central : graphe social, signaux d'engagement, inférences | Effets de réseau sociaux directs |
| **Amazon** | Marketplace, Prime, AWS, Amazon Advertising | Commissions commerce, Prime, **AWS**, pub sponsorisée | Hybride : intention d'achat directe, logistique prédictive | Logistique Prime, dépendance des entreprises à AWS |
| **Apple** | iPhone, Mac, iOS, App Store, iCloud, Services | Matériel premium, abonnements, commissions App Store | Différenciateur de confiance (cadre ATT sur iOS) | Écosystème intégré matériel–logiciel–services |
| **Microsoft** | Windows, Microsoft 365, Azure, LinkedIn, GitHub | Abonnements B2B (SaaS), **Azure**, LinkedIn | Productivité B2B, télémétrie, graphes professionnels | Ancrage dans les SI d'entreprise et workflows dev |

**Tableau S5.1** — *Comparaison structurelle des modèles économiques et stratégies de données des cinq GAFAM (aucune donnée financière non vérifiée).*

### S5.1.3 Publicité ciblée (RTB) et capitalisme de surveillance

Sur les plateformes publicitaires, la donnée personnelle n'est généralement pas cédée nominativement : elle nourrit des modèles prédictifs utilisés dans des **enchères en temps réel** (*Real-Time Bidding*, RTB). Shoshana Zuboff (2019) formalise ce régime comme un **capitalisme de surveillance** articulant quatre maillons : extraction du **surplus comportemental**, modélisation prédictive, **marchés des comportements futurs** et asymétrie épistémique/démocratique. En Europe, le **RGPD** (minimisation, base légale, droits des personnes) et le **Digital Markets Act** (*DMA*, obligations d'interopérabilité et encadrement des *gatekeepers*) constituent les principales réponses réglementaires.

## Étude 2 — L'économie de l'attention, le microtravail et l'utilisateur comme produit

### S5.2.1 Rareté cognitive et algorithmes d'engagement

Dès 1971, **Herbert A. Simon** résumait la contrainte fondamentale de la société de l'information : *« une abondance d'information crée une pauvreté d'attention »*. Comme l'analyse Tim Wu (2016), le numérique industrialise cette captation via la mesure continue des micro-interactions, la personnalisation algorithmique, les notifications *push*, le défilement infini et la lecture automatique. Les algorithmes de recommandation optimisent fréquemment des métriques de substitution (taux de clic, durée de session) qui ne coïncident pas toujours avec la qualité informationnelle ni le bien-être de l'usager (OMS Europe, 2024 ; UNESCO).

### S5.2.2 L'utilisateur comme produit et le microtravail invisible (*ghost work*)

Au-delà de la formule *« si c'est gratuit, vous êtes le produit »*, la création de valeur combine deux apports humains : la **trace d'usage** (attention et signaux convertis en audience publicitaire) et le **travail numérique invisible** documenté par Mary L. Gray et Siddharth Suri (2019) et Antonio Casilli (2019).

| Catégorie de travail numérique | Tâches typiques | Rôle dans la chaîne IA / plateforme | Enjeux socio-économiques |
|---|---|---|---|
| **Annotation & étiquetage** | Détourage d'images, transcription, classification | Constitution des jeux d'entraînement supervisé | Rémunération à la tâche, fragmentation, précarité |
| **Alignement humain (ex. RLHF)** | Notation et comparaison de réponses IA | Amélioration de la pertinence et sécurité des modèles | Invisibilisation des évaluateurs et sous-traitance |
| **Modération de contenus** | Tri de contenus haineux, violents ou illicites | Acceptabilité légale et publicitaire des réseaux | Charge psychologique documentée |
| **Travail gratuit de l'usager** | Avis, hashtags, CAPTCHA, signalements | Enrichissement continu des données de plateforme | Absence de reconnaissance et de partage de valeur |

**Tableau S5.2** — *Typologie des formes de microtravail et de travail numérique invisible derrière les plateformes et l'IA.*

## Étude 3 — Débat universitaire : faut-il rémunérer nos données personnelles ?

### S5.3.1 Nature économique et juridique des données

Une donnée personnelle est **non rivale** (reproductible sans destruction), **faiblement valorisable isolément** (sa valeur provient de l'agrégation massive) et **relationnelle** (elle révèle souvent des informations sur des tiers). Le RGPD la qualifie non pas de marchandise patrimoniale cessible, mais d'expression d'un **droit fondamental à la vie privée** soumis à minimisation, finalité légitime et révocabilité du consentement.

### S5.3.2 Arguments POUR, CONTRE et troisième voie

| Critère | Gratuité pub (statu quo) | Rémunération individuelle | Troisième voie (gouvernance collective) |
|---|---|---|---|
| **Statut de la donnée** | Extraite tacitement via CGU | Marchandise patrimoniale | Bien commun / droit fondamental encadré |
| **Arguments / bénéfices** | Accès gratuit universel apparent | Partage explicite de valeur, transparence des prix | Pouvoir de négociation collectif, intérêt général |
| **Limites / risques** | Opacité, *consent fatigue*, rente concentrée | Vie privée réservée aux plus aisés, micro-montants, légitimation de la surveillance | Complexité institutionnelle et coordination |
| **Compatibilité RGPD** | Sous surveillance CNIL / DMA | Tension forte avec l'inaliénabilité | **Forte** (fiducies de données, portabilité, communs) |

**Tableau S5.3** — *Synthèse comparative du débat « Les données personnelles doivent-elles être rémunérées ? » (Master SDIA-S7).*

*Conclusion du débat :* face aux limites du consentement individuel (*consent fatigue*) et aux risques sociaux d'une marchandisation individuelle de l'intimité, la **troisième voie** — **fiducies/coopératives de données**, portabilité effective (DMA), publicité contextuelle et redistribution collective vers la recherche et l'éducation — offre la réponse la plus cohérente sur les plans économique, juridique et éthique.

## État vérifié de l'environnement d'exécution (24 décembre 2026)

| Composant vérifié | Résultat observé dans ce conteneur Linux | Conséquence pour TP5 & TP6 |
|---|---|---|
| **Node.js / Express / EJS** | **Disponible et actif** (port 3000) | Portail *Culture Digitale SDIA* finalisé (10 pages au menu principal, 8 articles, `/contact` durci, `/rapport` PDF/DOCX) |
| **Sécurité portail migré** | En-têtes HTTP sûrs, `x-powered-by` désactivé, *honeypot* + limite 5 req/10 min | Formulaire `/contact` protégé contre le spam et les abus basiques (sans exposer de secrets) |
| **PHP / Apache / MariaDB / Docker** | **Absents** (`which` vide) | Impossibilité technique d'installer ou exécuter PrestaShop / WordPress PHP ici |
| **Dépôt Git (`.git/`)** | **Absent** (`not a git repository`) | Inspection distante et `git push` impossibles depuis ce conteneur ; `.gitignore` créé |
| **Sauvegardes préalables** | `.backups/pre-sujet5-2026-12-24/` et `.backups/pre-finalisation-TP5-TP6-2026/` | 78 fichiers sauvegardés et vérifiés via `INVENTAIRE_SHA256.txt` |
| **TP6 PrestaShop (`SDIA Tech Store`)** | **Non installé** (0 produit, 0 client, 0 capture) | Aucune réalisation fictive déclarée ; compatibilité PHP 8.3.37 corrigée (viser **PS 9.0** ou **PHP 8.1**) |

**Tableau S5.4** — *Constat technique honnête de l'environnement d'exécution au 24 décembre 2026.*


<!-- PAGE_BREAK -->

# GUIDE PRATIQUE — COMMENT LANCER LES DEUX TP (TP5 & TP6)

Ce chapitre constitue un **manuel opérationnel pas à pas** permettant de démarrer, vérifier et présenter concrètement les deux travaux pratiques du module *Culture digitale* (Master SDIA-S7, Sujet 5) : le **portail web migré** (*Culture Digitale SDIA*), **TP5 WordPress** et **TP6 PrestaShop** (*SDIA Tech Store*). *Aucun mot de passe réel ni secret n'est reproduit dans ce guide.*

## 1. Lancer le portail web migré *Culture Digitale SDIA* (Node.js / Express)

Cette application fonctionne immédiatement sur Linux, macOS ou Windows dès que **Node.js** (version 18 ou supérieure ; `v22` vérifiée) est installé. Elle héberge les **10 pages demandées**, les **3 études académiques du Sujet 5**, les **5 articles originaux** et le **centre de téléchargement PDF/DOCX**.

```bash
# 1. Se placer à la racine du projet
cd culture

# 2. Installer les dépendances Node.js (Express, EJS, PDFKit, DOCX)
npm install

# 3. Démarrer le serveur local sur le port 3000
npm start
```

| Service / Page | URL locale à ouvrir dans le navigateur |
|---|---|
| **Accueil du portail** | `http://localhost:3000/` |
| **Études Sujet 5** | `http://localhost:3000/gafam` · `/economie-attention` · `/microtravail` · `/debat-donnees` |
| **Pages complémentaires** | `http://localhost:3000/a-propos` · `/formations` · `/galerie` · `/actualites` · `/contact` |
| **Rapport complet PDF (lecture)** | `http://localhost:3000/rapport` (ou directement `/rapport/pdf`) |
| **Téléchargement direct PDF** | `http://localhost:3000/rapport/pdf?download=1` |

*Vérification automatisée optionnelle (avec le serveur démarré) :* exécuter `node scripts/qa_verify.mjs` dans un second terminal pour contrôler les routes HTTP, les liens internes, la protection anti-spam du formulaire `/contact` et l'intégrité des fichiers PDF/DOCX.

## 2. Lancer le TP5 — WordPress local (*Culture Digitale SDIA*) sous Windows (XAMPP)

### 2.1 Démarrage de l'environnement XAMPP

1. Ouvrir **XAMPP Control Panel** (`C:\xampp\xampp-control.exe`).
2. Cliquer sur **Start** en face de **Apache** (port `80` / `443`) puis de **MySQL** (MariaDB, port `3306`). Les deux indicateurs doivent passer au vert.
3. Vérifier la présence du dossier du site : `C:\xampp\htdocs\wordpress\`.
4. Vérifier la disponibilité des services en ouvrant `http://localhost/phpmyadmin/` et en confirmant l'existence de la base **`wordpress_sdia`** (préfixe isolé **`tp5wp_`**).

### 2.2 Accès au site et à l'administration

| Interface | URL locale | Remarque |
|---|---|---|
| **Front-office (site public)** | `http://localhost/wordpress/` | Doit retourner HTTP 200 |
| **Back-office (administration)** | `http://localhost/wordpress/wp-admin/` | Compte `admin_sdia` (mot de passe conservé en local uniquement) |
| **Base de données** | `http://localhost/phpmyadmin/` | Base `wordpress_sdia` — sauvegarder avant toute modification |

### 2.3 Étapes de finalisation à effectuer dans WordPress

1. **Sauvegarde préalable :** exporter `wordpress_sdia` en `.sql` via phpMyAdmin (*Exporter → Rapide*) et copier `C:\xampp\htdocs\wordpress\` dans un dossier de sauvegarde hors `htdocs`.
2. **Thème :** aller dans *Apparence → Thèmes* et activer **Twenty Twenty-Four** (ou corriger le débordement mobile du thème sur mesure avant présentation).
3. **Permaliens :** aller dans *Réglages → Permaliens*, choisir **Titre de la publication** (`/%postname%/`) et enregistrer (pour retirer `/index.php/`).
4. **Extensions :** aller dans *Extensions → Ajouter*, installer et activer **WPForms Lite** (créer le formulaire *Contact* et l'insérer sur la page Contact) puis **Wordfence Security** (lancer le pare-feu et le premier scan). Capturer `09_wpforms.png` et `10_wordfence.png`.
5. **Rôles utilisateurs :** dans *Utilisateurs → Ajouter*, créer un compte **Éditeur** et un compte **Auteur** avec des mots de passe uniques stockés hors du dépôt Git, puis tester leurs droits (un *Auteur* ne peut pas modifier les pages ni les réglages).
6. **Contenus :** importer/publier les **5 pages** (*Accueil, À propos, Formations, Contact, Galerie*) et les **3 articles Sujet 5** déjà rédigés sur le portail migré, sans supprimer les contenus existants.

## 3. Lancer le TP6 — PrestaShop (*SDIA Tech Store*) sous Windows (XAMPP)

### 3.1 Vérification critique de compatibilité PHP (avant installation)

| Version PrestaShop | Versions PHP supportées (source officielle `devdocs.prestashop-project.org`) | Compatibilité avec XAMPP PHP **8.3.37** |
|---|---|---|
| **PrestaShop 8.0 / 8.1 / 8.2** | PHP **7.2.5 à 8.1** uniquement | **INCOMPATIBLE** (bloqué par l'installeur) |
| **PrestaShop 9.0** | PHP **8.1 à 8.4** (recommandé : PHP 8.4, `memory_limit >= 512 Mo`) | **COMPATIBLE** (voie recommandée) |

**Tableau L.1** — *Matrice officielle de compatibilité PHP à respecter avant le lancement du TP6.*

### 3.2 Préparation de `php.ini` et de la base de données

1. Dans XAMPP Control Panel, cliquer sur **Config → PHP (`php.ini`)** en face d'Apache, vérifier/activer les extensions suivantes (retirer le `;` en début de ligne) : `curl`, `fileinfo`, `gd`, `intl`, `mbstring`, `openssl`, `pdo_mysql`, `xml`, `zip`.
2. Régler **`memory_limit = 512M`**, `max_execution_time = 300`, `upload_max_filesize = 64M`, `post_max_size = 64M`, enregistrer puis **redémarrer Apache**.
3. Dans `http://localhost/phpmyadmin/`, créer la base **`sdia_tech_store_db`** avec l'interclassement **`utf8mb4_general_ci`**.

### 3.3 Installation et démarrage de *SDIA Tech Store*

1. Télécharger l'archive officielle **PrestaShop 9.0** (depuis `https://www.prestashop-project.org/` ou les *releases* GitHub `PrestaShop/PrestaShop/releases`) — ou **PrestaShop 8.1/8.2** uniquement si vous utilisez un profil **PHP 8.1** séparé.
2. Extraire l'archive dans **`C:\xampp\htdocs\sdia-tech-store\`**.
3. Ouvrir **`http://localhost/sdia-tech-store/`** et suivre l'assistant : langue **Français**, pays **Maroc**, nom **`SDIA Tech Store`**, base **`sdia_tech_store_db`** (hôte `localhost`, utilisateur `root`, préfixe `ps_`), compte administrateur sécurisé.
4. **Sécurisation obligatoire après installation :** supprimer le dossier `C:\xampp\htdocs\sdia-tech-store\install\` et renommer le dossier `admin\` (noter le nouveau chemin local hors dépôt Git).
5. Ouvrir le **front-office** (`http://localhost/sdia-tech-store/`) et le **back-office** (`http://localhost/sdia-tech-store/<nouveau-nom-admin>/`).
6. Configurer ensuite la devise **MAD**, les **6 catégories**, les **10 produits fictifs** (déclinaisons couleur sur le *Clavier Mechanic Pro*), les **3 clients fictifs**, le groupe **Étudiants (−10 %)**, les modes **Paiement à la livraison** et **Virement bancaire** (IBAN fictif), puis les **2 commandes de test** (*Fatima* : `1 258,20 MAD` hors port ; *Yassine* : `3 299,00 MAD`), les modules **SEO** / **Newsletter** et prendre les **19 captures réelles**.

### 3.4 Option alternative reproductible (Docker Compose)

Si Docker Desktop est installé sur votre machine, vous pouvez isoler **PrestaShop 8.1 + PHP 8.1 + MariaDB 10.11** dans des conteneurs dédiés sans modifier XAMPP (port `8080` pour éviter tout conflit avec Apache sur le port `80`).

## 4. Dépannage rapide

| Symptôme fréquent | Cause probable | Solution immédiate |
|---|---|---|
| Apache ne démarre pas (`Port 80 in use`) | IIS, Skype ou autre service occupe le port `80` | Arrêter le service concurrent ou passer Apache sur `8080` (`httpd.conf`) |
| MySQL ne démarre pas (`Port 3306 in use`) | Autre instance MariaDB/MySQL active | Arrêter l'autre service Windows via `services.msc` |
| Erreur d'installation PrestaShop sur PHP 8.3 | Version PrestaShop 8.0–8.2 incompatible PHP 8.2+ | Utiliser **PrestaShop 9.0** ou un profil **PHP 8.1** |
| Erreur `Allowed memory size exhausted` | `memory_limit` trop bas dans `php.ini` | Passer `memory_limit = 512M` et redémarrer Apache |
| `node server.js` : `EADDRINUSE :::3000` | Un ancien serveur tourne déjà sur le port `3000` | Fermer l'ancien terminal ou définir `PORT=3001 npm start` |
| Téléchargement PrestaShop bloqué en TP | Filtrage réseau local / pare-feu | Télécharger depuis un réseau ouvert ou clé USB officielle (vérifier SHA-256) |

**Tableau L.2** — *Guide de dépannage rapide pour le lancement des deux TP en local.*


<!-- PAGE_BREAK -->

# PARTIE V — ANALYSE CRITIQUE, ENJEUX SOCIO-ÉCONOMIQUES ET PERSPECTIVES

## 5.1 Synthèse des compétences techniques et méthodologiques acquises

La réalisation et l'audit critique croisé des deux travaux pratiques ont permis de consolider un socle de compétences directement transférable vers l'ingénierie des systèmes d'information, la science des données et l'architecture logicielle :

1. **Administration d'environnements web locaux :** compréhension de la pile Apache / PHP / MariaDB sous XAMPP, gestion des ports réseau (80/8080, 3306), activation sélective des extensions PHP (`curl`, `gd`, `intl`, `zip`, `openssl`, `pdo_mysql`, `dom`), isolation de schémas par préfixe (`tp5wp_`) et vérification d'en-têtes HTTP (`200 OK` vs `302 Found`).
2. **Ingénierie et audit des bases de données relationnelles :** comparaison concrète entre un modèle EAV générique (`posts`/`postmeta`) et un modèle métier fortement normalisé (`ps_*`), gestion des interclassements Unicode (`utf8mb4`), compréhension de l'intégrité historique des prix facturés et préservation des données existantes (`test_table`).
3. **Architecture logicielle et modularité :** analyse des patrons *Observer* (hooks WordPress et PrestaShop), MVC, **Symfony / CQRS**, séparation stricte entre noyau logiciel et personnalisation graphique, et migration pragmatique d'un thème PHP éditorial vers une architecture **Node.js / Express + EJS** exécutable hors environnement WordPress.
4. **Sécurité et conformité :** mise en pratique du principe du moindre privilège (RBAC), gestion sécurisée des secrets (isolation hors documentation publique), politique de sauvegarde préalable avant écriture (`pre-install-wordpress-20261218-095802`), désactivation de l'indexation locale (`blog_public=0`) et sensibilisation au RGPD dans les formulaires et lettres d'information.
5. **Esprit critique et hygiène documentaire :** capacité à auditer des artefacts réels, détecter un faux fichier `.docx`, repérer des incohérences arithmétiques (`449,10 MAD` vs `1 258,20 MAD`), vérifier binaires et dimensions PNG, et documenter honnêtement les limites sans recourir à des affirmations invérifiables.

## 5.2 Analyse critique croisée des deux projets

Un regard scientifique sans complaisance sur l'ensemble du dépôt met en lumière quatre constats transversaux qui dépassent le simple cadre technique de WordPress et PrestaShop :

**Premier constat : l'écart entre le plan prescriptif et l'état vérifié.** Tant pour le TP5 (*INCOMPLET*) que pour le TP6 (*NON RÉALISÉ* d'après la fiche de configuration), une distance notable sépare la richesse des guides pédagogiques et l'état réellement exécuté sur le poste local. Cette situation illustre un biais classique des projets informatiques : la confusion entre la rédaction d'une spécification (facile et rapide) et son exécution, son intégration et son test reproductible sur un environnement réel.

**Deuxième constat : la fragilité des processus documentaires non vérifiés.** L'inspection binaire a révélé que des fichiers texte Markdown avaient été renommés en `.docx` aussi bien dans l'historique initial du TP5 (corrigé depuis) que dans l'état actuel du TP6 (`TP6_PRESTASHOP/documentation/rapport_TP6.docx`). De surcroît, plusieurs fichiers du TP6 (`FINAL_SUMMARY.md` vs `fiche_configuration.md`) se contredisent frontalement sur la question pourtant binaire de l'installation effective. Dans un contexte professionnel ou scientifique, la documentation doit être **générée ou validée à partir de l'état réel du système** (*single source of truth*), idéalement via des vérifications automatisées (Playwright, CI/CD, contrôles de signatures de fichiers).

**Troisième constat : la négligence des détails numériques et contextuels.** Les incohérences mineures relevées dans les documents TP6 (erreur de calcul `449,10 MAD` au lieu de `1 258,20 MAD`, écarts sur les pourcentages de prix barrés `-9,81 %` vs `-10 %`, domaine algérien `.dz` appliqué à une université marocaine, coquilles « Dirigent marocain » et « Sourise », divergence Apache 2.4.58 vs 2.4.71) montrent combien la relecture croisée rigoureuse reste indispensable, particulièrement lorsqu'on s'appuie sur des brouillons assistés par des outils automatisés.

**Quatrième constat : l'importance de la continuité d'environnement et de la gestion des versions.** L'évolution rapide de PHP (8.3.37) crée des frictions concrètes avec des branches logicielles légèrement antérieures (PrestaShop 8.0), tandis que la transition de WordPress vers le *Full Site Editing* invalide des procédures historiques (`nav-menus.php`). La conteneurisation (**Docker / Docker Compose**) permettrait de figer de façon reproductible la version exacte de PHP, d'Apache et de MariaDB propre à chaque projet.

## 5.3 Lecture critique au prisme du Sujet 5 : économie numérique et économie de l'attention

Les deux plateformes analysées constituent des laboratoires concrets permettant d'incarner les concepts théoriques du **Sujet 5**.

Du côté de **l'économie de l'attention**, la conception même d'un site vitrine éditorial comme *Culture Digitale SDIA* (hiérarchie visuelle du *hero*, contrastes chromatiques, boutons d'appel à l'action *Découvrir les formations* / *Nous contacter*, extraits calibrés à 24 mots, temps de lecture estimé) et celle d'une boutique e-commerce comme *SDIA Tech Store* (carrousel promotionnel, prix barrés créant un effet d'ancrage cognitif, urgence perçue par les faibles stocks affichés, bouton *Ajouter au panier* coloré en cyan `#1ABC9C`) démontrent que l'ergonomie web est indissociable d'une architecture de captation et d'orientation du regard. Toutefois, une conception éthique — défendue dans les articles du prototype éditorial TP5 — privilégie la **clarté, la sobriété et la maîtrise des choix par l'utilisateur**, à l'opposé des interfaces manipulatrices (*dark patterns*).

Du côté des **modèles économiques des plateformes et de la souveraineté numérique**, WordPress.org et PrestaShop illustrent l'équilibre délicat des écosystèmes open source : la liberté du code source protège l'organisation contre le verrouillage propriétaire (*vendor lock-in*) et garantit la propriété des bases de données (`tp5wp_*`, `ps_*`), mais la dépendance aux extensions payantes, aux places de marché (*Addons*) et aux services cloud tiers réintroduit progressivement des mécanismes de rente économique et de concentration.

Enfin, du côté de la **protection des données personnelles et du RGPD**, le contraste entre un site vitrine minimal (désactivation des moteurs `blog_public=0`, absence de pisteurs publicitaires) et une boutique en ligne (adresses, historiques d'achats, newsletter, paiements) souligne le principe de **minimisation des données** : toute collecte doit poursuivre une finalité légitime, explicite et proportionnée, s'appuyer sur un consentement libre et révocable (opt-in newsletter) et être protégée par des mesures techniques proportionnées (chiffrement TLS, contrôle d'accès RBAC, durées de conservation limitées).

## 5.4 Perspectives d'amélioration technique des deux réalisations

Pour transformer ces deux travaux d'étude en plateformes réellement prêtes pour une validation académique complète — voire une mise en production pilote au sein de la Faculté des Sciences de Meknès — un plan d'action priorisé s'impose :

- **Pour le TP5 (WordPress) :** activer le thème **Twenty Twenty-Four** (ou finaliser et corriger le débordement horizontal mobile du thème personnalisé *Culture Digitale SDIA*), créer et publier les cinq pages dédiées et les trois articles thématiques (ou importer les six pages et cinq articles déjà structurés dans le dépôt), créer et tester les comptes `editeur_sdia` et `auteur_sdia` avec captures de refus d'accès, installer et configurer **WPForms Lite** et **Wordfence Security**, produire les deux captures manquantes (`09_wpforms.png` et `10_wordfence.png`), optimiser les trois images supérieures à 200 Ko vers le format **WebP** et reconfigurer les permaliens propres sans `/index.php/`.
- **Pour le TP6 (PrestaShop) :** déployer dans un environnement conteneurisé **Docker Compose** (PHP 8.1 ou 8.2 avec PrestaShop 8.2.x vérifié par SHA-256), exécuter intégralement les 6 étapes d'installation, supprimer `/install/` et renommer `/admin/`, créer la structure réelle (*SDIA Tech Store*, domaine `.ac.ma`), saisir les 6 catégories et 10 produits avec règles fiscales HT/TTC explicites, créer le groupe *Étudiants* (-10 %) et les 3 clients, définir au moins un transporteur (ex. retrait gratuit campus + livraison nationale), exécuter les 2 commandes tests avec factures/BL PDF conformes (`1 258,20 MAD` pour la commande 1), et archiver des captures d'écran numérotées sans saut ni contradiction.
- **Pour la sécurité en production (TP5 et TP6) :** hébergement Linux durci, certificat **HTTPS Let's Encrypt**, comptes MariaDB dédiés non-`root`, sauvegardes externes automatisées chiffrées avec tests périodiques de restauration, serveur SMTP authentifié (SPF/DKIM/DMARC), et conformité d'accessibilité **WCAG 2.1 niveau AA**.

## 5.5 Intégration de l'intelligence artificielle dans les CMS modernes

Pour des étudiants en **Master SDIA (Sciences des Données et Intelligence Artificielle)**, l'étape naturelle au-delà de l'administration classique d'un CMS consiste à concevoir des extensions intelligentes respectueuses des données et des principes éthiques (OCDE, UNESCO) :

1. **Recherche sémantique et RAG (*Retrieval-Augmented Generation*) :** remplacer la recherche SQL par mot-clé (`LIKE '%terme%'`) par des plongements vectoriels (*embeddings*) stockés dans une base vectorielle (pgvector, Qdrant) afin de permettre aux étudiants d'interroger les articles du portail *Culture Digitale SDIA* ou le catalogue *SDIA Tech Store* en langage naturel, avec citation vérifiable des sources.
2. **Aide éditoriale et accessibilité augmentée :** génération assistée (sous supervision humaine obligatoire) de brouillons de métadescriptions SEO, de résumés accessibles, de traductions multilingues (français / arabe / anglais) et de textes alternatifs `alt` pertinents pour les médias des galeries.
3. **Modération et cybersécurité intelligentes :** détection de commentaires indésirables (alternatives souveraines à Akismet), analyse comportementale des journaux HTTP pour repérer les tentatives de force brute ou d'injection sur `/wp-login.php` et le Back Office PrestaShop, et détection d'anomalies sur les commandes e-commerce (fraude potentielle ou abus de codes promotionnels).
4. **Recommandations responsables :** concevoir des moteurs de recommandation transparents et explicables (filtrage collaboratif ou basé sur le contenu) optimisant l'**utilité réelle** et la diversité des produits ou articles proposés, plutôt que la seule maximisation compulsive du temps passé.

## 5.6 Automatisation et analyse des données e-commerce

Un écosystème CMS ou e-commerce génère naturellement un patrimoine de données structurées directement exploitable par les méthodes de la **Data Science** et de la **Business Intelligence (BI)** :

- **Pipelines ETL et entrepôt analytique :** extraction périodique et anonymisée (conformément au RGPD) des tables `ps_orders`, `ps_order_detail`, `ps_customer_group` et `ps_stock_mvt` vers un schéma en étoile analytique (sans jamais surcharger la base transactionnelle de production), alimentant des tableaux de bord **Matomo** (alternative respectueuse de la vie privée) ou **Metabase / Power BI**.
- **Indicateurs clés de pilotage (KPI) :** suivi du taux de conversion par catégorie et appareil (desktop vs mobile), du panier moyen comparé entre clients *Standard* et *Étudiants*, du taux d'abandon de panier par étape du tunnel de commande, et de la marge nette réelle après remise et frais de port.
- **Modélisation prédictive :** prévision de la demande par série chronologique pour optimiser les seuils de réapprovisionnement des références critiques (telles que les composants informatiques à faible stock comme la RTX 3060), segmentation dynamique RFM (*Récence, Fréquence, Montant*) pour des campagnes newsletter ciblées sur base de consentement explicite, et analyse prédictive du risque de désengagement (*churn*).

<!-- PAGE_BREAK -->

# CONCLUSION GÉNÉRALE

Au terme de cet ouvrage consacré à l'étude approfondie, à l'audit factuel et à la comparaison de **WordPress** (TP5) et de **PrestaShop** (TP6), il est possible d'apporter une réponse précise et argumentée à la problématique initiale.

D'une part, la confrontation technique des deux plateformes démontre qu'elles ne sont nullement interchangeables, bien qu'elles partagent le même socle serveur LAMP/XAMPP (Apache, PHP, MariaDB). **WordPress 7.2**, héritier d'une architecture événementielle souple et enrichi de l'éditeur de blocs Gutenberg/FSE, s'impose comme une référence pour la publication éditoriale, les portails universitaires et la gestion de la connaissance. **PrestaShop 8.x**, bâti sur une architecture hybride Legacy/Symfony et un schéma relationnel fortement normalisé de plus de deux cents tables, répond avec rigueur aux invariants complexes du commerce électronique : gestion de déclinaisons, tarification par groupe, stocks, fiscalité HT/TTC, transporteurs, états de commandes et facturation séquentielle.

D'autre part, le protocole d'audit factuel appliqué à l'ensemble des fichiers du dépôt a mis en évidence la valeur irremplaçable de la preuve vérifiable en ingénierie informatique. Pour le **TP5**, l'environnement local XAMPP et l'installation WordPress 7.2 (**Culture Digitale SDIA**) sont bel et bien opérationnels et corroborés par douze captures PNG valides (dix desktop 1100 × 700 px et deux mobiles d'un prototype de thème sur mesure), tout en demeurant **INCOMPLETS** au regard des contenus, rôles, extensions WPForms/Wordfence et thème attendus. Pour le **TP6**, l'audit a permis de lever une contradiction critique entre un résumé optimiste accompagné d'un faux fichier `.docx` et la fiche de configuration attestant que **l'installation PrestaShop n'a pas été réalisée**, tout en identifiant des incohérences précises (erreur arithmétique sur la commande 1 : `1 258,20 MAD` réels contre `449,10 MAD` indiqués, domaine `.dz`, numérotation des captures, risque de compatibilité PHP 8.3 / PrestaShop 8.0).

Enfin, au prisme du **Sujet 5** (*Économie du numérique et économie de l'attention*), ces deux projets rappellent qu'un étudiant de Master SDIA doit dépasser la simple maîtrise instrumentale des logiciels. Concevoir un site web ou une boutique en ligne implique d'arbitrer entre performance et sobriété, ouverture open source et dépendance aux extensions payantes, efficacité commerciale et respect de l'attention ou de la vie privée des utilisateurs (RGPD). Les perspectives d'évolution — conteneurisation reproductible par Docker, durcissement sécuritaire, recherche sémantique RAG, recommandations responsables et analyse décisionnelle des données e-commerce — ouvrent ainsi un champ de recherche et d'ingénierie directement inscrit au cœur de la formation en Sciences des Données et Intelligence Artificielle.


<!-- PAGE_BREAK -->

# ANNEXES

## Annexe A — Inventaire exhaustif et audit binaire des captures d'écran

### A.1 Captures réelles vérifiées du TP5 (WordPress)

Toutes les captures ci-dessous ont été inspectées physiquement dans `TP5_WORDPRESS/documentation/captures/` par lecture d'en-tête PNG et vérification des dimensions exactes.

| # | Nom de fichier | Poids (octets) | Dimensions (px) | Source réelle / contenu vérifié | Inscrite dans `CAPTURES_INVENTAIRE.md` |
|---:|---|---:|---:|---|---|
| 1 | `01_accueil.png` | 22 003 | 1100 × 700 | Site public WP 7.2 — *Culture Digitale SDIA* (article de démarrage) | Oui (Valide) |
| 2 | `02_tableau_de_bord.png` | 63 337 | 1100 × 700 | Tableau de bord admin (`admin_sdia`, WP 7.2, `Ipsum`, `blog_public=0`) | Oui (Valide) |
| 3 | `03_pages_wordpress.png` | 37 056 | 1100 × 700 | Liste des pages (1 publiée, 1 brouillon) | Oui (Valide) |
| 4 | `04_edition_page.png` | 74 214 | 1100 × 700 | Éditeur Gutenberg (*Page d'exemple*, 182 mots, slug `page-d-exemple`) | Oui (Valide) |
| 5 | `05_articles.png` | 35 593 | 1100 × 700 | Liste des articles (*Bonjour tout le monde !*) | Oui (Valide) |
| 6 | `06_categories.png` | 55 590 | 1100 × 700 | Catégories (*Non classé*, compteur 1) | Oui (Valide) |
| 7 | `07_menus.png` | 23 123 | 1100 × 700 | Éditeur de navigation par blocs (*Principal*, vide de liens) | Oui (Valide) |
| 8 | `08_extensions.png` | 53 384 | 1100 × 700 | Extensions (*Akismet 5.7.2* et *Hello Dolly 1.7.2*, inactives) | Oui (Valide) |
| 9 | `09_wpforms.png` | — | — | **Absente** — extension WPForms Lite non installée | Oui (Manquante) |
| 10 | `10_wordfence.png` | — | — | **Absente** — extension Wordfence non installée | Oui (Manquante) |
| 11 | `11_utilisateurs.png` | 34 124 | 1100 × 700 | Comptes (`admin_sdia` unique, rôle Administrateur) | Oui (Valide) |
| 12 | `12_apparence.png` | 74 967 | 1100 × 700 | Thèmes (`Ipsum` actif ; TT25, TT24, TT23 inactifs) | Oui (Valide) |
| 13 | `13_accueil_mobile.png` | 870 798 | 563 × 9566 | Prototype thème *Culture Digitale SDIA* (débordement horizontal visible) | Non (ajout sur disque) |
| 14 | `14_menu_mobile.png` | 39 556 | 585 × 1266 | Menu mobile déplié du prototype *Culture Digitale SDIA* | Non (ajout sur disque) |

**Tableau A.1** — *Inventaire physique et binaire des captures d'écran du TP5 WordPress.*

### A.2 État des captures du TP6 (PrestaShop)

| Répertoire attendu | Fichiers attendus | Fichiers présents sur disque | Constat |
|---|---|---|---|
| `TP6_PRESTASHOP/captures/` | 17 (`FINAL_SUMMARY.md`) ou 19 (`README.md`, saut du n°12 au n°14) | **0 fichier** (répertoire absent) | Aucune preuve visuelle disponible car PrestaShop n'a pas été installé |

**Tableau A.2** — *État vérifié des captures d'écran du TP6 PrestaShop.*

### A.3 Photographies thématiques disponibles dans le dépôt (médias éditoriaux TP5)

En complément des captures d'écran d'administration, six photographies thématiques issues du répertoire `TP5_WORDPRESS/assets/images/` (crédits Unsplash documentés dans l'ancien script `finalize_wordpress.php`) illustrent les domaines traités par *Culture Digitale SDIA* et sont servies par l'application migrée Node.js dans `public/images/` :

![Photographie thématique — Intelligence artificielle (intelligence-artificielle.jpg, 318 Ko)](/public/images/intelligence-artificielle.jpg)

![Photographie thématique — Économie numérique et échanges mondiaux (economie-numerique.jpg, 169 Ko)](/public/images/economie-numerique.jpg)

![Photographie thématique — Data Science et développement (data-science.jpg, 164 Ko)](/public/images/data-science.jpg)

![Photographie thématique — Économie de l'attention et réseaux sociaux (attention-reseaux.jpg, 156 Ko)](/public/images/attention-reseaux.jpg)

![Photographie thématique — Cybersécurité et protection des données (cybersecurite.jpg, 242 Ko)](/public/images/cybersecurite.jpg)

![Photographie thématique — Apprentissage numérique et transformation pédagogique (apprentissage-numerique.jpg, 202 Ko)](/public/images/apprentissage-numerique.jpg)

<!-- PAGE_BREAK -->

## Annexe B — Fiches de paramètres techniques vérifiés (sans secrets)

Conformément aux règles de sécurité informatique, aucun mot de passe, jeton, clé d'API ni contenu des répertoires `private/` n'est reproduit dans le présent ouvrage.

| Paramètre | TP5 — WordPress (VÉRIFIÉ) | TP6 — PrestaShop (SPÉCIFIÉ / NON INSTALLÉ) |
|---|---|---|
| Dossier local XAMPP | `C:\xampp\htdocs\wordpress` | `C:\xampp\htdocs\sdia-tech-store` (partiel/non installé) |
| URL locale | `http://localhost/wordpress/` | `http://localhost/sdia-tech-store/` (non opérationnel) |
| Base de données | `wordpress_sdia` | `sdia_tech_store_db` (`utf8mb4_general_ci`) |
| Préfixe de tables | `tp5wp_` | `ps_` (par défaut) |
| Serveur Apache | 2.4.71 | 2.4.58 (indiqué dans doc TP6 — divergence à vérifier) |
| PHP | 8.3.37 | 8.3.37 (risque de compatibilité avec PS 8.0) |
| MariaDB | 10.11.19 | 10.11.19 |
| Version CMS | WordPress 7.2 | PrestaShop 8.0 (non installée) |
| Compte administrateur | `admin_sdia` (secret isolé dans `private/`) | `admin` (spécifié, non créé) |
| Indexation publique | Désactivée (`blog_public=0`) | Non applicable (non installé) |
| Permaliens | `/index.php/%year%/%monthnum%/%day%/%postname%/` | URLs amicales prévues (non activées) |
| Thème actif | `ipsum` (TT24, TT25, TT23 installés) | `Classic` prévu (non configuré) |
| Extensions / modules actifs | Aucun (*Akismet*, *Hello Dolly* inactifs) | Aucun (*SEO*, *Newsletter*, *COD*, *Wire* non installés) |
| Sauvegarde préalable | `pre-install-wordpress-20261218-095802` | Non documentée |

**Tableau B.1** — *Synthèse comparative des fiches de configuration TP5 et TP6 (expurgée de tout secret).*

## Annexe C — Arborescences réelles des projets et de la migration Node.js

```text
/ (racine du dépôt importé et migré)
├── package.json                       # Dépendances Express + EJS (migration Node.js)
├── server.js                          # Serveur HTTP Express sur le port 3000
├── data/
│   └── siteData.js                    # Contenus portés depuis finalize_wordpress.php (mémoire)
├── views/                             # Templates EJS convertis depuis TP5_WORDPRESS/theme/
│   ├── partials/ (header.ejs, footer.ejs)
│   ├── front-page.ejs, page.ejs, single.ejs, archive.ejs, index.ejs, 404.ejs
├── public/
│   ├── assets/css/site.css            # Feuille de style originale du prototype Culture Digitale SDIA
│   ├── assets/js/site.js              # Script de navigation mobile accessible (aria-expanded)
│   └── images/                        # 6 images thématiques JPEG (156 Ko à 318 Ko)
├── TP5-Guide-WordPress.md
├── TP6-Guide-PrestaShop.md
├── TP5_WORDPRESS/
│   ├── AUDIT_INITIAL.md, CHECKLIST_REMISE.md, FINAL_SUMMARY.md, RAPPORT_FINAL.md
│   ├── assets/images/ (6 JPEG thématiques)
│   ├── documentation/
│   │   ├── captures/ (12 fichiers PNG valides : 01..08, 11..14)
│   │   ├── CAPTURES_INVENTAIRE.md, CHECKLIST_REMISE.md
│   │   ├── fiche_configuration.md / .docx (valides Word 2007+)
│   │   └── rapport_TP5.md / .docx (valides Word 2007+)
│   └── private/ (accès restreint — non reproduit)
├── TP6_PRESTASHOP/
│   ├── FINAL_SUMMARY.md, README.md
│   ├── documentation/
│   │   ├── fiche_configuration.md     # Atteste : installation PrestaShop NON RÉALISÉE
│   │   └── rapport_TP6.docx           # Texte Markdown UTF-8 (faux DOCX)
│   └── private/ (accès restreint — non reproduit)
└── RAPPORT_FINAL_TP5_TP6/             # Livrables finaux générés par cet ouvrage
    ├── RAPPORT_FINAL_TP5_TP6.docx
    ├── RAPPORT_FINAL_TP5_TP6.pdf
    ├── RAPPORT_FINAL_TP5_TP6.md
    ├── TABLE_DES_MATIERES.md
    ├── BIBLIOGRAPHIE.md
    └── RAPPORT_VALIDATION.md
```

*Remarque :* lors de l'importation du dépôt dans l'environnement d'exécution Node.js 22, les anciens dossiers PHP `TP5_WORDPRESS/theme/` et `TP5_WORDPRESS/tools/` ont été migrés vers `views/`, `data/siteData.js` et `server.js`, puis supprimés pour éviter toute pollution de code source non exécutable.

<!-- PAGE_BREAK -->

## Annexe D — Extraits de code représentatifs

### D.1 Exemple de script de navigation mobile accessible (`public/assets/js/site.js`)

Issu directement du thème *Culture Digitale SDIA*, ce script JavaScript minimaliste illustre la gestion accessible du menu hamburger sans dépendance externe :

```javascript
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.nav-toggle');
    const navigation = document.querySelector('.site-nav');

    if (!toggle || !navigation) return;

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        navigation.classList.toggle('is-open', !isOpen);
    });

    navigation.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            toggle.setAttribute('aria-expanded', 'false');
            navigation.classList.remove('is-open');
        }
    });
});
```

### D.2 Extrait de configuration PHP recommandée pour PrestaShop 8.x (`php.ini`)

```ini
; Extensions requises sous XAMPP / PHP pour PrestaShop 8.x
extension=curl
extension=gd
extension=intl
extension=zip
extension=openssl
extension=pdo_mysql
extension=dom
extension=mbstring

; Paramètres mémoire et téléversement adaptés
memory_limit = 256M
upload_max_filesize = 32M
post_max_size = 32M
max_execution_time = 300
```

### D.3 Exemple de route Express / EJS migrée (`server.js`)

```javascript
// Page d'article unique (remplace single.php du thème WordPress)
app.get('/articles/:slug', (req, res) => {
  const article = articlesBySlug.get(req.params.slug);
  if (!article) {
    return res.status(404).render('404', {
      pageTitle: `Article introuvable — ${siteMeta.title}`,
      metaDescription: siteMeta.tagline,
      activeSlug: 'actualites',
    });
  }
  res.render('single', {
    pageTitle: `${article.title} — ${siteMeta.title}`,
    metaDescription: article.metaDescription,
    activeSlug: 'actualites',
    article,
  });
});
```

### D.4 Exemple de requête SQL de contrôle en lecture seule (TP5 — préfixe `tp5wp_`)

```sql
-- Contrôle des options clés sans modification de données
SELECT option_name, option_value
FROM tp5wp_options
WHERE option_name IN ('blogname', 'blog_public', 'template', 'stylesheet', 'permalink_structure');

-- Répartition des types de contenus publiés
SELECT post_type, post_status, COUNT(*) AS total
FROM tp5wp_posts
GROUP BY post_type, post_status
ORDER BY post_type, post_status;
```

## Annexe E — Procédures synthétiques de finalisation et de reprise

### E.1 Liste de finalisation du TP5 (WordPress)

1. Conserver la sauvegarde `pre-install-wordpress-20261218-095802` et effectuer un export SQL récent avant toute modification.
2. Activer le thème **Twenty Twenty-Four** (ou déployer le thème personnalisé *Culture Digitale SDIA* après correction du débordement horizontal CSS à largeur ≤ 480 px).
3. Créer et publier les 5 pages dédiées (*Accueil*, *À propos*, *Formations*, *Galerie*, *Contact*) et configurer *Accueil* comme page statique dans `Réglages → Lecture`.
4. Créer les catégories thématiques et publier les articles requis avec images mises en avant (compressées < 200 Ko / WebP) et liens internes/externes.
5. Créer les comptes `editeur_sdia` (Éditeur) et `auteur_sdia` (Auteur) et documenter expérimentalement les restrictions RBAC (refus d'accès à *Extensions* pour Auteur).
6. Installer et configurer **WPForms Lite** (formulaire sur *Contact*) et **Wordfence Security** (pare-feu WAF), supprimer *Hello Dolly* et produire les captures `09_wpforms.png` et `10_wordfence.png`.
7. Mettre à jour `CAPTURES_INVENTAIRE.md` pour intégrer les captures mobiles et revalider la checklist complète.

### E.2 Liste d'exécution complète du TP6 (PrestaShop)

1. Télécharger **PrestaShop 8.2.x** (meilleure compatibilité PHP 8.2/8.3) depuis les releases officielles GitHub ou le site officiel, puis vérifier l'empreinte SHA-256.
2. Activer les extensions PHP requises dans `php.ini` et redémarrer Apache ; vérifier `memory_limit = 256M`.
3. Créer la base `sdia_tech_store_db` (`utf8mb4_general_ci`) et exécuter les 6 étapes de l'assistant web sur `http://localhost/sdia-tech-store/`.
4. Supprimer immédiatement `install/` et renommer `admin/` en un nom privé imprévisible.
5. Configurer la langue (Français), le pays (Maroc), le fuseau (`Africa/Casablanca`), la devise (`MAD`), les règles de TVA explicites (HT/TTC) et corriger l'adresse e-mail en `.ac.ma`.
6. Créer les 6 catégories, les 10 produits (prix barrés exacts, déclinaisons *Clavier Mechanic Pro*), un transporteur (ex. retrait campus + forfait national), le groupe *Étudiants* (-10 %) et les 3 clients.
7. Activer `ps_cashondelivery`, `ps_wirepayment`, `gsitemap` et `ps_emailsubscription` (consentement RGPD).
8. Exécuter les 2 commandes tests et vérifier les totaux exacts (Commande 1 : **`1 258,20 MAD`** hors port ; Commande 2 : **`3 299,00 MAD`** hors port), générer facture PDF et bon de livraison PDF.
9. Réaliser et valider l'intégralité des captures d'écran numérotées sans saut dans `TP6_PRESTASHOP/captures/`, puis régénérer un véritable fichier Word `.docx` cohérent.

<!-- PAGE_BREAK -->

# Références bibliographiques et webographiques

Les références ci-dessous sont exclusivement des publications académiques reconnues, des textes réglementaires officiels et des documentations techniques institutionnelles vérifiables (incluant celles citées dans les sources du projet TP5).

## Ouvrages et articles académiques fondamentaux

1. **Simon, H. A. (1971).** *Designing Organizations for an Information-Rich World*. In M. Greenberger (dir.), *Computers, Communications, and the Public Interest* (pp. 37–72). Baltimore : Johns Hopkins University Press.
2. **Shapiro, C., & Varian, H. R. (1999).** *Information Rules: A Strategic Guide to the Network Economy*. Boston : Harvard Business School Press.
3. **Rochet, J.-C., & Tirole, J. (2003).** Platform Competition in Two-Sided Markets. *Journal of the European Economic Association*, 1(4), 990–1029.
4. **Wu, T. (2016).** *The Attention Merchants: The Epic Scramble to Get Inside Our Heads*. New York : Knopf.
5. **Zuboff, S. (2019).** *The Age of Surveillance Capitalism: The Fight for a Human Future at the New Frontier of Power*. New York : PublicAffairs. (Édition française : *L'âge du capitalisme de surveillance*, Zulma, 2020.)
6. **Gray, M. L., & Suri, S. (2019).** *Ghost Work: How to Stop Silicon Valley from Building a New Global Underclass*. Boston : Houghton Mifflin Harcourt.
7. **Casilli, A. A. (2019).** *En attendant les robots : enquête sur le travail du clic*. Paris : Seuil.

## Rapports institutionnels, éthique et réglementation

3. **OCDE (OECD).** *OECD AI Principles*. Disponible sur : `https://oecd.ai/en/ai-principles`
4. **OCDE (OECD).** *Digital Economy — Topics & Policy Resources*. Disponible sur : `https://www.oecd.org/en/topics/digital-economy.html`
5. **UNESCO (2021).** *Recommandation sur l'éthique de l'intelligence artificielle*. Disponible sur : `https://www.unesco.org/en/artificial-intelligence/recommendation-ethics`
6. **UNESCO.** *Media and Information Literacy (Éducation aux médias et à l'information)*. Disponible sur : `https://www.unesco.org/en/media-information-literacy`
7. **Union européenne (2016).** *Règlement (UE) 2016/679 du Parlement européen et du Conseil — Règlement général sur la protection des données (RGPD)*. EUR-Lex : `https://eur-lex.europa.eu/eli/reg/2016/679/oj`
8. **Commission européenne.** *Digital Markets Act (DMA) — Règlement sur les marchés numériques*. Disponible sur : `https://digital-markets-act.ec.europa.eu/index_en`
9. **CNIL (Commission Nationale de l'Informatique et des Libertés).** *Ressources sur la protection des données personnelles et le consentement*. Disponible sur : `https://www.cnil.fr`
10. **OMS Europe (2024).** *A focus on adolescent social media use and gaming in Europe, central Asia and Canada*. Disponible sur : `https://www.who.int/europe/publications/i/item/9789289060356`

## Référentiels de cybersécurité et confidentialité

11. **NIST (2024).** *The NIST Cybersecurity Framework (CSF) 2.0*. Disponible sur : `https://www.nist.gov/cyberframework`
12. **NIST.** *NIST Privacy Framework: A Tool for Improving Privacy through Enterprise Risk Management*. Disponible sur : `https://www.nist.gov/privacy-framework`
13. **CISA (Cybersecurity and Infrastructure Security Agency).** *Secure Our World — Cybersecurity Guidance*. Disponible sur : `https://www.cisa.gov/secure-our-world`

## Documentations techniques officielles

14. **WordPress.org.** *WordPress Developer Resources — Theme Handbook, Plugin Handbook & Block Editor Handbook*. Disponible sur : `https://developer.wordpress.org/`
15. **WordPress.org.** *Roles and Capabilities Documentation*. Disponible sur : `https://wordpress.org/documentation/article/roles-and-capabilities/`
16. **PrestaShop Project.** *PrestaShop 8 Developer Documentation (Architecture, Symfony, Hooks, Modules, Security)*. Disponible sur : `https://devdocs.prestashop-project.org/8/`
17. **PrestaShop Project.** *System Requirements & PHP Compatibility Charts*. Disponible sur : `https://devdocs.prestashop-project.org/8/basics/installation/system-requirements/`
18. **Symfony.** *Symfony Documentation — Dependency Injection, Routing, Doctrine & CQRS Concepts*. Disponible sur : `https://symfony.com/doc/current/index.html`
19. **PHP Group.** *PHP 8.3 Manual*. Disponible sur : `https://www.php.net/manual/fr/`
20. **MariaDB Foundation.** *MariaDB 10.11 Documentation*. Disponible sur : `https://mariadb.com/kb/en/documentation/`
21. **Apache Friends.** *XAMPP Documentation*. Disponible sur : `https://www.apachefriends.org/`
22. **W3C.** *Web Content Accessibility Guidelines (WCAG) 2.1*. Disponible sur : `https://www.w3.org/TR/WCAG21/`

## Sources primaires internes auditées (dépôt du projet)

23. `TP5-Guide-WordPress.md` — Guide pédagogique TP WordPress (Sujet 5).
24. `TP5_WORDPRESS/AUDIT_INITIAL.md` — Audit initial en lecture seule (18 décembre 2026).
25. `TP5_WORDPRESS/RAPPORT_FINAL.md` — Rapport final TP5 (18 décembre 2026).
26. `TP5_WORDPRESS/documentation/rapport_TP5.md` et `fiche_configuration.md`.
27. `TP5_WORDPRESS/documentation/CAPTURES_INVENTAIRE.md` et `CHECKLIST_REMISE.md`.
28. `TP6-Guide-PrestaShop.md` — Guide pédagogique TP PrestaShop (*TechCampus*).
29. `TP6_PRESTASHOP/README.md` et `TP6_PRESTASHOP/FINAL_SUMMARY.md`.
30. `TP6_PRESTASHOP/documentation/fiche_configuration.md` (constat : installation non réalisée).
31. `TP6_PRESTASHOP/documentation/rapport_TP6.docx` (fichier texte Markdown UTF-8 examiné intégralement).
