# INVENTAIRE DES FICHIERS — CULTURE DIGITALE SDIA (TP5 + TP6)

**Date :** 24 décembre 2026  
**Remarque de confidentialité :** le contenu des répertoires `private/` n’est jamais affiché ni inclus dans les exports GitHub (exclu via `.gitignore`).

## 1. Racine & configuration

| Fichier | Rôle |
|---|---|
| `README.md` | Présentation principale du dépôt, accès aux rapports, état vérifié TP5/TP6 et guide GitHub |
| `package.json`, `bun.lock`, `metadata.json`, `.env.example` | Métadonnées Node.js / Express / EJS / PDFKit / DOCX |
| `.gitignore` | Protection des secrets (`private/`, `.backups/`, `.env`, `*.sql`, `node_modules/`) |
| `server.js` | Serveur Express/EJS durci (en-têtes sûrs, *honeypot*, *rate limiting* `/contact`, téléchargements allowlistés `/rapport/*`) |
| `AUDIT_INITIAL_COMPLET.md`, `AUDIT_FINAL_INITIAL.md` | Audits factuels complets |
| `INVENTAIRE_FICHIERS.md`, `PLAN_EXECUTION.md` | Inventaire structuré et plan d’exécution tracé |
| `TESTS_TP5.md`, `TESTS_TP6.md`, `TESTS_GENERAUX.md` | Rapports de tests QA (`PASS`, `FAIL`, `BLOCKED`, `NOT TESTED`) |
| `RAPPORT_FINAL_TP5_TP6.pdf` | Copie historique racine (2 pages, conservée sans suppression) |

## 2. Application portail migré (*Culture Digitale SDIA*)

| Dossier / Fichier | Contenu |
|---|---|
| `data/siteData.js` | Métadonnées, navigation (10 pages principales), catégories, galerie, 6 pages de base, 5 articles originaux |
| `data/sujet5Data.js` | 3 catégories, **3 études Master Sujet 5** et 5 pages thématiques dédiées |
| `views/*.ejs` et `views/partials/*.ejs` | Gabarits EJS (`front-page`, `page`, `single`, `archive`, `index`, `rapport`, `404`, `header`, `footer`) |
| `public/assets/css/site.css` | Feuille de style responsive (navigation 10 liens, tableaux comparatifs, diagrammes, cartes POUR/CONTRE, `.hp-field`) |
| `public/assets/js/site.js` | Menu mobile accessible (fermeture `Escape` et clic extérieur) |
| `public/images/*.jpg` (6 fichiers) | Visuels JPEG vérifiés (signatures `ffd8ff`) |
| `public/assets/aistudio/Travail___realiser_Culture_Digital_S7_70f53709.pdf` | Énoncé officiel (10 pages PDF) |

## 3. Dossier TP5 WordPress (`TP5_WORDPRESS/`)

| Chemin | État / Rôle |
|---|---|
| `TP5_WORDPRESS/documentation/rapport_TP5.{md,docx,pdf}` | Rapport TP5 synchronisé (PDF 2 p. + DOCX OpenXML valide) |
| `TP5_WORDPRESS/documentation/fiche_configuration.{md,docx}` | Fiche technique de l’instance WordPress Windows (18/12/2026) |
| `TP5_WORDPRESS/documentation/CAPTURES_INVENTAIRE.md` | Inventaire binaire vérifié (**12 PNG valides** + 2 absentes) |
| `TP5_WORDPRESS/documentation/captures/*.png` (12 PNG) | `01`–`08`, `11`–`12` (1100×700) + `13` (563×9566) & `14` (585×1266) |
| `TP5_WORDPRESS/CHECKLIST_REMISE.md`, `documentation/CHECKLIST_REMISE.md` | Checklists alignées sur l’état vérifié |
| `TP5_WORDPRESS/AUDIT_INITIAL.md`, `RAPPORT_FINAL.md`, `FINAL_SUMMARY.md`, `README_ANCIEN.md` | Historiques conservés intact |
| `TP5_WORDPRESS/assets/images/*.jpg` (6 fichiers) | Copie source des 6 visuels |
| `TP5_WORDPRESS/private/` | **Exclu de Git** (identifiants locaux) |

## 4. Dossier TP6 PrestaShop (`TP6_PRESTASHOP/`)

| Chemin | État / Rôle |
|---|---|
| `TP6_PRESTASHOP/documentation/rapport_TP6.{md,docx,pdf}` | Rapport factuel TP6 (PDF 2 p. + DOCX OpenXML valide) |
| `TP6_PRESTASHOP/documentation/fiche_configuration.md` | Paramètres cibles corrigés (PS 9.0 / PHP 8.1, commande 1 = `1 258,20 MAD`) |
| `TP6_PRESTASHOP/documentation/CAPTURES_INVENTAIRE.md` | Liste unifiée 01–19 (**0/19** disponibles — non installé) |
| `TP6_PRESTASHOP/FINAL_SUMMARY.md` | Résumé rectifié (sans faux « 17/17 » ni mot de passe en clair) |
| `TP6_PRESTASHOP/README.md` | Guide complet nettoyé des mots de passe d’exemple |
| `TP6_PRESTASHOP/private/` | **Exclu de Git** |

## 5. Rapport académique consolidé & automatisation

| Chemin | Rôle |
|---|---|
| `RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.pdf` | **86 pages A4** (3 314 001 B, `drift: 0`) |
| `RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.docx` | **OpenXML valide** (2 741 735 B, 2 454 paragraphes, 47 tableaux) |
| `RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.md` | Source Markdown complète (~28 720 mots) |
| `RAPPORT_FINAL_TP5_TP6/TABLE_DES_MATIERES.md`, `BIBLIOGRAPHIE.md`, `RAPPORT_VALIDATION.md` | Table des matières synchronisée, **36 références**, contrôle qualité |
| `report_src/*.md` & `report_src/build_docs.mjs` | Sources modulaires et générateur 3 passes |
| `scripts/build_tp_docs.mjs` | Générateur PDF/DOCX autonome pour TP5 et TP6 |
| `scripts/qa_verify.mjs` | Suite QA automatisée (HTTP, liens, sécurité, binaires, secrets) |

## 6. Sauvegardes locales (exclues de Git)

- `.backups/pre-sujet5-2026-12-24/` (avant ajout Sujet 5)
- `.backups/pre-finalisation-TP5-TP6-2026/` (**78 fichiers**, `INVENTAIRE_SHA256.txt`)
- `.backups/final-completion-2026-12-24/` (**89 fichiers**, `INVENTAIRE_SHA256.txt`, SHA-256 : `491ad54b7a3442bf77b5683d73c1fcee8854382b56c4c3dcc9dea29817ffe7f3`)
