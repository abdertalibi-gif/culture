# Rapport final — TP5 WordPress

**Mise à jour :** 18 décembre 2026  
**État final : INCOMPLET**

## 1. État réel de WordPress

WordPress est installé dans `C:\xampp\htdocs\wordpress`, sur `http://localhost/wordpress/`. Le titre du site est **Culture Digitale SDIA**. La version constatée dans les fichiers du cœur est **7.2**. La visibilité pour les moteurs de recherche est désactivée (`blog_public=0`).

Le site public répond HTTP 200 et affiche le contenu de démarrage WordPress. L'administration fonctionne dans Edge après authentification; une requête non authentifiée est redirigée vers l'écran de connexion, comportement attendu.

| Domaine | Résultat observé |
|---|---|
| Pages | 2 : « Page d’exemple » publiée et « Politique de confidentialité » en brouillon. Les pages attendues Accueil, À propos, Formations, Contact et Galerie sont absentes comme pages dédiées. |
| Articles | 1 article publié : « Bonjour tout le monde ! ». Les trois articles thématiques attendus sont absents. |
| Catégories | 1 catégorie : « Non classé ». |
| Navigation | 2 objets `wp_navigation` publiés nommés « Principal ». L’éditeur de navigation par blocs est disponible; l’ancien écran `nav-menus.php` échoue avec le thème actif. |
| Extensions | Akismet et Hello Dolly installés, tous deux inactifs; aucune extension active. Wordfence et WPForms Lite sont absents. |
| Formulaire | Aucun formulaire WPForms vérifiable, l’extension est absente. |
| Sécurité | L’état du pare-feu Wordfence ne peut pas être vérifié car Wordfence n’est pas installé. Aucune activation n’est revendiquée. |
| Utilisateurs | Un seul compte, `admin_sdia`, rôle Administrateur. Aucun compte Éditeur ou Auteur n’est présent. |
| Thème | `ipsum` est actif. Twenty Twenty-Four est installé, mais n’est pas le thème actif. |
| Éditeur du site | Écran d’apparence et éditeur de navigation vérifiés dans WordPress. |

Les éléments manquants n’ont pas été créés : aucune page, aucun article, compte, formulaire, extension ou réglage de sécurité n’a été ajouté ou modifié dans le cadre de l’audit.

## 2. Actions réellement exécutées

- Audit initial en lecture seule, puis obtention de l’autorisation explicite avant l’initialisation WordPress.
- Sauvegarde préalable des fichiers WordPress et de la base dans `C:\Users\Abde\wordpress-capture-automation\pre-install-wordpress-20261218-095802`.
- Initialisation WordPress avec le préfixe isolé `tp5wp_`; le contenu préexistant non WordPress de la base a été préservé.
- Configuration du site « Culture Digitale SDIA », création/vérification de l’accès administrateur et désactivation de l’indexation publique.
- Conservation du secret administrateur dans un fichier local à accès restreint; le mot de passe n’est pas inclus dans les livrables.
- Audit des pages, articles, catégories, navigation, extensions, comptes et thème; captures réalisées avec Microsoft Edge et Playwright.
- Aucun contenu de page ou d’article n’a été réécrit.

## 3. Captures

**10 captures PNG valides sur 12.** Elles sont dans [documentation/captures/](./documentation/captures/) et ont été contrôlées comme PNG ouvrables de 1100 × 700 pixels.

Présentes : `01_accueil.png`, `02_tableau_de_bord.png`, `03_pages_wordpress.png`, `04_edition_page.png`, `05_articles.png`, `06_categories.png`, `07_menus.png`, `08_extensions.png`, `11_utilisateurs.png`, `12_apparence.png`.

Manquantes :

- `09_wpforms.png` — WPForms Lite et son écran/formulaire réel sont absents.
- `10_wordfence.png` — Wordfence et son tableau de bord de sécurité sont absents.

Aucun écran factice ou doublon n’a été créé. Les métadonnées et validations fichier par fichier figurent dans [l’inventaire des captures](./documentation/CAPTURES_INVENTAIRE.md).

## 4. Documents et sauvegardes

- Rapport : [documentation/rapport_TP5.md](./documentation/rapport_TP5.md) et [rapport_TP5.docx](./documentation/rapport_TP5.docx).
- Configuration : [documentation/fiche_configuration.md](./documentation/fiche_configuration.md) et [fiche_configuration.docx](./documentation/fiche_configuration.docx).
- Checklists : [CHECKLIST_REMISE.md](./CHECKLIST_REMISE.md) et [documentation/CHECKLIST_REMISE.md](./documentation/CHECKLIST_REMISE.md).
- Audit initial historique : [AUDIT_INITIAL.md](./AUDIT_INITIAL.md).
- Inventaire : [documentation/CAPTURES_INVENTAIRE.md](./documentation/CAPTURES_INVENTAIRE.md).
- Sauvegarde documentaire antérieure : `C:\Users\Abde\wordpress-capture-automation\pre-edit-backup-2026-12-18`.

## 5. Tests finaux

| Vérification | Résultat |
|---|---|
| Site public | Réussi : HTTP 200; page WordPress réelle affichée. |
| Administration | Réussi dans Edge après authentification; capture du tableau de bord obtenue. |
| Contenus et rôles | Résultats réels contrôlés dans WordPress et la base; limites listées ci-dessus. |
| Extensions et sécurité | État des extensions vérifié; Wordfence/WPForms absents, donc leurs tableaux de bord ne sont pas testables. |
| Thème et navigation | Écran des thèmes et éditeur de navigation par blocs observés. |
| Captures | 10/10 fichiers présents décodés et signature PNG valide; 1100 × 700. Deux écrans indisponibles pour cause d’extensions absentes. |
| DOCX | Les deux livrables mis à jour sont contrôlés comme archives Word avec XML de document lisible. |

## 6. Problèmes non résolus et conclusion

Le site reste un WordPress de démarrage, non le site vitrine requis. Il manque les cinq pages dédiées, les trois articles thématiques, les comptes Éditeur/Auteur, WPForms et son formulaire, Wordfence, et l’activation de Twenty Twenty-Four. Les deux captures associées aux extensions absentes ne peuvent donc pas être produites honnêtement. L’écran classique des menus n’est pas disponible avec le thème actif; la capture 07 montre l’éditeur de navigation réellement présent.

**Conclusion : le TP5 est INCOMPLET.** L’environnement est installé et documenté, mais plusieurs exigences de contenu, d’extensions, de rôles, de thème et de captures restent à satisfaire. Elles n’ont pas été changées sans autorisation.
