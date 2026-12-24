# Rapport de réalisation — TP5 WordPress

**Master SDIA-S7 — Culture digitale**  
**Constat local :** 18 décembre 2026  
**État de remise : INCOMPLET**

## 1. Objet et méthode

Le TP vise un site vitrine WordPress pour le Département d’Informatique, accompagné de pages, d’articles, d’une navigation, de comptes à rôles distincts, d’extensions, de captures et d’une documentation. Le présent rapport sépare l’état effectivement constaté des exigences non réalisées; il ne présente pas le contenu modèle d’un site comme résultat.

L’audit initial a trouvé WordPress non configuré. Après autorisation explicite, une sauvegarde complète des fichiers et de la base a été faite avant l’installation. Le site a ensuite été installé dans `C:\xampp\htdocs\wordpress`, avec le préfixe isolé `tp5wp_`. L’audit final s’appuie sur les pages WordPress rendues dans Edge, des contrôles HTTP et une inspection en lecture seule des tables/options nécessaires.

## 2. Environnement et installation

Windows 10 (`DESKTOP-HN7JN88`), XAMPP, Apache 2.4.71, PHP 8.3.37 et MariaDB 10.11.19 sont constatés. WordPress 7.2 est présent. Node.js 22.23.1, npm 11.18.0, Playwright 1.66.1 et Microsoft Edge ont servi à l’automatisation des captures.

Le titre du site est « Culture Digitale SDIA ». L’utilisateur `admin_sdia` a le rôle Administrateur. La visibilité pour les moteurs de recherche est désactivée. Le mot de passe généré a été conservé localement, avec des droits d’accès limités; il n’est pas reproduit dans ce rapport.

La sauvegarde antérieure à l’installation se trouve dans `C:\Users\Abde\wordpress-capture-automation\pre-install-wordpress-20261218-095802`.

## 3. Contenus, navigation et extensions

| Élément contrôlé | Constat |
|---|---|
| Pages | « Page d’exemple » publiée; « Politique de confidentialité » en brouillon. Les cinq pages demandées comme pages dédiées sont absentes. |
| Articles | Un seul article publié : « Bonjour tout le monde ! ». Les trois articles thématiques demandés sont absents. |
| Catégorie | « Non classé ». |
| Navigation | Deux objets de navigation publiés nommés « Principal ». L’éditeur de navigation par blocs est disponible; l’ancien écran de menus est incompatible avec le thème actif. |
| Extensions | Akismet et Hello Dolly sont installés et inactifs; aucune extension n’est active. |
| WPForms | Absent; aucun formulaire réel vérifiable. |
| Wordfence | Absent; pare-feu et état de sécurité non vérifiables. |
| Utilisateurs | Un Administrateur; aucun Éditeur ni Auteur. |
| Thème | `ipsum` actif. Twenty Twenty-Four est installé mais non actif. |

Aucun contenu de page/article, compte, plugin ou thème n’a été modifié dans le cadre de la vérification.

## 4. Captures et documentation

Dix des douze captures demandées ont été obtenues depuis le vrai site et le vrai écran d’administration dans Microsoft Edge via Playwright. Elles sont des PNG ouvrables de 1100 × 700 pixels. Les deux captures manquantes correspondent aux interfaces WPForms et Wordfence; ces extensions sont absentes. Les détails et preuves de validation sont dans [l’inventaire des captures](./CAPTURES_INVENTAIRE.md).

Les fichiers Markdown et DOCX du rapport et de la fiche de configuration sont alignés sur les résultats de l’audit. Les anciens DOCX mal étiquetés ont été remplacés plus tôt dans cette mission par des archives Word valides; les deux versions sont maintenant mises à jour.

## 5. Tests et limites

- Site public : HTTP 200 et contenu WordPress de démarrage visibles.
- Administration : authentification et tableau de bord vérifiés dans Edge.
- Contenu, rôles, catégorie, thème et extensions : valeurs réelles contrôlées.
- Site Editor / navigation : interface par blocs disponible; l’écran historique `nav-menus.php` retourne une erreur avec le thème courant.
- Images : signature PNG, dimensions et ouverture contrôlées pour les dix fichiers.
- Wordfence, WPForms et formulaire : impossibles à tester tant que les extensions sont absentes.

## 6. Conclusion

L’installation locale et l’accès administrateur fonctionnent, mais le site est encore un site de démarrage. Il manque les pages et articles thématiques, deux rôles, les deux extensions et leurs contrôles, ainsi que l’activation du thème attendu. La remise demeure **INCOMPLÈTE**; les exigences restantes ne sont pas présentées comme réalisées.

Voir le [rapport final détaillé](../RAPPORT_FINAL.md), la [fiche de configuration](./fiche_configuration.md) et les [checklists](./CHECKLIST_REMISE.md).
