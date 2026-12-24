# AUDIT CONTACT — CULTURE DIGITALE SDIA (WPForms Lite & Portail Migré)

**Date :** 24 décembre 2026  
**Établissement :** Université Moulay Ismaïl — Faculté des Sciences, Meknès (Master SDIA)  
**Cible demandée :** `C:\xampp\htdocs\wordpress` (`http://localhost/wordpress/index.php/contact/`)  
**Périmètre réellement accessible :** conteneur Linux gVisor (Node.js v22, Express/EJS).

---

## 1. Accessibilité de l’instance WordPress Windows

| Ressource inspectée | Résultat vérifié | Statut |
|---|---|---|
| Dossier `C:\xampp\htdocs\wordpress` | Inaccessible depuis ce conteneur Linux (`/xampp`, `/c/xampp`, `/mnt/c/xampp` absents) | `BLOCKED` |
| `wp-content/plugins/wpforms-lite/` (`Classic.php`, `Frontend.php`, `FormSelector.php`) | Absent du dépôt et du système de fichiers local | `BLOCKED` |
| Base MySQL/MariaDB `wordpress_sdia` | `mysql`/`mariadb` absents ; aucune connexion possible | `BLOCKED` |
| Runtime PHP & logs Apache/WordPress (`debug.log`) | `php`/`apache2`/`httpd` absents | `BLOCKED` |
| Portail web migré Express/EJS (`/contact`) | Accessible, inspecté, amélioré et testé sur le port `3000` | `PASS` |

**Conséquence stricte :** les versions exactes de WPForms Lite installées sur le poste Windows, l’ID réel du formulaire `wpforms` dans la base `wordpress_sdia`, les réglages SMTP et le fichier `wp-content/debug.log` **ne peuvent pas être lus ni modifiés à distance depuis ce conteneur**. Aucune version ni capture n’est inventée.

---

## 2. Diagnostic technique des avertissements `Undefined array key "id"`

Erreurs signalées sur `http://localhost/wordpress/index.php/contact/` :

- `PHP Warning: Undefined array key "id"` dans `Classic.php` (ligne `44`)
- `PHP Warning: Undefined array key "id"` dans `Frontend.php` (lignes `878`, `974`, `1070`, `1328`)
- `PHP Warning: Undefined array key "id"` dans `FormSelector.php` (ligne `207`)

### Analyse des causes probables (à vérifier sur Windows)

1. **Rigueur PHP 8.x (`PHP 8.3.37` sur XAMPP Windows) :** depuis PHP 8.0, tout accès `$tableau['id']` sur une clé absente lève un *PHP Warning* visible si `WP_DEBUG_DISPLAY` vaut `true`.
2. **Clé `"id"` absente ou invalide dans le JSON du formulaire (`tp5wp_posts.post_content`) :** WPForms stocke chaque formulaire dans `wp_posts` (`post_type = 'wpforms'`). Le JSON de `post_content` **doit** contenir la propriété racine `"id":"<ID>"` correspondant à la colonne `ID`. Lorsqu’un formulaire a été créé ou importé sans cette clé, les trois classes (`FormSelector.php`, `Frontend.php`, `Classic.php`) déclenchent simultanément `Undefined array key "id"`.
3. **Shortcode ou bloc Gutenberg sans attribut `id` valide :** un bloc `wpforms/form-selector` ou un shortcode `[wpforms]` sans `id="..."` (ou pointant vers un ID supprimé / en corbeille) propage un tableau `$form_data` incomplet.
4. **Version ancienne de WPForms Lite incompatible PHP 8.3 :** une version antérieure non mise à jour peut accéder à `$form_data['id']` sans `isset()` / `empty()`.

**Règle respectée :** ne **jamais** modifier les fichiers internes de `wp-content/plugins/wpforms-lite/` ni désactiver le plugin pour masquer le symptôme.

---

## 3. Audit du formulaire Contact sur le portail web migré (`/contact`)

| Contrôle | Avant correction | Écart relevé |
|---|---|---|
| Champs obligatoires | Nom, e-mail et message requis | **Objet du message facultatif** (non conforme aux 4 champs obligatoires) |
| Identité institutionnelle | Localisation courte seulement | Manque la mention explicite *Master Sciences des Données et Intelligence Artificielle (SDIA)* |
| UX/UI & accessibilité | Champs empilés bruts sans aides contextuelles | Absence de carte académique, d’indicateurs `*`, de `aria-describedby` et de styles `:focus-visible` dédiés |
| Message de confirmation | « enregistré pour cette session » | Précision explicite nécessaire qu’**aucun e-mail SMTP** n’est envoyé |
| Sécurité / anti-spam | *Honeypot* + *rate limit* 5 req/10 min + headers HTTP | Déjà opérationnels |
