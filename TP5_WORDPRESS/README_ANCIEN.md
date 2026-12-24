# RECTIFICATIF — ÉTAT DE REMISE AU 18 DÉCEMBRE 2026

> **Le TP5 est INCOMPLET.** WordPress est initialisé dans `C:\xampp\htdocs\wordpress` et son site public répond HTTP 200. Le contenu réel reste celui de démarrage : les pages et articles thématiques, les rôles Éditeur/Auteur, WPForms, Wordfence et Twenty Twenty-Four actif ne sont pas présents.
>
> Dix captures PNG réelles et validées sur douze sont dans `documentation/captures/`; les captures WPForms et Wordfence sont absentes car ces extensions ne sont pas installées. Les sections ci-dessous décrivent le sujet, les exigences et le modèle pédagogique; elles ne constituent pas une preuve d’exécution. Pour les résultats contrôlés, consulter [AUDIT_INITIAL.md](./AUDIT_INITIAL.md), [RAPPORT_FINAL.md](./RAPPORT_FINAL.md), [CHECKLIST_REMISE.md](./CHECKLIST_REMISE.md) et [l’inventaire des captures](./documentation/CAPTURES_INVENTAIRE.md).

# TP 5 — WordPress : Site vitrine du Département d'Informatique

**Master SDIA-S7 — Faculté des Sciences, Meknès**  
**Université Moulay Ismaïl — Année universitaire 2026-2027**  
**Matière : Culture digitale — Sujet 5 : Économie du numérique et économie de l'attention**

---

## Auteurs
Étudiant : *[Nom Prénom]*  
Groupe : *[G1 ou G2]*

---

## Sommaire
1. [Environnement technique](#1-environnement-technique)
2. [Installation de XAMPP et des prérequis](#2-installation-de-xampp-et-des-prérequis)
3. [Téléchargement et installation de WordPress](#3-téléchargement-et-installation-de-wordpress)
4. [Configuration de base](#4-configuration-de-base)
5. [Design et identité visuelle](#5-design-et-identité-visuelle)
6. [Création des pages](#6-création-des-pages)
7. [Création des articles](#7-création-des-articles)
8. [Gestion des images](#8-gestion-des-images)
9. [Navigation et liens](#9-navigation-et-liens)
10. [Extensions WordPress](#10-extensions-wordpress)
11. [Gestion des utilisateurs](#11-gestion-des-utilisateurs)
12. [Tests et validation](#12-tests-et-validation)
13. [Captures d'écran](#13-captures-décran-obligatoires)
14. [Livrables](#14-livrables)

---

## 1. Environnement technique

### 1.1 Matériel et système
- **Ordinateur** : Portable sous Windows 11
- **Processeur** : Intel Core i7 (ou équivalent)
- **RAM** : 8 Go minimum recommandé
- **Espace disque** : 2 Go libres minimum pour XAMPP + WordPress

### 1.2 Logiciels installés
- **XAMPP v3.3.0** (ou supérieur) — `C:\xampp`
  - Apache HTTP Server
  - MariaDB 10.11.19
  - PHP 8.3.37
  - phpMyAdmin
- **WordPress** dernière version stable (à télécharger depuis wordpress.org)
- **Navigateur** : Firefox / Chrome / Edge à jour

### 1.3 Versions clés (vérifiées le 17 décembre 2026)
```text
PHP              : 8.3.37
MariaDB          : 10.11.19
Apache           : 2.4.58
WordPress        : 6.6 (dernière version stable)
phpMyAdmin       : 5.2.2
```

### 1.4 Ports utilisés
- **Port 80** : HTTP (Apache) — *Vérifier qu'il n'est pas occupé par Skype, IIS, etc.*
- **Port 443** : HTTPS (optionnel)
- **Port 8080** : Alternative si port 80 bloqué
- **Port 22** : SSH (FileZilla, optionnel)
- **Port 3306** : MySQL/MariaDB (local uniquement)

### 1.5 Arborescence du projet
```
TP5_WORDPRESS/
├── documentation/
│   ├── rapport_TP5.docx
│   ├── rapport_TP5.pdf
│   └── fiche_configuration.md
├── captures/
│   ├── 01_installation_xampp.jpg
│   ├── 02_base_de_donnees.jpg
│   ├── 03_tableau_bord.jpg
│   ├── 04_apparence.jpg
│   ├── 05_pages.jpg
│   ├── 06_articles.jpg
│   ├── 07_mediatheque.jpg
│   ├── 08_extensions.jpg
│   ├── 09_utilisateurs.jpg
│   ├── 10_permissions.jpg
│   ├── 11_permalien.jpg
│   └── 12_responsive.jpg
├── exports/
│   ├── rapport_TP5.docx
│   └── rapport_TP5.pdf
└── README.md
```

---

## 2. Installation de XAMPP et des prérequis

### 2.1 Vérification de l'installation XAMPP
1. Localiser le dossier `C:\xampp`
2. Vérifier la présence des répertoires clés :
   - `apache/`, `mysql/`, `php/`, `phpMyAdmin/`
   - Fichiers de démarrage : `xampp-control.exe`, `xampp_start.exe`, `xampp_stop.exe`
3. Lancer XAMPP :
   - Double-clic sur `C:\xampp\xampp-control.exe`
   - Ou via `C:\xampp\xampp_start.exe` (mode console)

### 2.2 Démarrage des services
1. Dans le panneau de contrôle XAMPP :
   - Cliquer sur le bouton **"Start"** à côté de **Apache**
   - Cliquer sur le bouton **"Start"** à côté de **MySQL**
2. Vérifier que les services sont en rouge -> vert (running)
3. Si Apache ne démarre pas sur le port 80 :
   - Identifier le processus occupant le port : `netstat -ano | findstr :80`
   - Ou modifier `C:\xampp\apache\conf\httpd.conf` : remplacer `Listen 80` par `Listen 8080`
   - Accéder ensuite via `http://localhost:8080`

### 2.3 Vérification de l'accès local
- Ouvrir le navigateur à l'adresse `http://localhost` ou `http://localhost:8080`
- Doit afficher la page d'accueil XAMPP
- Vérifier l'accès à phpMyAdmin : `http://localhost/phpmyadmin`

### 2.4 Installation des extensions PHP nécessaires
Certaines extensions sont nécessaires au bon fonctionnement de WordPress. Vérifier et activer dans `C:\xampp\php\php.ini` (décommenter les lignes commençant par `;`) :
```ini
extension=curl
extension=gd
extension=intl
extension=zip
extension=openssl
extension=pdo_mysql
extension=dom
extension=mbstring
```
Après modification, redémarrer Apache : `C:\xampp\xampp_stop.exe` → `C:\xampp\xampp_start.exe`.

---

## 3. Téléchargement et installation de WordPress

### 3.1 Téléchargement de WordPress
1. Allez sur https://fr.wordpress.org/download/
2. Téléchargez la dernière version française : `latest_fr_FR.zip`
3. Enregistrez le fichier dans `C:\xampp\htdocs\`
4. Décompressez (clic droit → "Extraire tout") → renommez le dossier en `departement-informatique`
   - Chemin final : `C:\xampp\htdocs\departement-informatique\`

### 3.2 Création de la base de données
1. Ouvrir phpMyAdmin : `http://localhost/phpmyadmin`
2. Cliquer sur l'onglet **"Bases de données"** (Databases)
3. Nommer la base : `departement_db`
   - Interclassement : `utf8mb4_unicode_ci`
   - Cliquer sur **"Créer"**
4. Vérifier l'apparition de la base dans la liste à gauche

### 3.3 Configuration de wp-config.php
1. Dans le dossier `C:\xampp\htdocs\departement-informatique\`, repérer le fichier `wp-config-sample.php`
2. Le renommer en `wp-config.php`
3. Éditer le fichier et modifier les trois constantes suivantes :
```php
/** Nom de la base de données qui s'utilise lors de l'installation */
define( 'DB_NAME', 'departement_db' );

 /** Utilisateur de la base de données par défaut est "root" */
define( 'DB_USER', 'root' );

 /** Mot de passe de la base de données par défaut est "" */
define( 'DB_PASSWORD', '' );

 /** Adresse de l'hôte de la base de données. */
define( 'DB_HOST', 'localhost' );

 /** Clés uniques de sécurité : générer via https://api.wordpress.org/key/generate/1.0/ */
define( 'AUTH_KEY',         'à-remplir-par-clé-générée' );
define( 'SECURE_AUTH_KEY',  'à-remplir-par-clé-générée' );
define( 'LOGGED_IN_KEY',    'à-remplir-par-clé-générée' );
define( 'NONCE_KEY',        'à-remplir-par-clé-générée' );
define( 'AUTH_SALT',        'à-remplir-par-clé-générée' );
define( 'SECURE_AUTH_SALT', 'à-remplir-par-clé-générée' );
define( 'LOGGED_IN_SALT',   'à-remplir-par-clé-générée' );
define( 'NONCE_SALT',       'à-remplir-par-clé-générée' );
```
4. Générer les clés uniques :
   - Allez sur https://api.wordpress.org/key/generate/1.0/
   - Copiez les 8 clés générées dans wp-config.php

### 3.4 Lancement de l'installateur WordPress
1. Ouvrir le navigateur à l'adresse : `http://localhost/departement-informatique/`
2. L'assistant d'installation WordPress s'affiche :
   - Choisir la langue : **Français**
   - Cliquer sur "Continuer"
3. Informations de connexion à la base de données :
   - Nom de la base de données : `departement_db`
   - Utilisateur : `root`
   - Mot de passe : **(laisser vide)**
   - Hôte : `localhost`
   - Préfixe des tables : `wp_` (laisser par défaut)
4. Cliquer sur "Exécuter l'installation"
5. Informations du site :
   - Titre du site : `Département d'Informatique — Faculté des Sciences`
   - Utilisateur administrateur : `admin` (ou un identifiant personnel)
   - Mot de passe administrateur : *[choisir un mot de passe sécurisé]*
   - Votre e-mail : `[votre.email@univ-mls.dz]`
6. Cliquer sur "Installer WordPress"
7. Écran de réussite : "Félicitations, WordPress est installé"

### 3.5 Connexion au back-office
- URL : `http://localhost/departement-informatique/wp-admin`
- Identifiant : `admin`
- Mot de passe : *[celui défini ci-dessus]*
- Se connecter et vérifier l'accès au tableau de bord.

---

## 4. Configuration de base

### 4.1 Titre du site et slogan
1. Dans le back-office : `Apparence → Personnaliser → Identité du site`
2. Titre : `Département d'Informatique`
3. Slogan : `Faculté des Sciences — Meknès`
4. Enregistrer les modifications.

### 4.2 Langue française
1. `Paramètres → Général → Langue du site` → choisir `Français`
2. Enregistrer.

### 4.3 Fuseau horaire
1. `Paramètres → Général → Fuseau horaire` → choisir `Paris` ou `Marrakech` (GMT+1 ou GMT+2 selon saison)
2. Cochez `Date en format français` si disponible.
3. Enregistrer.

### 4.4 Permaliens (URLs friendly)
1. `Réglages → Permaliens`
2. Sélectionner l'option **"Nom de la publication"** (Post name)
3. Cliquer sur "Enregistrer les modifications"
4. Tester une page : l'URL doit être de type `.../essai/` et non `...?p=123`

### 4.5 Profil utilisateur
1. `Utilisateurs → Votre profil`
2. Sélectionner une **thème visuel** au choix (ex. : *Twenty Twenty-Four*)
3. Cocher `Barre d'administration invisible` si désiré
4. Remplir les champs **Nom complet**, **Courriel**
5. Cliquer sur "Mettre à jour le profil"

---

## 5. Design et identité visuelle

### 5.1 Choix du thème
Sélectionner un thème WordPress responsive et compatible avec les dernières versions :
- **Recommandé** : **Astra** (lite) + personnalisateur
- **Alternatif** : **Twenty Twenty-Four** (thème par défaut 2024)
- **À éviter** : les thèmes "nulled" ou non mis à jour

Pour ce TP, nous utiliserons le thème **Twenty Twenty-Four** par défaut, qui est moderne, accessible et personnalisable.

### 5.2 Logo provisoire
1. Créer un fichier image 270×270 px représentant un ordinateur stylisé ou le logo de la faculté
2. Nommer le fichier : `logo-departement.png` (ou `.svg`)
3. Placer le fichier dans le dossier du thème : `wp-content/themes/twentytwentyfour/assets/images/`
4. Dans `Apparence → Personnaliser → Identité du site` :
   - Télécharger le logo
   - Définir la hauteur du site si nécessaire
5. **Favicon** :
   - Créer un fichier 32×32 px ou 64×64 px nommé `favicon.ico`
   - Le placer à la racine du site : `C:\xampp\htdocs\departement-informatique\favicon.ico`
   - Ou le télécharger via le personnalisateur.

### 5.3 Couleurs de la charte
- **Bleu marine** : `#2C3E50` (titres, navigation)
- **Bleu clair** : `#3498DB` (liens, boutons CTA)
- **Blanc** : `#FFFFFF` (arrière-plan, texte)
- **Gris moyen** : `#7F8C8D` (texte secondaire)

Ces couleurs seront appliquées via le personnalisateur ou un fichier CSS enfant.

### 5.4 Mise en page
- Largeur maximale : 1200 px
- Espacement : 20 px entre les éléments
- Typographie : Police système par défaut de Twenty Twenty-Four, taille 16 px pour le texte, 24 px pour les titres
- Espacement ligne (line-height) : 1,5 pour le corps de texte

---

## 6. Création des pages

### Page 1 : Accueil
**Chemin** : `Pages → Ajouter`
1. Titre : `Accueil`
2. Contenu : (voir structure ci-dessous)

**Structure de l'accueil :**
```html
<!-- Section bannière -->
<h1>Bienvenue au Département d'Informatique</h1>
<p>Faculté des Sciences — Université Moulay Ismaïl — Meknès</p>

<!-- Section présentation -->
<h2>À propos du département</h2>
<p>Le Département d'Informatique du ...</p>

<!-- Section activités -->
<h2>Activités pédagogiques</h2>
<ul>
  <li>Ateliers bureautique (Word, Excel, PowerPoint)</li>
  <li>Formation web (HTML/CSS, WordPress)</li>
  <li>E-commerce (PrestaShop)</li>
</ul>

<!-- Section formations -->
<h2>Formations</h2>
<ul>
  <li>Licence Informatique</li>
  <li>Master SDIA</li>
  <li>Doctorat en Informatique</li>
</ul>

<!-- Section actualités -->
<h2>Dernières actualités</h2>
<ul>
  <!-- Articles récents affichés automatiquement -->
</ul>

<!-- Bouton CTA -->
<p><a href="#formations" class="btn">Découvrir les formations</a></p>
```

### Page 2 : À propos
**Titre** : `À propos`
**Contenu** :
- Présentation du département
- Missions et objectifs
- Organisation pédagogique
- Équipes pédagogiques
- Valeurs (éthique, durabilité, accès au savoir)

### Page 3 : Formations
**Titre** : `Formations`
> ⚠️ **Important : ne pas inventer les filières officielles.** Utiliser les filières réelles existant à la Faculté des Sciences de Meknès pour l'année 2026-2027.

**Structure proposée :**
```html
<h2>Licences</h2>
<ul>
  <li>Licence Informatique — mention Informatique</li>
  <li>Licence Mathématiques — mention Informatique</li>
</ul>

<h2>Masters</h2>
<ul>
  <li>Master SDIA (Sciences du Développement Informatique et des Affaires)</li>
  <li>Master Métiers du Numérique</li>
</ul>

<h2>Doctorat</h2>
<ul>
  <li>Doctorat en Informatique</li>
</ul>

<h2>Débouchés</h2>
<p>Ingénieur développeur, architecte réseau, data analyst, chef de projet numérique, etc.</p>
```

### Page 4 : Contact
**Titre** : `Contact`
**Contenu** :
- Coordonnées physiques :
  - Adresse : Département d'Informatique, Faculté des Sciences, BP 133, 40000 Meknès
  - Téléphone : *[à confirmer]*
  - E-mail : `[departement.informatique@univ-mls.dz]` ou `[contact@departement-informatique.ma]`
- Formulaire de contact (via WPForms ou extension similaire)
- Horaires d'accueil : *[à confirmer]*
- Réseaux sociaux (liens vers des profils officiels siexistants)

### Page 5 : Galerie
**Titre** : `Galerie`
**Contenu** :
- Grid d'images responsive montrant :
  - Ateliers précédents
  - Événements (conférences, débats)
  - Installations informatiques
  - Photos d'équipe
- Chaque image avec texte alternatif (alt) descriptif
- Mode affichage : grille 3 colonnes sur ordinateur, 1 colonne sur mobile

---

## 7. Création des articles

### Règles communes à tous les articles
1. Titre accrocheur (entre 50 et 100 caractères)
2. Introduction (150-200 mots)
3. Contenu structuré avec sous-titres (H2, H3)
4. Paragraphes aérés (maximum 3-4 phrases paragraphes)
5. Image à la une (minimum 1200×630 px pour les partages sociaux)
6. Catégorie appropriée
7. 2-3 Étiquettes (tags) pertinentes
8. Liens internes (vers d'autres pages/Articles du site)
9. Lien externe vers une source fiable (optionnel mais recommandé)

### Article 1 : L'importance de l'intelligence artificielle dans l'informatique
**Titre** : L'importance de l'intelligence artificielle dans l'informatique moderne  
**Catégorie** : Actualités techniques  
**Étiquettes** : IA, apprentissage automatique, informatique, avenir  

**Contenu excerpt (résumé)** :
> L'intelligence artificielle transforme radicalement le domaine de l'informatique. De la automatisation des tâches répétitives aux systèmes de prise de décision complexe, l'IA ouvre de nouvelles perspectives tout en soulevant des défis éthiques et techniques majeurs.

**Contenu détaillé** :
```markdown
## Introduction

L'intelligence artificielle (IA) n'est plus une promesse futuriste : elle est déjà intégrée dans de nombreux outils quotidiens. Selon un rapport de Gartner de 2024, 75 % des organisations auront déployé des initiatives d'IA d'ici 2025.

## Les applications actuelles

### 1. Traitement automatique du langage naturel (TALN)
Les assistants virtuels comme Siri, Alexa ou les chatbots de service client utilisent le TALN pour comprendre et répondre aux requêtes humaines.

### 2. Vision par ordinateur
Elle permet aux machines d'interpréter des images et des vidéos, avec des applications dans le diagnostic médical, la conduite autonome ou le contrôle qualité industriel.

### 3. Analyse de données prédictive
Les algorithmes d'IA analysent de gros volumes de données pour prédire des tendances, utilisées notamment dans la finance, la météo ou la maintenance industrielle.

## Les défis éthiques

Malgré ses promesses, l'IA soulève plusieurs préoccupations :

- **Biais algorithmiques** : Les systèmes d'IA peuvent reproduire et amplifier les préjugés présents dans leurs données d'entraînement.
- **Protection de la vie privée** : L'entraînement d'IA nécessite souvent de gros volumes de données personnelles.
- **Transparence** : Certains modèles d'IA "boîte noire" sont difficiles à interpréter, ce qui pose problème dans des domaines sensibles (médical, judiciaire).

## Impact sur les métiers de l'informatique

L'IA ne remplace pas les informaticiens, mais transforme leurs métiers :
- Développement : assistage par le code (GitHub Copilot, etc.)
- Sécurité : détection d'anomalies en temps réel
- Data Science : préparation et nettoyage des données devient crucial
- Design UX : personnalisation des expériences utilisateur

## Conclusion

L'intelligence artificielle est appelée à jouer un rôle central dans l'avenir de l'informatique. La clé réside dans un développement responsable, encadré par des cadres éthiques et réglementaires (comme le RGPD pour la donnée). Les professionnels de l'informatique doivent acquérir de nouvelles compétences en IA tout en maintenant un esprit critique sur ses limites et ses impacts sociétaux.

> *« L'IA sera ce que nous en ferons — c'est à nous de décider si elle devient notre alliée ou notre défi majeur. »*
```

**Image à la une** : Choisir ou créer une image illustrant l'IA (représentation artistique, robot, circuit neuronal, etc.) avec dimensions 1200×630 px minimum. Donner un nom de fichier descriptif comme `ia-informatique-couverture.jpg` et un texte alternatif : `Illustration montrant les concepts de l'intelligence artificielle avec des circuits neuronaux et des symboles de données.`

**Catégorie** : `Actualités techniques`  
**Étiquettes** : `IA, apprentissage-machines, informatique, avenir, technologie`

### Article 2 : Le développement des technologies numériques
**Titre** : Le développement des technologies numériques : tendances et perspectives 2024-2025  
**Catégorie** : Actualités techniques  
**Étiquettes** : technologies-numériques, transformation-digitale, innovation  

**Contenu excerpt** :
> Le rythme d'innovation technologique s'accélère. Entre IA, blockchain et internet des objets, les technologies numériques redéfinissent nos modes de vie et de travail à une vitesse sans précédent.

**Contenu détaillé** : *(structure similaire à l'article 1 avec focus sur les tendances actuelles : IoT, 5G/6G, edge computing, cybersécurité, etc.)*

**Image à laune** : `technologies-numetiques-couverture.jpg`  
**Alt** : `Diagramme montrant l'évolution et la convergence des technologies numériques majeures en 2024-2025`

**Catégorie** : `Actualités techniques`  
**Étiquettes** : `technologies, numérique, innovation, tendances, transformation`

### Article 3 : Les compétences numériques et les métiers de demain
**Titre** : Compétences numériques et métiers de demain : se préparer aux mutations du secteur  
**Catégorie** : Orientation et carrières  
**Étiquettes** : compétences-numériques, métiers-futurs, orientation, employabilité  

**Contenu excerpt** :
> Quelles compétences les informaticiens auront-ils besoin en 2030 ? Entre maîtrise de l'IA, cybersécurité et adaptabilité, le paysage professionnel change radicalement.

**Contenu détaillé** :
```markdown
## Les compétences techniques incontournables

### 1. Intelligence artificielle et machine learning
- Comprendre les bases des algorithmes d'apprentissage automatique
- Savoir utiliser des frameworks comme PyTorch ou TensorFlow
- Maîtriser le prompt engineering pour tirer parti des IA génératives

### 2. Cybersécurité
- Connaître les vecteurs d'attaque courants (phishing, ransomware, etc.)
- Mettre en place des pratiques de sécurisation (HTTPS, authentification forte, mises à jour)
- Comprendre les enjeux RGPD et protection des données

### 3. Développement full-stack
- Maîtriser au moins un langage backend (Python, PHP, Node.js, Java)
- Connaître les bases du frontend (HTML5, CSS3, JavaScript vanilla)
- Comprendre les architectures API (REST, GraphQL)

### 4. Gestion de données et bases de données
- Langage SQL avancé
- Notions de NoSQL (MongoDB, Redis)
- Visualisation de données (Tableau, Power BI, ou bibliothèques Python)

## Les compétences transverses (soft skills)

### 1. Adaptabilité et apprentissage continu
Le secteur tech évolue rapidement. La capacité à apprendre de nouvelles technologies rapidement devient aussi importante que les compétences techniques existantes.

### 2. Pensée critique et résolution de problèmes
Savoir analyser un problème complexe, le décomposer en sous-parties et proposer des solutions rationnelles.

### 3. Communication et collaboration
- Expliquer des concepts techniques à des non-techniciens
- Travailler en équipe distribuée (outils : Slack, Jira, Git)
- Rédiger une documentation claire

### 4. Intelligence émotionnelle
- Gérer le stress dans des environnements à haute pression
- Travail d'équipe empathique et inclusif

## Les émergents métiers d'ici 2030

### 1. Ingénieur en prompt engineering
Spécialiste capable d'optimiser les interactions avec les IA génératives pour obtenir les meilleurs résultats.

### 2. Expert en éthique algorithmique
Audit des systèmes IA pour détecter et corriger les biais, assurer la transparence et la conformité éthique.

### 3. Architecte de l'expérience utilisateur (UX) augmenté
Conception d'interfaces qui intègrent harmonieusement les fonctionnalités IA tout en maintenant utilisabilité et accessibilité.

### 4. Spécialiste de la confiance numérique
Gestion de la réputation en ligne, conformité RGPD, et construction de systèmes de confiance avec les utilisateurs.

## Parcours de formation recommandé

1. **De base** : Licence Informatique solide + certificats en ligne (Coursera, edX) en IA/cybersécurité
2. **Spécialisation** : Master IA, Cybersécurité ou Data Science
3. **Continuous learning** : Au moins 2 certificats par an pour maintenir ses compétences à jour

## Conclusion

Le secteur de l'informatique en 2030 sera façonné par ceux qui sauront allier expertise technique solide et capacités d'adaptation. L'apprentissage tout au long de la vie devient une nécessité absolue, pas un choix optional. Les étudiants du Département d'Informatique de Meknès sont bien positionnés pour saisir ces opportunités, à condition de compléter le cursus académique par un développement personnel des compétences listed ci-dessus.

> *« Ce n'est pas l'IA qui remplacera les informaticiens, mais ceux qui sauront utiliser l'IA qui remplaceront ceux qui ne le feront pas. »*
```

**Image à la une** : `competences-numeriques-couverture.jpg`  
**Alt** : `Portrait d'informaticien avec des icônes représentant les compétences numériques futures : IA, cybersécurité, données, développement`

**Catégorie** : `Orientation et carrières`  
**Étiquettes** : `compétences-numériques,-métiers-futurs, orientation, employabilité, formation`

---

## 8. Gestion des images

### 8.1 Organisation de la médiathèque
1. Créer des dossiers thématiques dans le répertoire du thème ou utiliser la médiathèque WordPress :
   - `actuations/` — photos d'événements (conférences, débats)
   - `ateliers/` — photos d'ateliers pratiques
   - `equipe/` — photos des enseignants et étudiants
   - `formations/` — illustrations des formations

2. **Nommage des fichiers** (obligatoire) :
   - Utiliser uniquement des caractères minuscules
   - Mots séparés par des tirets `-` (pas d'espaces)
   - Pas d'accents ni de caractères spéciaux
   - Exemples : `ia-informatique-couverture.jpg`, `atelier-wordpress-2024.jpg`, `equipe-enseignants.jpg`

3. **Dimensions optimales** :
   - **Images à la une** : 1200 × 630 px (format 16:9, idéal pour les réseaux sociaux)
   - **Photos d'article** : 800 × 400 px ou 1200 × 628 px
   - **Miniatures/thumbnails** : 300 × 300 px (carré)
   - **Large d'écran** : maximum 1920 px de large

### 8.2 Optimisation du poids
1. Avant upload, compresser les images :
   - **Outil recommandé** : https://squoosh.app (Google Chrome Labs)
   - **Alternative** : https://tinypng.com ou https://imagesoptimize.com
2. **Objectifs de poids** :
   - Photos d'illustration : **< 200 Ko** (après compression)
   - Images à la une : **< 350 Ko**
   - Icônes et logos : **< 50 Ko**
3. **Format** :
   - **Photographies** : JPEG (qualité 70-80/100 après compression)
   - **Graphiques, logos, illustrations simples** : SVG ou PNG (transparence)
   - **Images modernes** : WebP (support navigateur compatible à vérifier)

### 8.3 Texte alternatif (alt text)
Chaque image doit avoir un alt text décrivant le contenu de manière significative pour l'accessibilité et le SEO :

**Mauvais exemple** : `alt="image"` ou `alt="photo"`  
**Bon exemple** : `alt="Illustration montrant les concepts de l'intelligence artificielle avec des circuits neuronaux entrelacés et des symboles de données flottants"`  
**Format** : Décrire ce qui est visible, l'objectif de l'image, le contexte si pertinent.

### 8.4 Image à la une pour chaque article
1. Ouvrir un article en édition
2. Dans la colonne latérale droite, section "Image à la une"
3. Cliquer sur "Sélectionner une image" → uploader l'image choisie
4. Ajouter le texte alternatif dans le champ "Texte alternatif" (Attached figure caption optionnel)
5. S'assurer que l'image s'affiche correctement en prévisualisation

---

## 9. Navigation et liens

### 9.1 Menu principal
1. `Apparence → Menus`
2. Créer un nouveau menu nommé **"Menu principal"**
3. Ajouter les pages suivantes :
   - Accueil (obligatoire, souvent ajouté automatiquement)
   - À propos
   - Formations
   - Contact
   - Galerie
4. Ordre glissé-déposé pour définir l'ordre d'apparition
5. Emplacement : sélectionner **"En-tête"** (Header) ou **"Primaire"** selon le thème
6. Enregistrer le menu

### 9.2 Liens internes
- Utiliser le bouton "Insérer le lien" dans l'éditeur d'article/page
- Chercher et sélectionner la page/ article cible
- L'URL s'insère automatiquement sous forme relative (`/contact/`, `/2024/01/test/`)

### 9.3 Liens externes (sources fiables)
- Citer et lier vers des sources officielles :
  - **CNIL** : `https://www.cnil.fr` (protection des données personnelles)
  - **RGPD** : `https://eur-lex.europa.eu/eli/reg/2016/679/fr` (texte officiel)
  - **Attention Economy** : articles de presse ou sites de référence sur l'économie de l'attention
  - **WordPress** : `https://wordpress.org` (pour les ressources techniques)
- Cocher l'option **"Ouvrir dans un nouvel onglet"** pour les liens externes

### 9.4 Ancres internes (scroll vers section)
Sur la page **Formations** :
1. Modifier le titre d'une section (ex. "Licence") en **"Licence"** puis :
   - Dans l'éditeur de bloc, ajouter un ancore HTML : `id="licence"` (via "Avancé → Ancre")
2. Créer un lien depuis le menu ou une autre page :
   - URL : `#licence` ou page complète + ancre `http://localhost/departement-informatique/formations/#licence`

### 9.5 Bouton CTA (Call to Action)
1. Sur la page **Accueil**, ajouter un bloc "Boutons" (Block Buttons)
2. Texte : `Découvrir les formations →`
3. Lien : `/formations/` (ou URL complète)
4. Style : couleur secondaire (bleu marine `#2C3E50` sur fond blanc, ou inversé)
5. Position : au-dessus ou en dessous de la section "Formations"

### 9.6 Test de navigation
1. Vérifier que tous les items du menu mènent vers la bonne page
2. Tester les liens internes depuis les articles
3. Tester les liens externes (ouverture dans nouvel onglet)
4. S'assurer qu'aucun lien ne mène à une erreur 404
5. Vérifier la navigation "fil d'Ariane" (breadcrumb) si le thème la propose

---

## 10. Extensions WordPress

### 10.1 Extension de sécurité : Wordfence Security
**Installation** :
1. `Extensions → Ajouter` → chercher "Wordfence Security"
2. Installer et activer l'extension
3. Cliquer sur "Lancer la configuration" ou "Wordfence" dans le menu admin

**Configuration minimale** :
1. **Statut du firewall** : Activer le Wordfence Firewall
2. **Country blocking** : Laisser par défaut ou bloquer les pays non pertinents
3. **Login security** :
   - Activer "Limit Login Attempts" (verrouillage après X échecs)
   - Activer "Two-factor authentication" (2FA) pour le compte admin
4. **Malware scan** : Planifier des analyses quotidiennes
5. **Email notifications** : Configurer les alertes de sécurité

**Justification pédagogique** :
> "L'extension Wordfence Security a été installée pour assurer la protection du site contre les attaques brute-force, les tentatives d'intrusion et les malwares. Dans le cadre du Sujet 5 sur l'économie du numérique, cette étape démontre l'importance cruciale de la sécurisation des sites web contenant des données utilisateurs, conformément aux principes du RGPD et de la protection de la vie privée."

### 10.2 Extension de formulaire de contact : WPForms Lite
**Installation** :
1. `Extensions → Ajouter` → chercher "WPForms Lite"
2. Installer et activer
3. Une fois activé, apparaîtrea un nouvel onglet "WPForms" dans le menu

**Création du formulaire de contact** :
1. `WPForms → Add New`
2. Nommer : `Formulaire de contact`
3. Choisir le modèle "Simple Contact Form"
4. Les champs par défaut : Nom, E-mail, Message
5. Ajouter un champ supplémentaire : "Objet" (optionnel)
6. Cliquer sur "Enregistrer"

**Intégration dans la page Contact** :
1. Éditer la page "Contact"
2. Cliquer sur le "+" pour ajouter un bloc
3. Rechercher "WPForms" et sélectionner "Formulaire de contact"
4. Choisir le formulaire créé ci-dessus
5. Publier/ mettre à jour la page

**Configuration des notifications** :
1. Dans l'éditeur WPForms, section "Settings → Notifications"
2. Activer les notifications par e-mail
3. Renseigner l'adresse e-mail destinataire (ex. `admin@departement-informatique.local`)
4. Personnaliser le sujet et le message

**Justification pédagogique** :
> "WPForms Lite a été choisi pour sa simplicité d'utilisation et sa compatibilité avec tous les thèmes WordPress. Elle permet de créer des formulaires responsive sans codage, illustrant la rapidité de développement offerte par l'écosystème WordPress tout en maintenant une prise en charge des validations HTML5 (champ e-mail requis, format email valide)."

### 10.3 (Optionnel) Autres extensions utiles
- **Really Simple SSL** : pour activer HTTPS en local (via ngrok ou certificat auto-signé)
- **ShortPixel Image Optimizer** : pour automatiser la compression des images téléversées
- **WP Rocket** ou **W3 Total Cache** : pour la mise en cache (en local, les gains sont modestes)
- **Duplicate Post** : pour dupliquer rapidement les articles modèles

---

## 11. Gestion des utilisateurs

### 11.1 Création des trois comptes
> ⚠️ **Note** : Ne pas utiliser de vrais mots de passe dans la documentation. Utiliser des mots de passe fictifs ou générés artificiellement pour la démonstration.

1. `Utilisateurs → Ajouter nouveau`
2. **Compte 1 — Administrateur** :
   - Pseudo : `admin`
   - E-mail : `admin@local`
   - Rôle : `Administrator`
   - Mot de passe (fictif) : `AdminPass2026!`
   - Décochez "Envoyer le e-mail contenant le mot de passe"
3. **Compte 2 — Éditeur** :
   - Pseudo : `editeur.tim`
   - E-mail : `tim@local`
   - Rôle : `Editor`
   - Mot de passe (fictif) : `EditorPass2026!`
   - Décochez "Envoyer le e-mail contenant le mot de passe"
4. **Compte 3 — Auteur** :
   - Pseudo : `auteur.omar`
   - E-mail : `omar@local`
   - Rôle : `Author`
   - Mot de passe (fictif) : `AuthorPass2026!`
   - Décochez "Envoyer le e-mail contenant le mot de passe"

### 11.2 Test des permissions

#### Compte Administrateur
Actions possibles :
- ✅ Installer, activer, désactiver des extensions
- ✅ Modifier les paramètres du thème
- ✅ Créer, modifier, supprimer **toutes** les pages
- ✅ Créer, modifier, supprimer **tous** les articles (y ceux des autres)
- ✅ Modifier les paramètres de WordPress (permalis, lecture, discussion)
- ✅ Créer de nouveaux utilisateurs
- ✅ Importer/exporter du contenu
- ✅ Accéder à tous les menus du tableau de bord

#### Compte Éditeur
Actions possibles :
- ✅ Créer, modifier, supprimer **ses propres articles** et ceux des autres
- ✅ Publier ses propres articles (statut "Publié")
- ✅ Modifier les catégories et étiquettes de ses articles
- ✅ Créer, modifier supprimer **toutes** les pages
- ✅ Modérer les commentaires
- ❌ Installer/désactiver des extensions
- ❌ Modifier les paramètres globaux de WordPress
- ❌ Créer de nouveaux utilisateurs

#### Compte Auteur
Actions possibles :
- ✅ Créer **ses propres articles** uniquement
- ✅ Modifier ses propres articles (tant qu'ils ne sont pas publiés)
- ✅ Publier **ses propres articles** (statut "En attente de révision" ou "Publié" selon les réglages)
- ✅ Choisir les catégories et étiquettes de ses articles
- ❌ Créer ou modifier des pages
- ❌ Installer/désactiver des extensions
- ❌ Modifier les paramètres de WordPress
- ❌ Accéder aux menus "Apparence", "Extensions", "Outils"

### 11.3 Tableau récapitulatif des rôles et permissions

| Fonctionnalité | Administrateur | Éditeur | Auteur |
|---|---|---|---|
| **Créer des articles** | Oui (tous) | Oui (tous) | Oui (seuls) |
| **Publier des articles** | Oui | Oui | Oui (propres uniquement) |
| **Modifier des pages** | Oui | Oui | Non |
| **Installer des extensions** | Oui | Non | Non |
| **Modifier les paramètres** | Oui | Non | Non |
| **Créer des utilisateurs** | Oui | Non | Non |
| **Accéder au menu Extensions** | Oui | Non | Non |
| **Accéder au menu Apparence** | Oui | Oui | Non |
| **Modérer les commentaires** | Oui | Oui | Non |
| **Exporter importer** | Oui | Oui | Non |

### 11.4 Déconnexion et reconnexion
1. Déconnecter le compte admin : se déconnecter du back-office
2. Se connecter avec le compte **éditeur** : `http://localhost/departement-informatique/wp-admin` → `editeur.tim` / `EditorPass2026!`
3. Vérifier l'interface réduite (certains menus disparaissent)
4. Tester la création d'un article simple
5. Se déconnecter, se connecter avec le compte **auteur** : `auteur.omar` / `AuthorPass2026!`
6. Vérifier les restrictions d'accès
7. Se reconnecter finalement avec **admin** pour vérifier que tout fonctionne

---

## 12. Tests et validation

### 12.1 Checklist d'installation fonctionnelle

| # | Test | Résultat (O/N/NA) | Observations |
|---|---|---|---|
| 1 | XAMPP Apache + MySQL démarrés | | |
| 2 | Accès à `http://localhost` | | |
| 3 | Accès à phpMyAdmin | | |
| 4 | Base de données `departement_db` créée | | |
| 5 | WordPress installé avec succès | | |
| 6 | Connexion au back-office (admin) | | |
| 7 | Permaliens configurés (`/%postname%/`) | | |
| 8 | Langue française activée | | |
| 9 | Fuseau horaire correct | | |
| 10 | Thème Twenty Twenty-Four actif | | |
| 11 | 5 pages créées (Accueil, À propos, Formations, Contact, Galerie) | | |
| 12 | 3 articles publiés | | |
| 13 | Médiathèque avec images | | |
| 14 | Extensions (Wordfence, WPForms) installées | | |
| 15 | 3 comptes utilisateurs testés (Admin/Éditeur/Auteur) | | |
| 16 | Menu principal fonctionnel | | |
| 17 | Formulaire de contact opérationnel | | |
| 18 | Site responsive (testé sur mobile) | | |
| 19 | Absence d'erreurs PHP critiques | | |
| 20 | Toutes les captures d'écran réalisées | | |

### 12.2 Test du responsive design
1. **Ordinateur** : Largeur fenêtre ≥ 1200 px → vérifier la mise en page
2. **Tablette** : Largeur ~ 768 px → vérifier que les colonnes se superposent correctement, les boutons CTA restent accessibles
3. **Mobile** : Largeur ≤ 480 px → vérifier :
   - Le menu se transforme en "hamburger menu"
   - Le texte est lisible sans zoom (taille de police ≥ 16 px)
   - Les images s'adaptent (pas de débordement)
   - Les formulaires sont utilisables (champs assez grands)
   - Le bouton CTA est bien visible

### 12.3 Test du formulaire de contact
1. Remplir le formulaire sur la page Contact
2. Laisser les champs requis vides → doit afficher des messages d'erreur
3. Remplir avec une adresse e-mail invalide → erreur de format
4. Cliquer sur "Envoyer" avec tous les champs corrects → doit afficher un message de succès
5. Vérifier que l'administration reçoit un e-mail (si la configuration mail est opérationnelle en local, sinon tester le mode "simulation")

### 12.4 Vérification des liens cassés
1. Cliquer sur chaque lien du menu
2. Cliquer sur chaque lien dans les articles
3. Vérifier les ancres internes (`#identifiant`)
4. Utiliser un plugin comme "Broken Link Checker" si disponible
5. Noter les URLs en 404 et les corriger ou supprimer

### 12.5 Capture d'écran des tests
Pour chaque test validé, réaliser une capture d'écran dans le dossier `TP5_WORDPRESS/captures/` numéroté selon la checklist ci-dessus.

---

## 13. Captures d'écran obligatoires

### Numérotation et description

| # | Sujet de la capture | Emplacement attendu |
|---|---|---|
| 1 | Installation XAMPP avec services en cours | `captures/01_xampp-services.jpg` |
| 2 | Page d'accueil de phpMyAdmin avec BDD créée | `captures/02_base_de_donnees.jpg` |
| 3 | Tableau de bord WordPress (connexion réussie) | `captures/03_tableau_bord.jpg` |
| 4 | Apparence → Thèmes : Twenty Twenty-Four actif | `captures/04_apparence.jpg` |
| 5 | Pages créées : liste dans le menu | `captures/05_pages.jpg` |
| 6 | Articles publiés : liste dans le blog | `captures/06_articles.jpg` |
| 7 | Médiathèque : images uploadées avec noms/alt | `captures/07_mediatheque.jpg` |
| 8 | Extensions installées : Wordfence + WPForms | `captures/08_extensions.jpg` |
| 9 | Utilisateurs : les 3 comptes créés | `captures/09_utilisateurs.jpg` |
| 10 | Permissions :interface différente selon les rôles | `captures/10_permissions.jpg` |
| 11 | Permaliens : réglage sur "Nom de la publication" | `captures/11_permalien.jpg` |
| 12 | Aperçu mobile (mode responsif du navigateur) | `captures/12_responsive.jpg` |

**Note importante** : Toutes les captures doivent être **réelles** et prises depuis l'installation locale. Aucune capture falsifiée ou scénarisée ne sera acceptée pour la validation du TP.

---

## 14. Livrables finaux

### Structure du dossier à remettre
```
TP5_WORDPRESS/
├── documentation/
│   ├── rapport_TP5.docx        (document Word complet)
│   ├── rapport_TP5.pdf         (export PDF du rapport)
│   └── fiche_configuration.md  (fiche technique résumée)
├── captures/
│   └── 12 captures réelles numérotées de 01 à 12
├── exports/
│   ├── rapport_TP5.docx
│   └── rapport_TP5.pdf
└── README.md                   (ce fichier)
```

### Contenu attendu dans la documentation

#### 1. Introduction (1 page max)
- Contexte du TP (module Culture digitale, Sujet 5)
- Objectifs visés pour ce projet WordPress
- Brève présentation de l'approche choisie

#### 2. Objectifs (listés)
1. Installer et configurer WordPress en local
2. Créer un site vitrine professionnel
3. Gérer les pages, articles et médias
4. Configurer les extensions de sécurité et de formulaire
5. Gérer les rôles utilisateurs et permissions
6. Valider le responsive design
7. Réaliser des tests complets

#### 3. Environnement technique (déjà vu au point 1)
- Système, matériel, versions logelles
- Prérequis vérifiés

#### 4. Installation (points 2 + 3 du guide)
- Étapes détaillées avec captures
- Problèmes rencontrés et résolus

#### 5. Configuration (point 4)
- Paramétrage de base (langue, heure, permaliens)
- Choix du thème et design

#### 6. Création des pages (point 6)
- Structure de chaque page
- Contenu ajouté
- Paramètres spécifiques

#### 7. Création des articles (point 7)
- Les 3 articles avec leurs métadonnées (catégories, tags, image à laune)
- Exemples d'extraits et contenu

#### 8. Gestion des images (point 8)
- Médiathèque organisée
- Optimisation poids/ dimensions
- Textes alternatifs

#### 9. Extensions (point 10)
- Wordfence Security : configuration
- WPForms Lite : création de formulaire

#### 10. Gestion des utilisateurs (point 11)
- Tableau des 3 comptes et permissions
- Résultats des tests

#### 11. Tests (point 12)
- Checklist de validation
- Résultats des tests de responsive, formulaire, liens
- captures des tests

#### 12. Difficultés rencontrées
- Liste honnête des problèmes rencontrés
- Solutions trouvées (ou besoin d'aide)
- Exemples : port 80 bloqué, thème incompatible,extension conflictuelle,etc.

#### 13. Conclusion (1/2 page)
- Bilan de la réalisation
- Ce qui a fonctionné/posé problème
- Perspectives (mise en ligne réelle, améliorations futures)

---

## Méthode de travail recommandée

### Phase 1 : Préparation (30 min)
1. Vérifier l'environnement (XAMPP, versions PHP/MySQL)
2. Libre espace disque et ports disponibles
3. Prévoir un bloc-notes pour consigner les étapes

### Phase 2 : Installation (45 min)
1. Démarrer XAMPP
2. Créer la base de données
3. Télécharger et installer WordPress
4. Configurer wp-config.php
5. Lancer l'assistant d'installation

### Phase 3 : Configuration de base (30 min)
1. Paramètres généraux (langue, fuseau horaire)
2. Permaliens
3. Thème et design
4. Création des 5 pages de base

### Phase 4 : Contenu (60 min)
1. Rédiger les 3 articles (textes provisoires)
2. Télécharger et optimiser les images
3. Assigner catégories/étiquettes
4. Ajouter images à la une

### Phase 5 : Extensions et utilisateurs (30 min)
1. Installer Wordfence + WPForms
2. Configurer les deux
3. Créer les 3 comptes utilisateurs
4. Tester les permissions

### Phase 6 : Tests et validation (45 min)
1. Vérifier chaque item de la checklist
2. Tester le responsive (navigateur ou outils dev)
3. Capturer les écrans validés
4. Noter les résultats dans la checklist

### Phase 7 : Documentation (45 min)
1. Remplir le fichier fiche_configuration.md
2. Rédiger le rapport dans le fichier documentation/rapport_TP5.docx
3. Exporter en PDF
4. Vérifier la cohérence de tout le dossier

### Phase 8 : Remise (10 min)
1. Vérifier que tous les fichiers sont présents
2. Numéroter les captures
3. S'assurer que le dossier est complet
4. Remettre au professeur

---

## Remerciements et contacts

En cas de difficultés techniques non résolues localement :
- Consulter la documentation officielle WordPress : codex.wordpress.org
- Forums d'aide : wordpress.org/support
- Ressources de la Faculté : service informatique
- Rétro-ingénierie : documentation existante des précédents M2 SDIA

---

**Dernière modification : 17 décembre 2026**  
**Réalisé par : [Nom Étudiant]**  
**Module : Culture digitale — Sujet 5 : Économie du numérique**