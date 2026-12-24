# RAPPORT DE VALIDATION FINALE — PROJET ACADÉMIQUE TP5, TP6 & SUJET 5

**Date de contrôle final :** 24 décembre 2026  
**Sauvegarde finale vérifiée :** `.backups/final-completion-2026-12-24/` (**89 fichiers**)  
**SHA-256 de `INVENTAIRE_SHA256.txt` :** `491ad54b7a3442bf77b5683d73c1fcee8854382b56c4c3dcc9dea29817ffe7f3`  
**Formation :** Master SDIA-S7, Faculté des Sciences, Université Moulay Ismaïl, Meknès (AU 2026–2027)

---

## 1. Livrables documentaires vérifiés (`RAPPORT_FINAL_TP5_TP6/`)

| # | Fichier livré | Format / intégrité vérifiée | Statut |
|---:|---|---|---|
| 1 | `RAPPORT_FINAL_TP5_TP6.pdf` | `%PDF-` valide — **90 pages A4** (`drift: 0`), **3 337 478 octets** (guide lancement p. 71) | `PASS` |
| 2 | `RAPPORT_FINAL_TP5_TP6.docx` | ZIP/OpenXML valide, **2 748 900 octets** (Times New Roman 12 pt, 1,5 interligne) | `PASS` |
| 3 | `RAPPORT_FINAL_TP5_TP6.md` | Markdown UTF-8 intégral (**~29 870 mots**, **47 tableaux**) | `PASS` |
| 4 | `TABLE_DES_MATIERES.md` | Synchronisée avec les **90 pages** (`drift: 0`) | `PASS` |
| 5 | `BIBLIOGRAPHIE.md` | **36 références** vérifiées | `PASS` |
| 6 | `RAPPORT_VALIDATION.md` | Présent rapport de contrôle qualité final | `PASS` |

Livrables complémentaires TP5 & TP6 vérifiés :
- `TP5_WORDPRESS/documentation/rapport_TP5.pdf` (`61 721 B`, 2 p.) & `rapport_TP5.docx` (`13 436 B`, OpenXML valide)
- `TP6_PRESTASHOP/documentation/rapport_TP6.pdf` (`57 553 B`, 2 p.) & `rapport_TP6.docx` (`13 034 B`, OpenXML valide)
- `AUDIT_FINAL_INITIAL.md`, `INVENTAIRE_FICHIERS.md`, `PLAN_EXECUTION.md`, `TESTS_TP5.md`, `TESTS_TP6.md`, `TESTS_GENERAUX.md`, `README.md`

---

## 2. Synthèse factuelle par composant

- **Portail web migré *Culture Digitale SDIA* (Express / EJS) :** `PASS` — **10 pages** dans la navigation principale, **3 études Master Sujet 5** + **5 articles originaux** (8 articles), `/contact` durci (*honeypot*, *rate limiting* 5 req/10 min, validation stricte), en-têtes HTTP sûrs, téléchargements PDF/DOCX/MD protégés contre le *path traversal*.
- **TP5 WordPress local Windows (18/12/2026) :** `PARTIAL` — WordPress 7.2 opérationnel avec **12 captures PNG valides** (`01`–`08`, `11`–`14`) ; thème *Twenty Twenty-Four*, rôles *Éditeur/Auteur*, *WPForms Lite* et *Wordfence* restent à compléter sur poste Windows.
- **TP6 PrestaShop (`SDIA Tech Store`) :** `BLOCKED` — **non installé** (pile PHP/Apache/MariaDB/Docker absente ici) ; **0/19 captures**. Compatibilité officielle corrigée (`PrestaShop 8.0–8.2` limité à PHP 8.1 ; viser **PrestaShop 9.0** avec `memory_limit >= 512M` pour PHP 8.3.37) et calcul commande 1 corrigé (`1 258,20 MAD` hors port).
- **GitHub (`git@github.com:abdertalibi-gif/culture.git`) :** `BLOCKED` dans ce conteneur (`.git/` et clés SSH absents) ; `.gitignore` configuré pour exclure `private/`, `.backups/`, `.env` et dumps SQL.
