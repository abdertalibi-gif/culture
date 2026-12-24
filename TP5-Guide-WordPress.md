# TP WordPress — Guide pas à pas (Sujet 5 : Économie du numérique)

> Objectif final : un **site vitrine local** (pages + articles + galerie + navigation + rôles) avec toutes les **captures d'écran** listées. Les textes des pages et des 3 articles sont fournis en **Annexe A** : il suffit de les copier-coller.

---

## 0. Prérequis (≈ 20 min)

1. Télécharger **XAMPP** (https://www.apachefriends.org) et l'installer (chemin par défaut : `C:\xampp`).
2. Ouvrir le **XAMPP Control Panel** et démarrer **Apache** et **MySQL**.
   - ⚠️ Si Apache ne démarre pas : le port 80 est souvent occupé (Skype, IIS). Panneau XAMPP → `Config` → `httpd.conf` → remplacer `Listen 80` par `Listen 8080` (et `ServerName localhost:8080`), puis accès via `http://localhost:8080`.
3. Télécharger **WordPress** (https://fr.wordpress.org/download/) → fichier `.zip`.
4. Créer le dossier du site : extraire le zip dans `C:\xampp\htdocs\` et **renommer le dossier** en `clubinfo` (ou un nom de votre choix).

📸 Capture : XAMPP Control Panel avec Apache et MySQL « running » (vert).

---

## 1. a) Installation et paramétrage

### 1.1 Créer la base de données
1. Aller sur `http://localhost/phpmyadmin`.
2. Onglet **Bases de données** → nom : `clubinfo_db` → Interclassement : `utf8mb4_unicode_ci` → **Créer**.

📸 Capture : phpMyAdmin montrant la base `clubinfo_db` créée.

### 1.2 Installer WordPress
1. Aller sur `http://localhost/clubinfo`.
2. L'assistant s'ouvre : choisir **Français** → Continuer.
3. Renseigner :
   - Nom de la base : `clubinfo_db`
   - Identifiant : `root`
   - Mot de passe : *(vide)*
   - Hôte : `localhost`
   - Préfixe des tables : `wp_`
4. Titre du site : `Club Informatique — Département d'informatique` ; identifiant admin (ex. `admin`), mot de passe **solide**, votre e-mail.
5. Se connecter sur `http://localhost/clubinfo/wp-admin`.

📸 Captures : écran « Informations de base de données », écran « Félicitations » / tableau de bord admin.

### 1.3 Configurer les permaliens
`Réglages → Permaliens` → cocher **« Titre de la publication »** → Enregistrer.

📸 Capture : écran Permaliens réglé.

### 1.4 Installer un thème
`Apparence → Thèmes → Ajouter` → installer un thème gratuit, par exemple **Astra** ou rester sur **Twenty Twenty-Four** (thème par défaut, moderne et éditable). → **Activer**.

📸 Capture : page Thèmes avec le thème actif.

### 1.5 Installer 2 extensions utiles
`Extensions → Ajouter` → rechercher, installer, activer :

| Extension | Rôle | Utilité pédagogique (à justifier dans le rapport) |
|---|---|---|
| **Wordfence Security** | Sécurité | Pare-feu + antivirus : protège le site (identifiant unique, comptes, malware). |
| **WPForms Lite** | Formulaire | Créer le formulaire de la page **Contact** sans coder. |
| *(Optionnel)* W3 Total Cache | Cache | Accélère l'affichage en local. |

📸 Captures : liste des extensions installées + page de réglages de Wordfence (ou lancez l'assistant d'activation).

### 1.6 Fiche de configuration (livrable)
Compléter et capturer cette fiche :

| Paramètre | Valeur |
|---|---|
| URL locale | http://localhost/clubinfo |
| Version WordPress | *(Affichée dans Tableau de bord → Accueil)* |
| Thème actif | |
| Extensions actives | Wordfence Security, WPForms Lite |
| Permaliens | Titre de la publication |
| Base de données / interclassement | clubinfo_db / utf8mb4_unicode_ci |
| Accès admin (URL) | http://localhost/clubinfo/wp-admin |
| Compte administrateur | *(identifiant, PAS le mot de passe)* |

---

## 2. b) Création des contenus (site vitrine)

### 2.1 Les 4 pages
`Pages → Ajouter`. Créer **Accueil**, **À propos**, **Formations**, **Contact** avec les textes fournis en **Annexe A.1**. Pour chaque page : bloc d'en-tête (titre) + 2–3 paragraphes. Publier.

- **Accueil** : définir comme page d'accueil → `Réglages → Lecture` → « Une page statique » → Page d'accueil : **Accueil**.
- **Contact** : insérer le bloc **WPForms** (formulaire « Formulaire simple de contact »).

### 2.2 Les 3 articles (liés au Sujet 5)
`Articles → Ajouter` — utiliser les textes de **Annexe A.2** :

| Article | Catégorie | Étiquettes |
|---|---|---|
| Économie de l'attention : quand notre temps vaut de l'or | Culture digitale | attention, publicité, GAFAM |
| Capitalisme de surveillance : l'utilisateur est-il le produit ? | Culture digitale | données, surveillance, RGPD |
| Débat : faut-il rémunérer nos données personnelles ? | Vie du club | débat, RGPD, microtravail |

Créer d'abord les catégories et étiquettes dans `Articles → Catégories` / `Articles → Étiquettes`, puis les affecter à chaque article (bloc « Catégories » de la colonne latérale).

📸 Captures : liste des pages, liste des articles, écran d'un article avec catégorie/étiquettes visibles.

### 2.3 Menu principal et pied de page
1. `Apparence → Menus` → créer un menu **« Menu principal »** : Accueil, À propos, Formations, Contact, Blog. → Zone : *Menu principal*.
2. Pied de page : `Apparence → Personnaliser (ou Éditeur du site) → Pied de page` → ajouter un bloc de texte : *« © 2027 — Club Informatique, Département d'informatique, Faculté des sciences — Master SDIA »* + lien vers la page Contact.

📸 Captures : écran Menus, site affiché avec menu + pied de page.

---

## 3. c) Gestion des images

1. **Nommage propre** (en minuscules, tirets, sans accents) AVANT l'envoi :
   - `etudiants-club-info.jpg`, `salle-tp-informatique.jpg`, `conference-attention.jpg`, `debats-donnees.jpg`, `web-3-galerie.jpg`…
2. **Optimisation** : compresser chaque image (https://squoosh.app ou https://tinypng.com) → viser **< 200 Ko**, largeur max 1200 px.
3. `Médias → Ajouter un fichier` : téléverser 6 à 8 images. Compléter **Titre, Texte alternatif (alt)** pour chacune.
4. **Image à la une** : pour CHAQUE article → colonne latérale `Article → Image mise en avant` → choisir une image.
5. **Page Galerie** : `Pages → Ajouter` → titre **Galerie** → bloc **Galerie** (ou plusieurs blocs Image en colonnes) → sélectionner les images → Publier → l'ajouter au menu.

📸 Captures : médiathèque (avec titres/alt renseignés), image à la une d'un article, page Galerie en front-office.

---

## 4. d) Gestion des liens hypertextes

1. **Liens internes** : dans l'article 1, insérer un lien vers la page Formations ; dans l'article 2, un lien vers l'article 3 ; etc. (Sélectionner du texte → bouton lien → chercher la page.)
2. **Liens externes (sources)** : dans les articles, lier par ex. :
   - https://www.cnil.fr (CNIL — données personnelles)
   - https://ec.europa.eu/info/law/law-topic/data-protection_fr (RGPD)
   - https://www.attention-economy.org ou un article de presse de référence
   → cocher **« Ouvrir dans un nouvel onglet »** pour les liens externes.
3. **Ancre** : sur la page **Formations** :
   - cliquer sur le titre de section (ex. « Licence ») → Réglages du bloc → Avancé → **Ancre HTML** : `licence` ;
   - ailleurs sur la page, créer un lien pointant vers `#licence` (ou depuis l'Accueil : `http://localhost/clubinfo/formations/#licence`).
4. **Bouton CTA (appel à l'action)** : sur la page **Accueil**, ajouter un bloc **Boutons** : texte `Rejoindre le club →` → lien vers `/contact`. Le mettre en valeur (couleur du thème, centré).

📸 Captures : un lien interne édité, le bloc Bouton CTA sur l'Accueil, la page Formations avec l'ancre fonctionnelle.

Vérification finale : cliquer **tous** les liens du menu et des articles (aucun 404).

---

## 5. e) Gestion des utilisateurs (équipe éditoriale)

### 5.1 Créer les 3 comptes
`Utilisateurs → Ajouter` :

| Identifiant | Rôle | E-mail (fictif) |
|---|---|---|
| `admin` | Administrateur | admin@clubinfo.local *(déjà existant)* |
| `sara.editeur` | Éditeur | sara@clubinfo.local |
| `omar.auteur` | Auteur | omar@clubinfo.local |

Décocher « Envoyer la notification » si vous n'avez pas de serveur de messagerie en local.

### 5.2 Tester les permissions
Se déconnecter, se reconnecter sous **chaque** compte et noter ce qui est possible :

| Action testée | Admin | Éditeur | Auteur |
|---|---|---|---|
| Voir le tableau de bord | ✅ | ✅ | ✅ |
| Publier un article | ✅ | ✅ | ✅ (les siens uniquement) |
| Modifier l'article d'un autre | ✅ | ✅ | ❌ |
| Créer/modifier une **page** | ✅ | ✅ | ❌ |
| Gérer catégories/étiquettes | ✅ | ✅ | ❌ (peut seulement en choisir) |
| Modérer les commentaires | ✅ | ✅ | ❌ |
| Installer un thème/une extension | ✅ | ❌ | ❌ |
| Gérer les utilisateurs | ✅ | ❌ | ❌ |

📸 Captures : page Utilisateurs (liste des 3 rôles) + 2–3 captures montrant les menus différents selon le rôle (ex. : « Auteur » n'a pas `Apparence` ni `Extensions`).

### 5.3 Rédiger le tableau récapitulatif (livrable)
Recopier le tableau 5.2 dans votre rapport Word et compléter avec vos observations de test réelles (ce que vous avez réellement réussi/échoué à faire avec chaque compte).

📸 Captures : tentative échouée (ex. Auteur qui tente d'accéder à `Extensions` → message « Vous n'avez pas les droits »).

---

## 6. Checklist finale des captures WordPress

| # | Capture | Partie |
|---|---|---|
| 1 | XAMPP Apache + MySQL démarrés | 0 |
| 2 | Base de données créée dans phpMyAdmin | 1.1 |
| 3 | Assistant d'installation / Félicitations | 1.2 |
| 4 | Tableau de bord admin | 1.2 |
| 5 | Permaliens | 1.3 |
| 6 | Thème actif | 1.4 |
| 7 | Extensions installées | 1.5 |
| 8 | Liste des pages / liste des articles | 2 |
| 9 | Menu principal + pied de page affichés | 2.3 |
| 10 | Médiathèque + image à la une + Galerie | 3 |
| 11 | CTA + ancre + lien externe | 4 |
| 12 | Utilisateurs (3 rôles) + différence de menus | 5 |

---

## Annexe A. Textes prêts à copier-coller

### A.1 Pages

**Accueil**
> Bienvenue au Club Informatique du Département d'informatique de la Faculté des sciences. Le club accompagne les étudiants du Master SDIA et des filières licences dans la découverte de la culture digitale : ateliers techniques, conférences et débats. Notre fil rouge cette année : **l'économie du numérique et l'économie de l'attention**. Rejoignez-nous pour comprendre les coulisses des plateformes, des données et des algorithmes.

*(Ajouter ici le bouton CTA : « Rejoindre le club → » vers /contact.)*

**À propos**
> Créé par des étudiants, le Club Informatique est un espace d'échange autour des technologies et de leurs enjeux de société. Nos activités : ateliers pratiques (Word, Excel, PowerPoint, web, WordPress, e-commerce), veille technologique et débats citoyens sur le numérique. Nous défendons un usage **critique, éthique et responsable** du numérique.

**Formations**
> Le club organise chaque semestre des cycles de formation. *(Mettre chaque titre en Titre 2 avec une ancre HTML : ateliers, conférences, débats.)*
> **Ateliers pratiques** — bureautique (Word, Excel, PowerPoint), développement web (HTML/CSS), création de sites (WordPress) et e-commerce (PrestaShop).
> **Conférences** — intervenants invités sur les plateformes numériques, l'intelligence artificielle et la protection des données.
> **Débats** — chaque mois, un thème d'actualité, comme « Faut-il rémunérer nos données personnelles ? ».

**Contact**
> Une question, une idée d'atelier, envie de rejoindre l'équipe ? Écrivez-nous via le formulaire ci-dessous ou retrouvez-nous au laboratoire d'informatique. *(Insérer le formulaire WPForms.)*

### A.2 Articles (300–400 mots chacun, à ajuster)

**Article 1 — Économie de l'attention : quand notre temps vaut de l'or**
> Les plus grandes plateformes du monde ne vendent ni recherche, ni vidéos, ni réseaux sociaux : elles vendent **notre attention**. Hébert Simon le résumait déjà en 1971 : « la richesse de l'information crée une pauvreté de l'attention ». Aujourd'hui, ce constat structure un modèle économique entier : plus un utilisateur reste sur l'application, plus il voit de publicités, plus la plateforme gagne.
> Les notifications, le défilement infini et les recommandations automatiques sont conçus pour capter et retenir le regard — c'est ce que certains chercheurs appellent l'économie de l'attention. Comprendre ces mécanismes, c'est retrouver du pouvoir sur son temps d'écran. *(Ajouter un lien interne vers la page Formations : « Discuté lors de nos ateliers ».)*

**Article 2 — Capitalisme de surveillance : l'utilisateur est-il le produit ?**
> « Si vous ne payez pas le produit, vous êtes le produit. » La formule résume le modèle des GAFAM : des services gratuits financés par la collecte massive de données comportementales. Shoshana Zuboff parle de « capitalisme de surveillance » : les données de navigation, de localisation ou d'interaction sont transformées en prédictions, puis en revenus publicitaires.
> Le microtravail (étiquetage d'images, modération de contenu) complète ce tableau : derrière l'« intelligence » des plateformes, des milliers de travailleurs anonymes. Face à cela, le RGPD impose consentement, droit d'accès et de suppression. *(Lien externe : cnil.fr. Lien interne vers l'article « Débat ».)*

**Article 3 — Débat : faut-il rémunérer nos données personnelles ?**
> Nos données valent des milliards : faut-il nous les payer ? **Pour** : nos données créent la valeur des plateformes, les rétribuer rétablirait une forme de justice et ferait remonter le coût réel des services « gratuits ». **Contre** : le prix serait dérisoire au niveau individuel, la protection échangerait un droit fondamental contre de l'argent, et les plus précaires vendraient d'abord leur intimité.
> Le débat du club a montré qu'une troisième voie existe : des **droits renforcés** (portabilité, consentement réel) plutôt qu'un simple marchandage. Et vous, qu'en pensez-vous ? Répondez en commentaire ou contactez le club.

---

*Enregistrez toutes vos captures dans un dossier `captures-wordpress/` numérotées comme la checklist (section 6).*
