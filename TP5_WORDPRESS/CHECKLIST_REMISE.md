# Checklist de remise — TP5 WordPress

**Mise à jour :** 24 décembre 2026  
**Statut global :** **PARTIAL** — Instance WordPress Windows (18/12/2026) : *INCOMPLET* · Portail web migré *Culture Digitale SDIA* (24/12/2026) : *PASS*

## 1. Instance WordPress Windows (`C:\xampp\htdocs\wordpress` — audit du 18/12/2026)

- [x] `PASS` — WordPress 7.2 initialisé après autorisation, avec sauvegarde préalable.
- [x] `PASS` — Site public HTTP 200 et tableau de bord administrateur vérifiés dans Edge.
- [x] `PASS` — Indexation publique désactivée (`blog_public=0`).
- [ ] `PARTIAL` — Pages et articles thématiques publiés directement dans l’instance WordPress Windows.
- [ ] `BLOCKED` — Comptes Éditeur et Auteur sur WordPress PHP (un seul Administrateur présent).
- [ ] `BLOCKED` — Installation et test de WPForms Lite et Wordfence (absents).
- [ ] `PARTIAL` — Activation du thème *Twenty Twenty-Four* (`ipsum` actif).

## 2. Portail web migré *Culture Digitale SDIA* (Express / EJS — 24/12/2026)

- [x] `PASS` — 10 pages demandées intégrées dans la navigation principale (`Accueil` à `Contact`).
- [x] `PASS` — 3 études Master Sujet 5 publiées (+ 5 articles originaux = 8 articles).
- [x] `PASS` — Formulaire `/contact` durci (*honeypot*, limite 5 req/10 min, validation stricte) et en-têtes HTTP sûrs.
- [x] `PASS` — Tests automatisés QA exécutés (`TESTS_TP5.md`, `TESTS_GENERAUX.md`).

## 3. Captures TP5 (`TP5_WORDPRESS/documentation/captures/`)

- [x] **12 PNG authentiques validés** : `01`–`08`, `11`–`12` (1100×700 px) + `13_accueil_mobile.png` (563×9566 px) et `14_menu_mobile.png` (585×1266 px).
- [ ] **2 captures absentes** : `09_wpforms.png` et `10_wordfence.png` (extensions absentes ; aucune image fabriquée).

## 4. Livrables documentaires

- [x] `PASS` — `rapport_TP5.md`, `rapport_TP5.docx` (OpenXML valide, 17 entrées ZIP) et `rapport_TP5.pdf` (2 pages).
- [x] `PASS` — `fiche_configuration.md` et `fiche_configuration.docx` (OpenXML valide).
- [x] `PASS` — `CAPTURES_INVENTAIRE.md` mis à jour sur 12/14 captures réelles.
