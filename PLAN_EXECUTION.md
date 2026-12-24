# PLAN D’EXÉCUTION ET SUIVI — FINAL COMPLETION TP5 + TP6

**Date :** 24 décembre 2026 — Master SDIA-S7 (Université Moulay Ismaïl, Meknès)

| Phase | Action prévue | Exécution réelle | Statut |
|---:|---|---|---|
| 1 | Audit complet (`AUDIT_FINAL_INITIAL.md`, `INVENTAIRE_FICHIERS.md`, `PLAN_EXECUTION.md`) | Fichiers, DOCX XML, PDF, PNG/JPG, outils, secrets et Git audités | `PASS` |
| 2 | Sauvegarde vérifiée SHA-256 (`.backups/final-completion-2026-12-24/`) | **89 fichiers** copiés et vérifiés via `sha256sum -c` | `PASS` |
| 3 | TP5 WordPress local (`C:\xampp\htdocs\wordpress`) | Instance Windows 18/12 documentée (12 PNG valides) ; PHP/MySQL absents ici → WPForms/Wordfence/Éditeur/Auteur à finaliser sous Windows | `PARTIAL` |
| 4 | TP6 PrestaShop (`SDIA Tech Store`) | Non installé (`php`, `apache2`, `mariadb`, `docker` absents) ; matrice PHP 8.3 corrigée (PS 9.0 ou PHP 8.1) ; calcul commande 1 corrigé (`1 258,20 MAD`) | `BLOCKED` |
| 5 | Audit & durcissement du portail web migré (Express/EJS) | 10 pages au menu principal, 8 articles (3 Sujet 5 + 5 originaux), *honeypot*, *rate limiting* 5 req/10 min, en-têtes HTTP sûrs, protection *path traversal* | `PASS` |
| 6 | Documentation académique (MD, DOCX, PDF, checklists, README) | `RAPPORT_FINAL_TP5_TP6` (**86 p.**), `rapport_TP5` (**2 p.**), `rapport_TP6` (**2 p.**), tous validés en ZIP/XML et `%PDF-` | `PASS` |
| 7 | Tests automatisés (`scripts/qa_verify.mjs`) | **21 `PASS`, 0 `FAIL`, 3 `BLOCKED`** consignés dans `TESTS_TP5.md`, `TESTS_TP6.md`, `TESTS_GENERAUX.md` | `PASS` |
| 8 | Nettoyage secrets & préparation Git | `.gitignore` actif, occurrences actives `AdminPass2026!` supprimées de `TP6_PRESTASHOP/README.md` | `PASS` |
| 9 | Commit & Push vers `git@github.com:abdertalibi-gif/culture.git` | Aucun `.git/` ni clé SSH dans ce conteneur ; action manuelle (ou bouton GitHub AI Studio) requise | `BLOCKED` |

## Procédure manuelle recommandée hors conteneur

1. **GitHub (depuis votre poste connecté ou via le panneau GitHub de l’atelier) :** vérifier `git status`, `git diff`, confirmer l’absence de `private/`, `.backups/`, `.env`, `*.sql`, puis `git commit -m "feat: finalize TP5 WordPress and TP6 PrestaShop deliverables"` et `git push origin main`.
2. **TP5 WordPress local (XAMPP Windows) :** activer *Twenty Twenty-Four* (ou corriger le débordement mobile du thème sur mesure), publier les pages/articles Sujet 5, créer et tester les rôles *Éditeur* et *Auteur*, installer *WPForms Lite* et *Wordfence*, puis capturer `09_wpforms.png` et `10_wordfence.png`.
3. **TP6 PrestaShop local (XAMPP Windows / Docker) :** installer **PrestaShop 9.0** (`memory_limit = 512M` pour PHP 8.3.37) ou **PrestaShop 8.1/8.2** sous PHP 8.1, créer les 6 catégories, 10 produits fictifs, 3 clients, groupe *Étudiants* (−10 %), 2 commandes (`1 258,20 MAD` et `3 299,00 MAD`), paiements et modules, puis prendre les 19 captures authentiques.
