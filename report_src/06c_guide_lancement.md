<!-- PAGE_BREAK -->

# GUIDE PRATIQUE — COMMENT LANCER LES DEUX TP (TP5 & TP6)

Ce chapitre constitue un **manuel opérationnel pas à pas** permettant de démarrer, vérifier et présenter concrètement les deux travaux pratiques du module *Culture digitale* (Master SDIA-S7, Sujet 5) : le **portail web migré** (*Culture Digitale SDIA*), **TP5 WordPress** et **TP6 PrestaShop** (*SDIA Tech Store*). *Aucun mot de passe réel ni secret n'est reproduit dans ce guide.*

## 1. Lancer le portail web migré *Culture Digitale SDIA* (Node.js / Express)

Cette application fonctionne immédiatement sur Linux, macOS ou Windows dès que **Node.js** (version 18 ou supérieure ; `v22` vérifiée) est installé. Elle héberge les **10 pages demandées**, les **3 études académiques du Sujet 5**, les **5 articles originaux** et le **centre de téléchargement PDF/DOCX**.

```bash
# 1. Se placer à la racine du projet
cd culture

# 2. Installer les dépendances Node.js (Express, EJS, PDFKit, DOCX)
npm install

# 3. Démarrer le serveur local sur le port 3000
npm start
```

| Service / Page | URL locale à ouvrir dans le navigateur |
|---|---|
| **Accueil du portail** | `http://localhost:3000/` |
| **Études Sujet 5** | `http://localhost:3000/gafam` · `/economie-attention` · `/microtravail` · `/debat-donnees` |
| **Pages complémentaires** | `http://localhost:3000/a-propos` · `/formations` · `/galerie` · `/actualites` · `/contact` |
| **Rapport complet PDF (lecture)** | `http://localhost:3000/rapport` (ou directement `/rapport/pdf`) |
| **Téléchargement direct PDF** | `http://localhost:3000/rapport/pdf?download=1` |

*Vérification automatisée optionnelle (avec le serveur démarré) :* exécuter `node scripts/qa_verify.mjs` dans un second terminal pour contrôler les routes HTTP, les liens internes, la protection anti-spam du formulaire `/contact` et l'intégrité des fichiers PDF/DOCX.

## 2. Lancer le TP5 — WordPress local (*Culture Digitale SDIA*) sous Windows (XAMPP)

### 2.1 Démarrage de l'environnement XAMPP

1. Ouvrir **XAMPP Control Panel** (`C:\xampp\xampp-control.exe`).
2. Cliquer sur **Start** en face de **Apache** (port `80` / `443`) puis de **MySQL** (MariaDB, port `3306`). Les deux indicateurs doivent passer au vert.
3. Vérifier la présence du dossier du site : `C:\xampp\htdocs\wordpress\`.
4. Vérifier la disponibilité des services en ouvrant `http://localhost/phpmyadmin/` et en confirmant l'existence de la base **`wordpress_sdia`** (préfixe isolé **`tp5wp_`**).

### 2.2 Accès au site et à l'administration

| Interface | URL locale | Remarque |
|---|---|---|
| **Front-office (site public)** | `http://localhost/wordpress/` | Doit retourner HTTP 200 |
| **Back-office (administration)** | `http://localhost/wordpress/wp-admin/` | Compte `admin_sdia` (mot de passe conservé en local uniquement) |
| **Base de données** | `http://localhost/phpmyadmin/` | Base `wordpress_sdia` — sauvegarder avant toute modification |

### 2.3 Étapes de finalisation à effectuer dans WordPress

1. **Sauvegarde préalable :** exporter `wordpress_sdia` en `.sql` via phpMyAdmin (*Exporter → Rapide*) et copier `C:\xampp\htdocs\wordpress\` dans un dossier de sauvegarde hors `htdocs`.
2. **Thème :** aller dans *Apparence → Thèmes* et activer **Twenty Twenty-Four** (ou corriger le débordement mobile du thème sur mesure avant présentation).
3. **Permaliens :** aller dans *Réglages → Permaliens*, choisir **Titre de la publication** (`/%postname%/`) et enregistrer (pour retirer `/index.php/`).
4. **Extensions :** aller dans *Extensions → Ajouter*, installer et activer **WPForms Lite** (créer le formulaire *Contact* et l'insérer sur la page Contact) puis **Wordfence Security** (lancer le pare-feu et le premier scan). Capturer `09_wpforms.png` et `10_wordfence.png`.
5. **Rôles utilisateurs :** dans *Utilisateurs → Ajouter*, créer un compte **Éditeur** et un compte **Auteur** avec des mots de passe uniques stockés hors du dépôt Git, puis tester leurs droits (un *Auteur* ne peut pas modifier les pages ni les réglages).
6. **Contenus :** importer/publier les **5 pages** (*Accueil, À propos, Formations, Contact, Galerie*) et les **3 articles Sujet 5** déjà rédigés sur le portail migré, sans supprimer les contenus existants.

## 3. Lancer le TP6 — PrestaShop (*SDIA Tech Store*) sous Windows (XAMPP)

### 3.1 Vérification critique de compatibilité PHP (avant installation)

| Version PrestaShop | Versions PHP supportées (source officielle `devdocs.prestashop-project.org`) | Compatibilité avec XAMPP PHP **8.3.37** |
|---|---|---|
| **PrestaShop 8.0 / 8.1 / 8.2** | PHP **7.2.5 à 8.1** uniquement | **INCOMPATIBLE** (bloqué par l'installeur) |
| **PrestaShop 9.0** | PHP **8.1 à 8.4** (recommandé : PHP 8.4, `memory_limit >= 512 Mo`) | **COMPATIBLE** (voie recommandée) |

**Tableau L.1** — *Matrice officielle de compatibilité PHP à respecter avant le lancement du TP6.*

### 3.2 Préparation de `php.ini` et de la base de données

1. Dans XAMPP Control Panel, cliquer sur **Config → PHP (`php.ini`)** en face d'Apache, vérifier/activer les extensions suivantes (retirer le `;` en début de ligne) : `curl`, `fileinfo`, `gd`, `intl`, `mbstring`, `openssl`, `pdo_mysql`, `xml`, `zip`.
2. Régler **`memory_limit = 512M`**, `max_execution_time = 300`, `upload_max_filesize = 64M`, `post_max_size = 64M`, enregistrer puis **redémarrer Apache**.
3. Dans `http://localhost/phpmyadmin/`, créer la base **`sdia_tech_store_db`** avec l'interclassement **`utf8mb4_general_ci`**.

### 3.3 Installation et démarrage de *SDIA Tech Store*

1. Télécharger l'archive officielle **PrestaShop 9.0** (depuis `https://www.prestashop-project.org/` ou les *releases* GitHub `PrestaShop/PrestaShop/releases`) — ou **PrestaShop 8.1/8.2** uniquement si vous utilisez un profil **PHP 8.1** séparé.
2. Extraire l'archive dans **`C:\xampp\htdocs\sdia-tech-store\`**.
3. Ouvrir **`http://localhost/sdia-tech-store/`** et suivre l'assistant : langue **Français**, pays **Maroc**, nom **`SDIA Tech Store`**, base **`sdia_tech_store_db`** (hôte `localhost`, utilisateur `root`, préfixe `ps_`), compte administrateur sécurisé.
4. **Sécurisation obligatoire après installation :** supprimer le dossier `C:\xampp\htdocs\sdia-tech-store\install\` et renommer le dossier `admin\` (noter le nouveau chemin local hors dépôt Git).
5. Ouvrir le **front-office** (`http://localhost/sdia-tech-store/`) et le **back-office** (`http://localhost/sdia-tech-store/<nouveau-nom-admin>/`).
6. Configurer ensuite la devise **MAD**, les **6 catégories**, les **10 produits fictifs** (déclinaisons couleur sur le *Clavier Mechanic Pro*), les **3 clients fictifs**, le groupe **Étudiants (−10 %)**, les modes **Paiement à la livraison** et **Virement bancaire** (IBAN fictif), puis les **2 commandes de test** (*Fatima* : `1 258,20 MAD` hors port ; *Yassine* : `3 299,00 MAD`), les modules **SEO** / **Newsletter** et prendre les **19 captures réelles**.

### 3.4 Option alternative reproductible (Docker Compose)

Si Docker Desktop est installé sur votre machine, vous pouvez isoler **PrestaShop 8.1 + PHP 8.1 + MariaDB 10.11** dans des conteneurs dédiés sans modifier XAMPP (port `8080` pour éviter tout conflit avec Apache sur le port `80`).

## 4. Dépannage rapide

| Symptôme fréquent | Cause probable | Solution immédiate |
|---|---|---|
| Apache ne démarre pas (`Port 80 in use`) | IIS, Skype ou autre service occupe le port `80` | Arrêter le service concurrent ou passer Apache sur `8080` (`httpd.conf`) |
| MySQL ne démarre pas (`Port 3306 in use`) | Autre instance MariaDB/MySQL active | Arrêter l'autre service Windows via `services.msc` |
| Erreur d'installation PrestaShop sur PHP 8.3 | Version PrestaShop 8.0–8.2 incompatible PHP 8.2+ | Utiliser **PrestaShop 9.0** ou un profil **PHP 8.1** |
| Erreur `Allowed memory size exhausted` | `memory_limit` trop bas dans `php.ini` | Passer `memory_limit = 512M` et redémarrer Apache |
| `node server.js` : `EADDRINUSE :::3000` | Un ancien serveur tourne déjà sur le port `3000` | Fermer l'ancien terminal ou définir `PORT=3001 npm start` |
| Téléchargement PrestaShop bloqué en TP | Filtrage réseau local / pare-feu | Télécharger depuis un réseau ouvert ou clé USB officielle (vérifier SHA-256) |

**Tableau L.2** — *Guide de dépannage rapide pour le lancement des deux TP en local.*
