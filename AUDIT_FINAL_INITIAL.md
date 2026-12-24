# AUDIT FINAL INITIAL — CULTURE DIGITALE SDIA (TP5 + TP6)

**Université :** Université Moulay Ismaïl — Faculté des Sciences de Meknès  
**Formation :** Master SDIA-S7 (AU 2026–2027) — Module *Culture digitale* — **Sujet 5 : Économie du numérique et économie de l’attention**  
**Date du contrôle :** 24 décembre 2026  
**Sauvegarde associée :** `.backups/final-completion-2026-12-24/` (**89 fichiers**, intégrité vérifiée) — SHA-256 de `INVENTAIRE_SHA256.txt` : `491ad54b7a3442bf77b5683d73c1fcee8854382b56c4c3dcc9dea29817ffe7f3`

---

## 1. Environnement technique vérifié

| Composant | État dans ce conteneur Linux | Conséquence |
|---|---|---|
| Node.js `v22.24.0` / Express / EJS | `PASS` (port `3000` actif) | Portail *Culture Digitale SDIA* exécutable et testé |
| Python 3, Ghostscript (`gs`), `git`, `curl`, `unzip` | `PASS` | Contrôles binaires PNG/JPG/PDF/DOCX et rendu QA |
| `php`, `apache2`/`httpd`, `mysql`/`mariadb`, `docker` | `BLOCKED` (absents) | WordPress PHP et PrestaShop non exécutables ici |
| `playwright`, `chromium`, `google-chrome` | `BLOCKED` (absents) | Nouvelles captures navigateur impossibles ici |
| `.git/` et `~/.ssh` | `BLOCKED` (absents) | Inspection distante et `git push` directs impossibles depuis ce conteneur |

---

## 2. Contrôle binaire approfondi des archives DOCX et PDF

| Fichier | Signature / Intégrité | Détails vérifiés | Statut |
|---|---|---|---|
| `RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.pdf` | `%PDF-` valide | **3 314 001 octets**, **86 pages** A4 (`drift: 0`) | `PASS` |
| `RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.docx` | ZIP / OpenXML valide (`bad_crc=None`) | **2 741 735 octets**, 43 entrées, **2 454 paragraphes**, **47 tableaux** | `PASS` |
| `TP5_WORDPRESS/documentation/rapport_TP5.pdf` | `%PDF-` valide | **61 721 octets**, **2 pages** | `PASS` |
| `TP5_WORDPRESS/documentation/rapport_TP5.docx` | ZIP / OpenXML valide (`bad_crc=None`) | **13 436 octets**, 17 entrées, 68 paragraphes, 2 tableaux | `PASS` |
| `TP5_WORDPRESS/documentation/fiche_configuration.docx` | ZIP / OpenXML valide (`bad_crc=None`) | **2 670 octets**, 5 entrées, 15 paragraphes, 0 tableau | `PASS` |
| `TP6_PRESTASHOP/documentation/rapport_TP6.pdf` | `%PDF-` valide | **57 553 octets**, **2 pages** | `PASS` |
| `TP6_PRESTASHOP/documentation/rapport_TP6.docx` | ZIP / OpenXML valide (`bad_crc=None`) | **13 034 octets**, 17 entrées, 60 paragraphes, 1 tableau | `PASS` |
| `public/assets/aistudio/Travail___realiser_Culture_Digital_S7_70f53709.pdf` | `%PDF-` valide | **733 894 octets**, **10 pages** (énoncé officiel) | `PASS` |
| `RAPPORT_FINAL_TP5_TP6.pdf` (racine, import initial) | `%PDF-` valide | **156 476 octets**, **2 pages** (vestige historique préservé) | `PARTIAL` |

---

## 3. Audit de sécurité (détection de secrets)

- Les dossiers sensibles `TP5_WORDPRESS/private/` et `TP6_PRESTASHOP/private/` sont exclus via `.gitignore`.
- Aucune clé API, clé privée SSH/RSA ni mot de passe réel n’a été détecté dans le code ou les rapports.
- Trois occurrences de l’exemple fictif `AdminPass2026!` subsistaient dans `TP6_PRESTASHOP/README.md` (l. 126, l. 908) et l’archive historique `TP5_WORDPRESS/README_ANCIEN.md` (l. 726). Les deux occurrences actives de `TP6_PRESTASHOP/README.md` sont remplacées dans cette passe ; `README_ANCIEN.md` est conservé tel quel comme archive historique.

---

## 4. Synthèse TP5, TP6 et portail migré

- **Portail migré (`server.js`, Express/EJS) :** `PASS` — 10 pages dans la navigation principale, 3 études Master Sujet 5 + 5 articles originaux (8 articles), `/contact` durci (*honeypot*, limite 5 req/10 min → HTTP 429, validation stricte), en-têtes HTTP de sécurité, téléchargements PDF/DOCX/MD protégés contre le *path traversal*.
- **TP5 WordPress local Windows (18/12/2026) :** `PARTIAL` — WordPress 7.2 installé (base `wordpress_sdia`, préfixe `tp5wp_`), **12 PNG authentiques** valides sur disque (`01`–`08`, `11`–`14`), mais **thème `ipsum`**, **WPForms Lite**, **Wordfence**, et comptes **Éditeur/Auteur** absents (`09_wpforms.png` et `10_wordfence.png` manquantes).
- **TP6 PrestaShop (`SDIA Tech Store`) :** `BLOCKED` — **non installé** ; **0/19 captures**. Compatibilité officielle corrigée (`devdocs.prestashop-project.org`) : **PrestaShop 8.0–8.2 est limité à PHP 8.1** ; utiliser **PrestaShop 9.0** (`memory_limit >= 512M`) sur **PHP 8.3.37** ou basculer XAMPP vers PHP 8.1. Erreur de calcul historique commande 1 corrigée (`449,10 MAD` → **`1 258,20 MAD`** hors port).
