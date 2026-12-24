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
