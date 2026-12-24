# Culture Digitale SDIA — TP5 WordPress & TP6 PrestaShop

**Université Moulay Ismaïl — Faculté des Sciences de Meknès**  
**Master SDIA-S7 · Module *Culture digitale* · Année universitaire 2026–2027**  
**Sujet 5 : Économie du numérique et économie de l’attention**

---

## Contenu du projet

1. **Portail éditorial interactif (`server.js`, Express + EJS)** — migration responsive et durcie de *Culture Digitale SDIA* incluant **10 pages dans la navigation principale** (`Accueil`, `À propos`, `Formations`, `Galerie`, `Économie numérique`, `GAFAM`, `Économie de l’attention`, `Microtravail`, `Débat données`, `Contact`), **3 études académiques de niveau Master sur le Sujet 5** et **5 articles originaux** (8 articles au total), un formulaire `/contact` protégé (*honeypot*, limitation de débit 5 req/10 min, validation stricte) et un centre de téléchargement sécurisé (`/rapport`).
2. **Dossier TP5 WordPress (`TP5_WORDPRESS/`)** — documentation synchronisée (`rapport_TP5.md`, `.docx`, `.pdf`), fiche technique, checklist et **12 captures PNG authentiques** (`01`–`08`, `11`–`14`). *Statut de l’instance WordPress Windows (18/12/2026) : **PARTIAL*** (thème `ipsum`, `WPForms Lite`, `Wordfence`, et rôles Éditeur/Auteur à finaliser localement).
3. **Dossier TP6 PrestaShop (`TP6_PRESTASHOP/`)** — audit factuel et spécifications corrigées pour *SDIA Tech Store* (`rapport_TP6.md`, `.docx`, `.pdf`, `fiche_configuration.md`, `CAPTURES_INVENTAIRE.md`). *Statut : **BLOCKED*** (non installé ; **PrestaShop 8.0–8.2 est limité à PHP 8.1** — utiliser **PrestaShop 9.0** avec `memory_limit >= 512M` pour PHP 8.3.37, ou basculer vers PHP 8.1).
4. **Rapport académique consolidé (`RAPPORT_FINAL_TP5_TP6/`)** — **90 pages A4** (`drift: 0`, ~29 870 mots, 18 figures, 47 tableaux, 36 références vérifiables, incluant le **guide pratique de lancement des deux TP** p. 71) disponibles en PDF, DOCX OpenXML valide et Markdown.

## Comment lancer les deux TP

### 1. Portail web migré (*Culture Digitale SDIA* — Node.js / Express)

```bash
npm install
npm start
# Portail : http://localhost:3000
# Rapport PDF : http://localhost:3000/rapport
```

### 2. TP5 — WordPress local (Windows / XAMPP)

1. Ouvrir `C:\xampp\xampp-control.exe`, démarrer **Apache** et **MySQL** (MariaDB).
2. Ouvrir `http://localhost/wordpress/` (site public) et `http://localhost/wordpress/wp-admin/` (back-office).
3. Base de données dans `http://localhost/phpmyadmin/` : `wordpress_sdia` (préfixe `tp5wp_`).

### 3. TP6 — PrestaShop (*SDIA Tech Store* — Windows / XAMPP)

1. **Compatibilité PHP :** sur XAMPP **PHP 8.3.37**, installer **PrestaShop 9.0** (`memory_limit = 512M` dans `php.ini`, extensions `curl`, `gd`, `intl`, `zip`, `mbstring`, `pdo_mysql`, `xml`, `fileinfo`, `openssl`). *PrestaShop 8.0–8.2 est limité à PHP 8.1.*
2. Créer la base `sdia_tech_store_db` (`utf8mb4_general_ci`) dans `http://localhost/phpmyadmin/`.
3. Extraire l’archive officielle dans `C:\xampp\htdocs\sdia-tech-store\` puis lancer `http://localhost/sdia-tech-store/`.
4. Après installation : supprimer `install/` et renommer `admin/`.

## Vérification qualité automatisée

```bash
node scripts/qa_verify.mjs
```

Consultez `AUDIT_FINAL_INITIAL.md`, `INVENTAIRE_FICHIERS.md`, `PLAN_EXECUTION.md`, `TESTS_TP5.md`, `TESTS_TP6.md` et `TESTS_GENERAUX.md`.

## Sécurité et Git

Le fichier `.gitignore` exclut `private/`, `.backups/`, `.env`, `node_modules/` et les dumps `*.sql`. **Ne jamais publier d’identifiants ni de sauvegardes privées sur GitHub.**
