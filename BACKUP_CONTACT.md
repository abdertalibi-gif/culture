# BACKUP CONTACT — JOURNAL DES SAUVEGARDES

**Date :** 24 décembre 2026

## 1. Sauvegarde réelle exécutée avant modification du portail migré

- **Dossier :** `.backups/contact-fix-2026-12-24/` (exclu de Git via `.gitignore`)
- **Contenu sauvegardé et vérifié (`sha256sum -c SHA256SUMS.txt` → OK) :**

| Fichier | Empreinte SHA-256 vérifiée |
|---|---|
| `server.js` | `f70944a8a6fa1b467427adb0efbdf9c1d17adf09dea61153656b228f07ced800` |
| `siteData.js` | `d52356a8518738e3b2de22caa57e99278a745736f881878076c35d6b9b88de5e` |
| `page.ejs` | `2d66f511f970baa9329aa94a0da275c9eb91c4f3825246256c66624d94b21ba3` |
| `site.css` | `7676b4fe5531562e2bc152b900ac71a218dc4674ed94ec77f8f4aca820d67536` |

## 2. Sauvegardes antérieures intactes

- `.backups/pre-sujet5-2026-12-24/`
- `.backups/pre-finalisation-TP5-TP6-2026/` (78 fichiers, `INVENTAIRE_SHA256.txt`)
- `.backups/final-completion-2026-12-24/` (89 fichiers, SHA-256 inventaire : `491ad54b7a3442bf77b5683d73c1fcee8854382b56c4c3dcc9dea29817ffe7f3`)

## 3. Sauvegarde Windows (`C:\xampp\htdocs\wordpress` + MySQL `wordpress_sdia`)

- **Statut : `BLOCKED`** — ce conteneur Linux n’a pas accès à `C:\xampp\htdocs\wordpress` ni à MySQL `wordpress_sdia`.
- Avant toute intervention sur votre poste Windows, exécutez le script PowerShell fourni dans `CORRECTIONS_CONTACT.md` (Étape A) pour créer l’export `.sql`, l’archive `wp-content-config.zip` et le fichier `SHA256SUMS.txt`.
