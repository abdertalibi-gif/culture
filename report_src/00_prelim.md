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
