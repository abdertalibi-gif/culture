# CORRECTIONS CONTACT — PORTAIL MIGRÉ & PROCÉDURE WINDOWS WPFORMS

**Date :** 24 décembre 2026

---

## 1. Corrections réellement exécutées et vérifiées (portail migré Express/EJS)

| Fichier modifié | Correction effectuée |
|---|---|
| `data/siteData.js` | Ajout du bloc institutionnel complet (*Université Moulay Ismaïl — Faculté des Sciences, Meknès, Maroc*, *Master SDIA-S7*) sans inventer d’adresse e-mail, avec mention transparente du stockage en mémoire (sans SMTP). |
| `server.js` | Champ **`subject` (Objet du message) rendu obligatoire** (`3–150` caractères) côté serveur ; message d’erreur français précisant les 4 champs obligatoires ; message de succès précisant honnêtement qu’aucun e-mail SMTP n’est envoyé. Conservation du *honeypot* (`website`), du *rate limit* (`5 req / 10 min` → HTTP `429`), du limiteur de charge (`100kb`) et des en-têtes de sécurité. |
| `views/page.ejs` | Restructuration en carte académique `.contact-card` avec les 4 champs obligatoires marqués `*`, `aria-describedby`, `autocomplete`, `role="alert"`/`role="status"`, `aria-live="polite"`, `minlength`/`maxlength` HTML5 et champ *honeypot* caché. |
| `public/assets/css/site.css` | Styles responsives modernes (grille 2 colonnes Nom/E-mail sur ordinateur → 1 colonne sur mobile `< 680 px`), contrastes nets, focus clavier `:focus-visible`, bouton d’envoi professionnel avec état `:hover`. |

---

## 2. Procédure exacte à exécuter localement sur Windows (`C:\xampp\htdocs\wordpress`)

> **Important :** les commandes ci-dessous n’ont **pas** été exécutées depuis ce conteneur Linux (inaccessible). Exécutez-les dans **PowerShell** et **phpMyAdmin** sur votre poste Windows afin de corriger l’origine réelle des avertissements `Undefined array key "id"` **sans modifier le cœur de WPForms Lite**.

### Étape A — Sauvegarde préalable obligatoire (PowerShell)

```powershell
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$bk = "C:\xampp\backups\contact-wpforms-$stamp"
New-Item -ItemType Directory -Force -Path $bk | Out-Null

# 1. Export base wordpress_sdia (remplacer le chemin si besoin)
C:\xampp\mysql\bin\mysqldump.exe -u root wordpress_sdia > "$bk\wordpress_sdia.sql"

# 2. Archive wp-content + wp-config.php
Compress-Archive -Path "C:\xampp\htdocs\wordpress\wp-content","C:\xampp\htdocs\wordpress\wp-config.php" -DestinationPath "$bk\wp-content-config.zip"

# 3. Empreintes SHA-256
Get-FileHash "$bk\wordpress_sdia.sql","$bk\wp-content-config.zip" -Algorithm SHA256 | Out-File "$bk\SHA256SUMS.txt"
Get-Content "$bk\SHA256SUMS.txt"
```

### Étape B — Vérifier les versions réelles et la page Contact (SQL en lecture seule)

Exécuter dans phpMyAdmin sur la base **`wordpress_sdia`** (préfixe **`tp5wp_`**) :

```sql
-- 1. Identifier les formulaires WPForms existants et vérifier si "id" est présent dans le JSON
SELECT ID, post_title, post_status,
       JSON_VALID(post_content) AS json_valide,
       JSON_EXTRACT(post_content, '$.id') AS json_id
FROM tp5wp_posts
WHERE post_type = 'wpforms';

-- 2. Inspecter le shortcode ou bloc WPForms utilisé sur la page Contact
SELECT ID, post_title, post_status, post_content
FROM tp5wp_posts
WHERE post_name = 'contact' AND post_type = 'page';
```

### Étape C — Corriger la cause racine (sans toucher aux fichiers du plugin)

1. **Si `json_id` est `NULL` ou différent de `ID`** : ouvrir le formulaire dans **WPForms → Tous les formulaires**, vérifier les 4 champs (*Nom complet*, *Adresse e-mail*, *Objet du message*, *Message* — tous **Requis**) puis cliquer sur **Enregistrer** (WPForms réécrit automatiquement un JSON valide contenant `"id"`).
2. **Si le bloc/shortcode de la page Contact est vide ou invalide** : éditer la page *Contact* (`Pages → Contact`), supprimer uniquement l’ancien bloc WPForms cassé, réinsérer le bloc **WPForms** en sélectionnant le formulaire réel existant (ou `[wpforms id="<ID_REEL>" title="false"]`), puis **Mettre à jour**.
3. **Mettre à jour WPForms Lite** depuis *Extensions → Extensions installées* vers la dernière version officielle compatible WordPress 7.2 et PHP 8.3.37 (après la sauvegarde de l’Étape A).

### Étape D — Configuration sécurisée de `wp-config.php` (journaux actifs, aucun warning public)

Vérifier dans `C:\xampp\htdocs\wordpress\wp-config.php` (avant la ligne *« That's all, stop editing! »*) :

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
@ini_set( 'display_errors', 0 );
```

Les avertissements éventuels restent tracés dans `C:\xampp\htdocs\wordpress\wp-content\debug.log` sans jamais s’afficher aux visiteurs.

### Étape E — Notifications & SMTP (à vérifier localement)

1. Dans **WPForms → Paramètres du formulaire → Notifications**, renseigner une adresse destinataire réelle appartenant à l’utilisateur, définir **Reply-To** sur le champ *Adresse e-mail* du visiteur, et un objet clair (ex. `[Culture Digitale SDIA] {field_id="objet"}`).
2. **Attention sous XAMPP Windows :** la fonction PHP `mail()` ne délivre **pas** d’e-mail sans serveur SMTP. Installer un plugin SMTP reconnu (ex. *WP Mail SMTP*) avec un compte SMTP authentifié ou utiliser un outil local de capture (*Mailpit* / *Papercut*) pour tester réellement la réception sans envoyer de faux messages.
