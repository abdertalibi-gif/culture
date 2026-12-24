# TESTS QA GÉNÉRAUX — Sécurité, Livrables, Sauvegardes & Git

**Exécution :** 24 décembre 2026 (script `scripts/qa_verify.mjs`)

| ID | Test | Statut | Détail / Preuve |
|---|---|---|---|
| `TG-PDF-HTTP` | Livraison inline du rapport PDF (/rapport/pdf) | **PASS** | 3314001 octets, 86 pages |
| `TG-TRAV` | Protection contre path traversal sur /rapport/download/ | **PASS** | HTTP 404 |
| `BIN-RAPPORT_FINAL_TP5_TP6.pdf` | Signature valide : RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.pdf | **PASS** | 3314001 octets, 86 p. |
| `BIN-RAPPORT_FINAL_TP5_TP6.docx` | Signature valide : RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.docx | **PASS** | 2741735 octets |
| `BIN-rapport_TP5.pdf` | Signature valide : TP5_WORDPRESS/documentation/rapport_TP5.pdf | **PASS** | 61721 octets, 2 p. |
| `BIN-rapport_TP5.docx` | Signature valide : TP5_WORDPRESS/documentation/rapport_TP5.docx | **PASS** | 13436 octets |
| `BIN-rapport_TP6.pdf` | Signature valide : TP6_PRESTASHOP/documentation/rapport_TP6.pdf | **PASS** | 57553 octets, 2 p. |
| `BIN-rapport_TP6.docx` | Signature valide : TP6_PRESTASHOP/documentation/rapport_TP6.docx | **PASS** | 13034 octets |
| `TG-IMGS` | Intégrité des images publiques (public/images/) | **PASS** | 6/6 images valides |
| `TG-BACKUP` | Sauvegarde préalable + inventaire SHA-256 | **PASS** | 78 fichiers inventoriés |
| `TG-SECRETS` | Audit anti-fuite de mots de passe / clés API | **PASS** | 9 fichiers contrôlés, 0 fuite |
| `TG-BROWSER` | Tests console navigateur headless / captures automatiques | **BLOCKED** | Chromium/Playwright absents dans ce conteneur |
| `TG-GIT` | Inspection distante GitHub et git push | **BLOCKED** | Répertoire .git absent dans le conteneur |
