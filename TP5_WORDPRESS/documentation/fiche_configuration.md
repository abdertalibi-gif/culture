# Fiche de configuration — TP5 WordPress

**État constaté :** 18 décembre 2026 — **TP5 INCOMPLET**

## Environnement

| Élément | Valeur constatée |
|---|---|
| Ordinateur | `DESKTOP-HN7JN88` |
| Système | Windows 10 |
| WordPress | `C:\xampp\htdocs\wordpress` |
| URL locale | `http://localhost/wordpress/` |
| Base | `wordpress_sdia` |
| Serveur | Apache 2.4.71, PHP 8.3.37, MariaDB 10.11.19 |
| Version WordPress | 7.2, selon le cœur installé |
| Node.js / npm / Playwright | 22.23.1 / 11.18.0 / 1.66.1 |
| Navigateur d’automatisation | Microsoft Edge installé, capture visible via Playwright |

## Configuration WordPress observée

| Paramètre | Valeur / état |
|---|---|
| Titre | Culture Digitale SDIA |
| Utilisateur administrateur | `admin_sdia` — rôle Administrateur |
| Compte Éditeur / Auteur | Absent |
| Indexation par moteurs de recherche | Désactivée (`blog_public=0`) |
| Thème actif | `ipsum` |
| Twenty Twenty-Four | Installé, non actif |
| Permaliens | `/index.php/%year%/%monthnum%/%day%/%postname%/` |
| Extensions actives | Aucune |
| Akismet / Hello Dolly | Installés, inactifs |
| WPForms Lite / Wordfence | Absents |

Le secret du compte administrateur n’est pas inclus dans cette fiche. Il est conservé séparément sur le poste, avec des droits d’accès restreints.

## Contenu réel

- Pages : « Page d’exemple » publiée; « Politique de confidentialité » en brouillon.
- Article publié : « Bonjour tout le monde ! ».
- Catégorie : « Non classé ».
- Navigation : deux objets `wp_navigation` publiés nommés « Principal »; l’ancien écran `nav-menus.php` ne fonctionne pas avec le thème actif. L’éditeur de navigation par blocs est disponible.
- Formulaire : aucun formulaire WPForms vérifiable.
- Sécurité : aucun état Wordfence vérifiable; l’extension est absente.

Les pages Accueil, À propos, Formations, Contact et Galerie ainsi que les trois articles thématiques attendus n’ont pas été constatés. Aucun contenu n’a été créé pendant l’audit.

## Sauvegarde, captures et tests

- Sauvegarde préalable des fichiers et de la base : `C:\Users\Abde\wordpress-capture-automation\pre-install-wordpress-20261218-095802`.
- Site public : HTTP 200; affichage de la page réelle vérifié.
- Administration : accès authentifié dans Edge vérifié.
- Captures : 10 PNG réels validés, chacun 1100 × 700; les captures WPForms et Wordfence sont indisponibles, leurs extensions étant absentes.
- Détails des fichiers : [inventaire complet](./CAPTURES_INVENTAIRE.md).

**Conclusion : l’installation et la configuration de base fonctionnent, mais le TP5 reste INCOMPLET.**
