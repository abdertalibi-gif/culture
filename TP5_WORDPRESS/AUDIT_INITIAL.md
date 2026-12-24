# Audit initial — TP5 WordPress

**Date de l'audit :** 18 décembre 2026  
**Ordinateur :** `DESKTOP-HN7JN88`  
**Portée :** contrôles locaux en lecture seule. Aucune installation, configuration WordPress, modification du contenu ou écriture en base n'a été effectuée.

## Résultats vérifiés

| Élément | État observé |
|---|---|
| Dossier WordPress | `C:\xampp\htdocs\wordpress` existe et contient les fichiers du cœur. |
| Configuration WordPress | `wp-config.php` absent; seul `wp-config-sample.php` est présent. |
| Site public | `http://localhost/wordpress/` répond HTTP 302 vers `/wp-admin/setup-config.php`. |
| Administration | `http://localhost/wordpress/wp-admin/` répond HTTP 302 vers `/wp-admin/setup-config.php`. |
| Apache / MySQL | Processus XAMPP `httpd.exe` et `mysqld.exe` présents pendant l'audit. |
| Versions observées | En-tête HTTP Apache 2.4.71 et PHP 8.3.37. WordPress installé : non vérifié. |
| Base `wordpress_sdia` | Présente; une table `test_table`, 0 ligne. Aucun schéma de tables WordPress observé. Requêtes en lecture seule. |
| Thèmes sur disque | Dossiers `twentytwentyfour`, `twentytwentyfive` et `twentytwentythree`; thème actif non vérifié. |
| Extensions sur disque | `akismet` et `hello.php`; dossiers Wordfence et WPForms absents. |
| TP5 | Dossier présent. Documents inventoriés dans [documentation/](./documentation/). |
| Captures | Dossier `documentation\captures` présent et vide. |
| Automation | Node.js 22.23.1, npm 11.18.0, Playwright 1.66.1 importable; Edge installé. Le dossier d'automation existait et était vide. |

## Vérification des éléments attendus

| Élément attendu | État |
|---|---|
| Pages Accueil, À propos, Formations, Contact, Galerie | NON VÉRIFIÉ — aucun WordPress configuré accessible. |
| Articles IA, technologies numériques, compétences numériques | NON VÉRIFIÉ — aucun WordPress configuré accessible. |
| Catégories et menus | NON VÉRIFIÉ |
| Wordfence Security | ABSENT des extensions présentes sur disque; activation non vérifiable. |
| WPForms Lite et formulaire réel | ABSENT des extensions présentes sur disque; formulaire non vérifiable. |
| Comptes Administrateur, Éditeur et Auteur | NON VÉRIFIÉ |
| Twenty Twenty-Four actif | NON VÉRIFIÉ — fichiers du thème présents seulement. |
| Éditeur de site | NON VÉRIFIÉ |

## Documents fournis avant audit

Les fichiers portant l'extension `.docx` commencent par du texte Markdown et ne sont pas des archives DOCX valides. Les sauvegardes des documents d'origine ont été placées dans `C:\Users\Abde\wordpress-capture-automation\pre-edit-backup-2026-12-18`. Certaines affirmations historiques des fichiers existants (installation, contenus, comptes, extensions et tests) ne sont pas corroborées par l'état observé et ne doivent pas être présentées comme des faits vérifiés.

## État historique et addendum après autorisation

Les constatations ci-dessus sont une photographie **antérieure à l'installation**, réalisée en lecture seule le 18 décembre 2026. À la suite de l’autorisation explicite de l’utilisateur, WordPress a été initialisé. Elles ne décrivent donc pas l’état courant.

Avant l’installation, une sauvegarde des fichiers WordPress et de la base a été réalisée dans `C:\Users\Abde\wordpress-capture-automation\pre-install-wordpress-20261218-095802`. Le site a été installé avec un préfixe de tables isolé `tp5wp_`; le contenu préexistant non WordPress de la base a été préservé. L’accès administrateur a été vérifié dans Edge. Le site public répond maintenant HTTP 200 et l’indexation publique est désactivée.

L’état final, contrôlé après l’installation, est consigné dans le [rapport final](./RAPPORT_FINAL.md) et la [fiche de configuration](./documentation/fiche_configuration.md). Résumé : 2 pages (une publiée, une brouillon), 1 article publié, 1 catégorie, un seul compte Administrateur, thème `ipsum` actif, Akismet et Hello Dolly inactifs, WPForms et Wordfence absents. Dix captures PNG valides sur douze sont disponibles; voir l’[inventaire](./documentation/CAPTURES_INVENTAIRE.md). **Le TP5 reste INCOMPLET.**
