# AUDIT INITIAL COMPLET — TP5 WORDPRESS & TP6 PRESTASHOP

**Projet :** Master SDIA-S7 — Module *Culture digitale* — Sujet 5 : *Économie du numérique et économie de l’attention*  
**Établissement :** Université Moulay Ismaïl — Faculté des Sciences, Meknès (AU 2026–2027)  
**Date de l’audit :** 24 décembre 2026  
**Méthode :** Inspection en lecture seule des fichiers locaux, des signatures binaires PNG/JPEG/PDF/DOCX, de la configuration Git et des outils disponibles dans le conteneur d’exécution. Aucun mot de passe, e-mail personnel ni secret n’est reproduit.

---

## 1. État du dépôt Git et de l’environnement d’exécution

| Élément | Valeur observée | Statut |
|---|---|---|
| Dépôt Git local (`.git/`) | Absent dans le répertoire de travail (`fatal: not a git repository`) | `BLOCKED` |
| Dépôt distant demandé (`git@github.com:abdertalibi-gif/culture.git`) | Non interrogeable ni modifiable depuis ce conteneur (pas de `.git` ni de clé SSH/jeton) | `BLOCKED` |
| Système d’exécution actif | Linux x86_64 gVisor (`4.19.0-gvisor`) | Vérifié |
| Node.js / npm | Node.js `v22.24.0` (dépendances : `express`, `ejs`, `pdfkit`, `docx`) | `PASS` |
| Python 3 / Ghostscript / Git / curl / unzip | Présents | `PASS` |
| PHP (`php`) | **ABSENT** | `BLOCKED` |
| Serveur web Apache (`apache2` / `httpd`) | **ABSENT** | `BLOCKED` |
| Base de données MySQL / MariaDB | **ABSENT** | `BLOCKED` |
| Docker (`docker`) | **ABSENT** | `BLOCKED` |
| Navigateur headless (`chromium` / `google-chrome`) | **ABSENT** | `BLOCKED` |
| LibreOffice / Pandoc / wkhtmltopdf | **ABSENT** | `BLOCKED` |

**Conséquence directe vérifiée :** l’exécution réelle de WordPress (PHP/MySQL) et l’installation/exécution de PrestaShop (PHP/MariaDB) sont **techniquement impossibles** à l’intérieur de ce conteneur Linux. En revanche, le portail éditorial **Culture Digitale SDIA** (migré en Node.js / Express / EJS) est pleinement opérationnel sur le port `3000`, et tous les livrables documentaires (Markdown, DOCX OpenXML, PDF PDFKit) ainsi que les tests HTTP/sécurité/intégrité y sont exécutables et vérifiables.

---

## 2. Tableau de conformité initial (avant finalisation du 24/12/2026)

| Exigence | TP | État réel | Preuve vérifiée | Action prévue |
|---|---|---|---|---|
| Sauvegarde préalable complète | TP5/TP6 | Partiel (`.backups/pre-sujet5-2026-12-24/` existant) | Répertoire présent | Créer `.backups/pre-finalisation-TP5-TP6-2026/` + `INVENTAIRE_SHA256.txt` |
| Fichier `.gitignore` (protection secrets) | Global | **Absent** | Racine inspectée | Créer `.gitignore` excluant `private/`, `.backups/`, `.env`, `*.sql` |
| Installation WordPress Windows (historique 18/12) | TP5 | Partiel (démarrage seul) | `TP5_WORDPRESS/documentation/fiche_configuration.md` (WP 7.2, PHP 8.3.37, `tp5wp_`) | Conserver trace historique distincte ; ne jamais modifier ni prétendre l’avoir relancée |
| Pages WordPress dédiées (historique 18/12) | TP5 | **Incomplet** (2 pages par défaut) | `03_pages_wordpress.png`, `fiche_configuration.md` | Documenter l’écart avec le portail migré |
| Pages du portail migré *Culture Digitale SDIA* | TP5 (portail) | **12 pages opérationnelles** (10 pages demandées dans le menu + `actualites`, `confidentialite`) | `data/siteData.js`, `data/sujet5Data.js` | Intégrer les **10 pages demandées** dans la navigation principale |
| 3 articles académiques Sujet 5 | TP5 (portail) | **Publiés** (+ 5 articles originaux = 8) | `data/sujet5Data.js` | Vérifier exhaustivité, liens et citations |
| Comptes Admin / Éditeur / Auteur | TP5 | **Incomplet** (1 Admin seul sur WP local ; pas d’auth sur portail migré) | `11_utilisateurs.png`, `fiche_configuration.md` | Documenter honnêtement ; ne pas exposer `private/` |
| Extensions WPForms Lite & Wordfence | TP5 | **Absentes** sur WP local | `08_extensions.png`, `CAPTURES_INVENTAIRE.md` | Durcir réellement le formulaire `/contact` et les en-têtes HTTP du portail migré |
| Captures TP5 authentiques | TP5 | **12 PNG valides sur disque** (`01`–`08`, `11`–`14`) | Signature PNG + dimensions Python | Mettre à jour `CAPTURES_INVENTAIRE.md` (inclure `13` et `14`, signaler `09` et `10` absentes) |
| Documentation `rapport_TP5.pdf` | TP5 | **Absent** | `TP5_WORDPRESS/documentation/` | Générer `rapport_TP5.pdf` et synchroniser `.md`/`.docx` |
| Installation PrestaShop | TP6 | **Non installé** | `fiche_configuration.md` + PHP/MariaDB absents du conteneur | Documenter blocage + compatibilité PHP officielle |
| Compatibilité PHP 8.3.37 / PrestaShop 8.0 | TP6 | **Incohérence critique détectée** | PrestaShop 8.0–8.2 limité à **PHP 7.2.5–8.1** (`devdocs.prestashop-project.org`) | Corriger documentation : utiliser **PHP 8.1** (pour PS 8.x) ou **PrestaShop 9.0** (PHP 8.1–8.4) |
| Catégories & 10 produits fictifs | TP6 | **Non créés** (définis sur papier uniquement) | `fiche_configuration.md` | Corriger erreurs (« Sourise » → « Souris ») et marquer explicitement « planifiés, non créés » |
| Clients, groupe Étudiants (-10 %) & 2 commandes | TP6 | **Non créés** + erreur de calcul détectée | `fiche_configuration.md` l. 105 : « Clavier + SSD = 449,10 MAD » | Corriger calcul exact : `(499 + 899) × 0,90 = 1 258,20 MAD` |
| Modules SEO & Newsletter / Paiements | TP6 | **Non installés** | `fiche_configuration.md` | Conserver l’état honnête « non installé » |
| Captures TP6 authentiques | TP6 | **0 capture** (dossier `captures/` absent) | `TP6_PRESTASHOP/` | Créer `TP6_PRESTASHOP/documentation/CAPTURES_INVENTAIRE.md` |
| Documentation `rapport_TP6.md` et `.pdf` | TP6 | **Absents** | `TP6_PRESTASHOP/documentation/` | Générer `rapport_TP6.md`, `.pdf` et corriger `FINAL_SUMMARY.md` |
| Rapport général `RAPPORT_FINAL_TP5_TP6/` | Global | **Présent (86 p.)**, mais doublon racine obsolète | `/RAPPORT_FINAL_TP5_TP6.pdf` = **2 pages (156 Ko)** vs dossier = **86 pages (3,31 Mo)** | Préserver l’original racine, synchroniser les sources et régénérer le dossier officiel |
| Fichiers de tests QA automatisés | Global | **Absents** (`TESTS_TP5.md`, `TESTS_TP6.md`, `TESTS_GENERAUX.md`) | Racine inspectée | Créer `scripts/qa_verify.mjs` et produire les 3 rapports de tests |
| Dépôt GitHub / Push final | Global | **Bloqué** | `.git` absent | Fournir la procédure Git sécurisée hors conteneur |

---

## 3. Incohérences, doublons et risques de sécurité relevés

1. **Contradiction majeure dans `TP6_PRESTASHOP/FINAL_SUMMARY.md` :** ce fichier historique affiche « 17/17 tests réussis » et « installation locale effectuée », alors que `TP6_PRESTASHOP/documentation/fiche_configuration.md` établit clairement que PrestaShop n’est **pas installé** (aucun produit, client, commande, module ni capture).
2. **Incompatibilité PHP non signalée :** `README.md` et `FINAL_SUMMARY.md` présentent `PHP 8.3.37` comme compatible avec `PrestaShop 8.0`. Or la documentation officielle PrestaShop (`devdocs.prestashop-project.org`) limite strictement **PrestaShop 8.0–8.2 à PHP 7.2.5–8.1** ; seule la branche **PrestaShop 9.0** prend en charge **PHP 8.1 à 8.4** (avec `memory_limit >= 512 Mo`).
3. **Erreur arithmétique dans `TP6_PRESTASHOP/documentation/fiche_configuration.md` (ligne 105) :** la commande 1 (Fatima, Étudiant −10 %, Clavier 499 MAD + SSD 899 MAD) indiquait **449,10 MAD** (prix du clavier seul remisé) au lieu de **1 258,20 MAD** (`1 398,00 − 139,80`).
4. **Coquilles et doublons documentaires TP6 :** double section `## 4.` dans `fiche_configuration.md`, test `#10` dupliqué et capture `#13` sautée dans `README.md`, orthographe « Sourise » au lieu de « Souris », domaine `.dz` erroné au lieu de `.ma`.
5. **Inventaire incomplet des captures TP5 :** `TP5_WORDPRESS/documentation/CAPTURES_INVENTAIRE.md` ne recensait que 10 fichiers (`01`–`08`, `11`–`12`), omettant les deux captures mobiles réelles présentes et valides sur disque (`13_accueil_mobile.png`, 563×9566 px, et `14_menu_mobile.png`, 585×1266 px).
6. **Doublon de fichier PDF à la racine :** `/RAPPORT_FINAL_TP5_TP6.pdf` (156 476 octets, **2 pages**) est un vestige d’import différent du rapport complet `/RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.pdf` (3 312 830 octets, **86 pages**). Il est conservé sans suppression et identifié clairement.
7. **Hygiène des secrets :** les répertoires `TP5_WORDPRESS/private/` et `TP6_PRESTASHOP/private/` contiennent des fichiers d’identifiants locaux. De plus, `TP6_PRESTASHOP/README.md` et `FINAL_SUMMARY.md` citent des exemples de mots de passe en clair. Aucun de ces secrets ne doit être publié sur GitHub ni reproduit dans les rapports finaux.
8. **Mention de pagination obsolète :** `data/sujet5Data.js` (ligne 97) affichait encore « 81+ p. » au lieu du nombre exact de pages du rapport synchronisé.
