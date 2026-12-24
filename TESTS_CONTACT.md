# TESTS CONTACT — PORTAIL MIGRÉ & INSTANCE WORDPRESS WINDOWS

**Date :** 24 décembre 2026

## 1. Tests exécutés sur le portail web migré (`/contact` — Express/EJS)

| ID | Test | Statut | Preuve vérifiée |
|---|---|---|---|
| `C-GET` | Chargement `GET /contact` (HTTP 200, présence carte `.contact-card`) | **`PASS`** | HTTP 200, `contact-card` présent |
| `C-FIELDS` | Présence des 4 champs obligatoires (`name`, `email`, `subject`, `message` tous `required`) | **`PASS`** | 4 champs obligatoires présents |
| `C-INST` | Identité institutionnelle (UMI, Faculté des Sciences Meknès, Master SDIA) | **`PASS`** | Identité UMI / Master SDIA présente |
| `C-NO-SUBJ` | Rejet HTTP `400` si `subject` vide/trop court (< 3 car.) | **`PASS`** | HTTP 400 (objet vide rejeté) |
| `C-BAD-EMAIL` | Rejet HTTP `400` si e-mail invalide | **`PASS`** | HTTP 400 (e-mail invalide rejeté) |
| `C-VALID` | Soumission de test valide (`Test démonstration`) | **`PASS`** | HTTP 200 (confirmation honnête sans SMTP) |
| `C-HONEYPOT` | Piège anti-spam `website` (traitement silencieux HTTP `200`, non stocké) | **`PASS`** | HTTP 200 (piège honeypot actif) |
| `C-RATE` | Limitation de débit (6e envoi rapide → HTTP `429`) | **`PASS`** | 6e envoi HTTP 429 |
| `C-SMTP` | Envoi réel d’e-mail SMTP | **`BLOCKED`** | Aucun serveur SMTP configuré dans le conteneur (message de confirmation honnête affiché) |

## 2. Tests sur `C:\xampp\htdocs\wordpress` (WPForms Lite)

| ID | Test | Statut | Raison |
|---|---|---|---|
| `WP-LOAD` | Chargement de `http://localhost/wordpress/index.php/contact/` | **`BLOCKED`** | Machine Windows inaccessible depuis ce conteneur Linux |
| `WP-ID` | Vérification de la clé JSON `"id"` dans `tp5wp_posts` | **`BLOCKED`** | MySQL `wordpress_sdia` inaccessible ici |
| `WP-WARN` | Disparition des warnings `Classic.php`, `Frontend.php`, `FormSelector.php` | **`BLOCKED`** | PHP/Apache/debug.log inaccessibles ici |
| `WP-SMTP` | Réception effective de l’e-mail de notification | **`BLOCKED`** | SMTP non configuré / inaccessible ici |
| `WP-RESP` | Captures desktop/tablette/mobile dans le navigateur | **`BLOCKED`** | Chromium/Playwright absents dans ce conteneur |

*Aucun résultat non exécuté n’est marqué `PASS`.*
