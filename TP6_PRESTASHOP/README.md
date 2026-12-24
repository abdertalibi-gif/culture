# TP 6 — PrestaShop : SDIA Tech Store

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
2. [Installation de PrestaShop](#2-installation-de-prestashop)
3. [Configuration de base](#3-configuration-de-base)
4. [Design et identité visuelle](#4-design-et-identité-visuelle)
5. [Gestion des produits](#5-gestion-des-produits)
6. [Gestion des clients](#6-gestion-des-clients)
7. [Gestion des commandes](#7-gestion-des-commandes)
8. [Gestion des paiements](#8-gestion-des-paiements)
9. [Modules](#9-modules)
10. [Tests et validation](#10-tests-et-validation)
11. [Captures d'écran](#11-captures-décran-obligatoires)
12. [Livrables](#12-livrables)

---

## 1. Environnement technique

### 1.1 Matériel et système
- **Ordinateur** : Portable sous Windows 11
- **Processeur** : Intel Core i7 (ou équivalent)
- **RAM** : 8 Go minimum recommandé
- **Espace disque** : 3 Go libres minimum pour PrestaShop + XAMPP

### 1.2 Logiciels installés
- **XAMPP v3.3.0** (ou supérieur) — `C:\xampp`
  - Apache HTTP Server
  - MariaDB 10.11.19
  - PHP 8.3.37
  - phpMyAdmin
- **PrestaShop** dernière version stable (à télécharger depuis prestashop.com)
- **Navigateur** : Firefox / Chrome / Edge à jour

### 1.3 Versions clés (vérifiées le 17 décembre 2026)
```text
PHP              : 8.3.37
MariaDB          : 10.11.19
Apache           : 2.4.58
PrestaShop       : 8.0 ou 8.1 (dernière version stable)
phpMyAdmin       : 5.2.2
```

### 1.4 Ports utilisés
- **Port 80** : HTTP (Apache) — *Vérifier qu'il n'est pas occupé par Skype, IIS, etc.*
- **Port 443** : HTTPS (optionnel, avec ngrok ou certificat)
- **Port 8080** : Alternative si port 80 bloqué
- **Port 22** : SSH (FileZilla, optionnel)
- **Port 3306** : MySQL/MariaDB (local uniquement)

### 1.5 Arborescence du projet
```
TP6_PRESTASHOP/
├── documentation/
│   ├── rapport_TP6.docx
│   ├── rapport_TP6.pdf
│   └── fiche_configuration.md
├── captures/
│   └── 19 captures numérotées de 01 à 19
├── exports/
│   ├── rapport_TP6.docx
│   └── rapport_TP6.pdf
└── README.md
```

---

## 2. Installation de PrestaShop

### 2.1 Téléchargement de PrestaShop
1. Allez sur https://www.prestashop.com/fr/telechargements
2. Téléchargez la dernière version stable (8.x)
3. Enregistrez le fichier `.zip` dans `C:\xampp\htdocs\`
4. Décompressez (clic droit → "Extraire tout")
5. Renommez le dossier en `sdia-tech-store`
   - Chemin final : `C:\xampp\htdocs\sdia-tech-store\`

### 2.2 Création de la base de données
1. Ouvrir phpMyAdmin : `http://localhost/phpmyadmin`
2. Cliquer sur l'onglet **"Bases de données"** (Databases)
3. Nommer la base : `sdia_tech_store_db`
   - Interclassement : `utf8mb4_general_ci`
   - Cliquer sur **"Créer"**
4. Vérifier l'apparition de la base dans la liste à gauche

### 2.3 Lancement de l'installateur
1. Ouvrir le navigateur à l'adresse : `http://localhost/sdia-tech-store/`
2. L'assistant d'installation PrestaShop s'affiche en plusieurs étapes :

   **Étape 1 : Informations de base**
   - Pays : Maroc
   - Langue par défaut : Français
   - Devise par défaut : MAD (Dirham marocain)
   - Cliquer sur "Continuer"

   **Étape 2 : Coordonnées de la boutique**
   - Nom de la boutique : `SDIA Tech Store`
   - Adresse : Département d'Informatique, Faculté des Sciences, BP 133, 40000 Meknès, Maroc
   - Téléphone : *[à confirmer, ex. : +212 5x xx xx xx xx]*
   - E-mail : `[sdia.tech.store@univ-mls.dz]`
   - Cliquer sur "Continuer"

   **Étape 3 : Informations de la base de données**
   - Hôte : `localhost`
   - Nom de la base : `sdia_tech_store_db`
   - Utilisateur : `root`
   - Mot de passe : `(vide)`
   - Préfixe des tables : `ps_` (laisser par défaut)
   - Cliquer sur "Continuer"

   **Étape 4 : Configuration du compte administrateur**
   - Identifiant : `admin`
   - Mot de passe : `[à définir localement — ne jamais stocker dans le dépôt]`
   - E-mail : `[admin@sdia-tech-store.local]`
   - Cliquer sur "Continuer"

   **Étape 5 : Installation**
   - Laisser les cases cochées par défaut (création d'exemples, modules, etc.)
   - Cliquer sur "Installer"
   - Attendre l'écran de réussite : "Félicitations, PrestaShop est installé"

   **Étape 6 : Connexion**
   - URL back-office : `http://localhost/sdia-tech-store/admin`
   - Identifiant : `admin`
   - Mot de passe : *[celui défini à l'étape 5]*
   - Se connecter et vérifier l'accès au tableau de bord

### 2.4 Suppression du dossier installation
1. Après l'installation réussie, supprimer le dossier `install` situé à la racine du site :
   `C:\xampp\htdocs\sdia-tech-store\install`
2. **Sécurité** : Cela empêche réinstallation non autorisée

### 2.5 Renommage du dossier admin (optionnel mais recommandé)
1. Renommer le dossier `admin` en quelque chose de moins évident, ex. `adm1nSDIA2026`
2. Notez le nouveau nom pour y accéder : `http://localhost/sdia-tech-store/adm1nSDIA2026`

### 2.6 Conclusion de l'installation
À l'issue de cette phase :
- ✅ PrestaShop 8.x est installé avec succès
- ✅ Base de données `sdia_tech_store_db` créée
- ✅ Compte administrateur créé
- ✅ Boutique accessible en local sur `http://localhost/sdia-tech-store/`
- ✅ Prêt pour la configuration de base

---

## 3. Configuration de base

### 3.1 Langue française
1. Dans le back-office : `Paramètres → Localisation → Langues`
2. Cliquer sur "Ajouter une nouvelle langue"
3. Sélectionner **Français** dans la liste
4. Cliquer sur "Enregistrer"
5. Définir le français comme langue par défaut

### 3.2 Devise MAD (Dirham marocain)
1. Dans le back-office : `Paramètres → Localisation → Devises`
2. Cliquer sur "Ajouter une nouvelle devise"
3. Nom : `MAD — Dirham marocain`
   Code : `MAD`
   Symbole : `د.م.`
   Taux de change : `1` (par défaut, par rapport au USD ou EUR selon paramétrage)
4. Cliquer sur "Enregistrer"
5. Définir le MAD comme devise par défaut

### 3.3 Fuseau horaire
1. Dans le back-office : `Paramètres → Localisation → Heure`
2. Fuseau horaire : `Europe/Paris` (ou `Africa/Casablanca` pour l'heure du Maroc)
3. Enregistrer

### 3.4 Permaliens (URLs friendly)
1. Dans le back-office : `Paramètres → SEO & URLs`
2. Activer l'option "Activer les URL amicales"
3. Mode d'écriture d'URL : `generic` ou `category` selon préférence
4. Enregistrer les modifications
5. Tester une page produit : l'URL doit être de type `/ordinateur/nom-du-produit/` et non `?id_produits=123`

### 3.5 Mode catalogue (optionnel)
Si la boutique ne doit pas accepter de commandes réelles en local :
1. `Paramètres → Commandes → Mode de commande`
2. Sélectionner "Mode catalogue" ou désactiver les paiements
3. Ou simplement ne pas configurer de méthodes de paiement

---

## 4. Design et identité visuelle

### 4.1 Choix du thème
PrestaShop s'installe avec le thème **Classic** par défaut. Pour ce TP, nous allons le personnaliser.

**Options :**
- **Thème par défaut Classic** : Personnaliser via `Paramètres → Apparence → Personnaliser`
- **Thème gratuit** depuis le marketplace PrestaShop (ex: `boilerplate`, `default theme`)
- **Thème payant** plus travaillé (optionnel)

Pour ce TP, nous utiliserons et personnaliserons le thème **Classic** inclus.

### 4.2 Logo et favicon
1. **Créer un logo** :
   - Dimensions recommandées : 260×260 px (carré)
   - Couleurs : bleu marine `#2C3E50`, cyan `#1ABC9C`, blanc `#FFFFFF`
   - Représenter : "SDIA Tech Store" ou un icône ordinateur/panier
   - Enregistrer sous format PNG (avec transparence) : `logo-sdia-tech-store.png`

2. **Créer un favicon** :
   - Dimensions : 32×32 px ou 64×64 px
   - Enregistrer sous format ICO ou PNG : `favicon-sdia.ico`
   - Placer à la racine du site : `C:\xampp\htdocs\sdia-tech-store\favicon.ico`
   - Ou uploader via `Paramètres → Appearance → Logo & favicon`

3. **Dans PrestaShop** :
   - `Paramètres → Apparence → Logo & favicon`
   - Télécharger le logo dans le champ "Logo"
   - Télécharger le favicon dans le champ "Favicon"
   - Prévisualiser et enregistrer

### 4.3 Couleurs de la charte
Conformément au thème SDIA Tech Store :

| Usage | Code CSS | Description |
|---|---|---|
| **Bleu marine principal** | `#2C3E50` | En-tête, pieds de page, liens |
| **Cyan secondaire** | `#1ABC9C` | Boutons CTA, surlignage, icônes |
| **Blanc** | `#FFFFFF` | Arrière-plan, cartes, zones claires |
| **Gris moyen** | `#7F8C8D` | Texte secondaire, bordures désignées |
| **Fond très clair** | `#F8F9FA` | Fonds de sections, hover |

**Personnalisation dans PrestaShop** :
- `Paramètres → Apparence → Couleurs` (si le thème le permet)
- Personnaliser les couleurs principales, secondaires, liens, boutons
- Ou modifier directement `themes/classic/assets/css/global.css` (en faisant attention de ne pas modifier les fichiers cœur)

### 4.4 Bannière d'accueil
1. Dimensions : 1920×400 px ou 1440×300 px
2. Créer une image nommée `banner-accueil.jpg` ou `.png`
3. Couleurs : fond bleu marine avec le texte "SDIA Tech Store" en cyan
4. Uploader via `Paramètres → Apparence → Bannière` ou dans le configurateur de thème
5. Texte alternatif : "SDIA Tech Store - Boutique d'informatique et accessoires numériques"

### 4.5 Navigation claire
- Menu principal horizontal avec catégories principales :
  - Ordinateurs
  - Accessoires informatiques
  - Claviers et souris
  - Composants
  - Stockage
  - Accessoires mobiles
  - Contact
- Footer avec liens : Accueil, Conditions, Mentions légales, Contact, Plan du site

---

## 5. Gestion des produits

### 5.1 Création des catégories et sous-catégories
`Catalogue → Catégories` :

```
SDIA Tech Store (racine)
├── Ordinateurs
│   ├── PC de bureau
│   └── Ordinateurs portables
├── Accessoires informatiques
│   ├── Hubs et adaptateurs
│   └── Câbles et connectiques
├── Claviers et souris
│   ├── Claviers mécaniques
│   ├── Souris gaming
│   └── Souris bureautique
├── Composants
│   ├── Processeurs
│   ├── Cartes graphiques
│   └── Mémoire RAM
├── Stockage
│   ├── Disques SSD
│   ├── Disques durs HDD
│   └── Clés USB
└── Accessoires mobiles
    ├── Coques et étuis
    ├── Chargeurs et câbles
    └── Protections d'écran
```

**Actions** :
1. Cliquer sur "Ajouter une nouvelle catégorie"
2. Nommer la catégorie
3. Choisir la catégorie parente (racine ou sous-catégorie)
4. Activer "Visible" si nécessaire
5. Enregistrer
6. Répéter pour toutes les catégories ci-dessus

### 5.2 Les 10 produits fictifs
`Catalogue → Produits → Ajouter un nouveau produit`

| # | Nom du produit | Catégorie | Prix (MAD) | Stock | Référence | Promotion |
|---|---|---|---|---|---|---|
| 1 | PC Gaming Atlas | Ordinateurs | 4 599 | 15 | ATL-PC-GAMING | -10 % (promo rentrée) |
| 2 | PC Bureau Pro | Ordinateurs | 3 299 | 20 | PC-BUR-PRO | |
| 3 | Clavier Mechanic Pro | Claviers et souris | 499 | 30 | KB-MEC-PRO | |
| 4 | Sourise Gaming Storm | Claviers et souris | 299 | 45 | MS-STORM-GAMING | |
| 5 | Sourise Bureautique Basic | Claviers et souris | 129 | 100 | MS-BAS-BASIC | |
| 6 | SSD 1 To NVMe | Stockage | 899 | 25 | SSD-1TB-NVME | |
| 7 | Clé USB 64 Go | Stockage | 89 | 200 | KB-USB-64GO | |
| 8 | Processeur i7-13700 | Composants | 2 499 | 12 | PRO-I7-13700 | |
| 9 | Carte Graphique RTX 3060 | Composants | 3 299 | 8 | GPU-RTX3060 | **Promo** : -15 % |
| 10 | Coque iPhone 15 | Accessoires mobiles | 149 | 80 | COQ-iP15 | |

**Détails par produit** :

1. **PC Gaming Atlas** (ID 1) :
   - Catégorie : Ordinateurs > PC de bureau
   - Prix : 4 599 MAD (prix barré 5 099 MAD pour montrer la promo)
   - Stock : 15 unités
   - Référence : ATL-PC-GAMING
   - Image : `pc-gaming-atlas.jpg` (1200×800 px, optimisée < 200 Ko)
   - Description : "PC de gaming haute performance avec processeur i7, carte graphique RTX 3060, 16 Go RAM, 512 Go SSD. Idéal pour les jeux récents et le création de contenu."
   - Marque : Atlas
   - Compatible avec les jeux récents, mise à niveau possible

2. **PC Bureau Pro** (ID 2) :
   - Catégorie : Ordinateurs > PC de bureau
   - Prix : 3 299 MAD
   - Stock : 20 unités
   - Référence : PC-BUR-PRO
   - Image : `pc-bureau-pro.jpg`
   - Description : "PC bureau fiable pour le travail quotidien et les tâches administratives. Processeur i5, 8 Go RAM, 256 Go SSD. Très bon rapport qualité-prix."

3. **Clavier Mechanic Pro** (ID 3) :
   - Catégorie : Claviers et souris > Claviers mécaniques
   - Prix : 499 MAD
   - Stock : 30 unités
   - Référence : KB-MEC-PRO
   - Image : `clavier-mecanic-pro.jpg`
   - Description : "Clavier mécanique RGB avec switches bleus, 104 touches, éclairage personnalisable. Idéal pour la programmation et les jeux."
   - Marque : Mechanic

4. **Sourise Gaming Storm** (ID 4) :
   - Catégorie : Claviers et souris > Souris gaming
   - Prix : 299 MAD
   - Stock : 45 unités
   - Référence : MS-STORM-GAMING
   - Image : `souris-gaming-storm.jpg`
   - Description : "Souris gaming ergonomique avec capteur 7200 DPI, 7 boutons programmables. Confortable pour les longues sessions de jeu."
   - Marque : Storm

5. **Sourise Bureautique Basic** (ID 5) :
   - Catégorie : Claviers et souris > Souris bureautique
   - Prix : 129 MAD
   - Stock : 100 unités
   - Référence : MS-BAS-BASIC
   - Image : `souris-bureautique-basic.jpg`
   - Description : "Souris optique simple pour un usage quotidien bureautique. Design ambidextre, suivi précis."
   - Marque : Basic

6. **SSD 1 To NVMe** (ID 6) :
   - Catégorie : Stockage > Disques SSD
   - Prix : 899 MAD
   - Stock : 25 unités
   - Référence : SSD-1TB-NVME
   - Image : `ssd-1tb-nvme.jpg`
   - Description : "Disque SSD NVMe M.2 1 To vitesses de lecture jusqu'à 3500 Mo/s. Installation facile, silencieux, durable."
   - Marque : StockMax

7. **Clé USB 64 Go** (ID 7) :
   - Catégorie : Stockage > Clés USB
   - Prix : 89 MAD
   - Stock : 200 unités
   - Référence : KB-USB-64GO
   - Image : `cle-usb-64go.jpg`
   - Description : "Clé USB 3.0 64 Go capacité de stockage rapide. Compatible avec PC, Mac, TV, voiture. Taille compacte."
   - Marque : DataFast

8. **Processeur i7-13700** (ID 8) :
   - Catégorie : Composants > Processeurs
   - Prix : 2 499 MAD
   - Stock : 12 unités
   - Référence : PRO-I7-13700
   - Image : `processeur-i7-13700.jpg`
   - Description : "Processeur Intel Core i7-13700 (20 cœurs, 28 threads). Fréquence boost jusqu'à 5.2 GHz. Socket LGA1700. Idéal pour PC de jeu et workstation."
   - Marque : Intel

9. **Carte Graphique RTX 3060** (ID 9) :
   - Catégorie : Composants > Cartes graphiques
   - Prix : 3 299 MAD (prix barré 3 799 MAD)
   - Stock : 8 unités
   - Référence : GPU-RTX3060
   - Image : `gpu-rtx3060.jpg`
   - Description : "Carte graphique NVIDIA GeForce RTX 3060 12 Go GDDR6. Ray tracing, DLSS, jeux en 1440p. Solution idéale pour gaming milieu de gamme."
   - Marque : NVIDIA

10. **Coque iPhone 15** (ID 10) :
    - Catégorie : Accessoires mobiles > Coques et étuis
    - Prix : 149 MAD
    - Stock : 80 unités
    - Référence : COQ-iP15
    - Image : `coque-iphone15.jpg`
    - Description : "Coque protectrice en silicone pour iPhone 15. Absorption des chocs, ouverture facile pour les boutons. Noir/minuit au choix."
    - Marque : iDefense

### 5.3 Ajout d'images produits
1. Pour chaque produit, dans l'onglet "Images" :
   - Cliquer sur "Parcourir" pour uploader l'image
   - Dimension optimale : 1200×800 px (ratio 3:2)
   - Poids : < 200 Ko par image (compresser avec Squoosh ou Tinify)
   - Ajouter une légende si nécessaire
2. Cocher "Mise en avant" (Featured) pour l'image principale
3. Dans l'onglet "Catégorie", sélectionner la catégorie appropriée
4. Dans l'onglet "Stocks", vérifier la quantité disponible
5. Dans l'onglet "Prix", régler le prix public, prix coûtant (optionnel), et les promos

### 5.4 Déclinaisons (taille/couleur)
Certains produits peuvent avoir des déclinaisons :

**Exemple : Clavier Mechanic Pro (ID 3) - Couleurs**
1. Dans l'onglet "Déclinaisons" du produit :
   - Cliquer sur "Ajouter une nouvelle déclinaison"
   - Type : Couleur
   - Valeurs : Noir, Bleu, Rouge
2. Pour chaque couleur, régler le stock et le prix spécifique si différent
3. Dans la fiche produit front-office, le client pourra sélectionner la couleur

**Exemple : Sourise Gaming Storm (ID 4) - Tailles** (si applicable)
- Non applicable pour une souris, mais pourrait être Tailles : S, M, L pour des vêtements

**Note** : Pour ce TP, nous ajouterons des déclinaisons couleur pour 2-3 produits uniquement afin de démontrer la fonctionnalité.

---

## 6. Gestion des clients

### 6.1 Création de 3 clients fictifs
`Clients → Clients → Ajouter un nouveau client`

| Client | E-mail | Groupe | Commentaire |
|---|---|---|---|
| Yassine Amrani | yassine@sdia.local | Client standard | Client régulier |
| Fatima Zahra Benali | fatima@sdia.local | **Étudiants** | Étudiant Master SDIA |
| Omar Idrissi | omar@sdia.local | **Étudiants** | Étudiant Master SDIA |

**Procédure** :
1. Remplir les champs : Prénom, Nom, E-mail, Mot de passe (laisser générer ou saisir un mot de passe temporaire)
2. Dans l'onglet "Address", remplir l'adresse : Rue, Code postal, Ville, Pays
3. Dans l'onglet "Groupe", sélectionner le groupe approprié
4. Enregistrer le client

### 6.2 Création du groupe "Étudiants" avec réduction
1. `Clients → Groupes → Ajouter un nouveau groupe`
2. Nom : `Étudiants`
3. Description : "Groupe réservé aux étudiants du Master SDIA"
4. Onglet "Prix" :
   - Activer "Spécial prix par groupe"
   - Réduction : `10` (%) (ou `-10 %`)
   - Prix par défaut : Laisser tel quel (s'applique sur le prix de base)
5. Enregistrer le groupe

### 6.3 Affectation des clients au groupe
1. Retourner dans chaque fiche client (Yassine, Fatima, Omar)
2. Dans l'onglet "Groupe", sélectionner `Étudiants` dans le menu déroulant
3. Enregistrer

### 6.4 Test de la réduction en front-office
1. Se connecter en tant que Fatima (`fatima@sdia.local`) / mot de passe
2. Ajouter un produit au panier (ex. : Clavier Mechanic Pro à 499 MAD)
3. Voir le panier : le sous-total doit afficher 499 MAD
   - Les cartes PrestaShop affichent souvent une "Récapitulatif des réductions" montrant -10 % (-49.90 MAD)
   - Le total doit être de 449.10 MAD (499 - 49.90)
4. Répéter avec Yassine (groupe "Client standard") : la réduction ne doit pas s'appliquer (total = 499 MAD)
5. Répéter avec Omar (groupe "Étudiants") : la réduction doit s'appliquer identique à Fatima

### 6.5 Modification des informations client
1. En back-office, ouvrir la fiche client Fatima
2. Modifier le téléphone ou l'adresse
3. Cliquer sur "Enregistrer"
4. Vérifier que les modifications apparaissent dans le front-office

---

## 7. Gestion des commandes

### 7.1 Réalisation de deux commandes de test

**Commande 1 - Client Étudiant (Fatima)**
1. Se connecter en tant que Fatima
2. Parcourir la boutique et ajouter au panier :
   - Clavier Mechanic Pro (499 MAD)
   - SSD 1 To NVMe (899 MAD)
3. Aller au panier → "Valider la commande"
4. Choisir l'adresse de livraison (celle déjà enregistrée pour Fatima)
5. Mode de paiement : "Paiement à la livraison" (testé plus loin)
6. Cliquer sur "Je commande" (ou "Confirm my order")
7. Vérifier l'écran de confirmation

**Dans le back-office** :
1. `Commandes → Commandes` → La commande apparaît en statut "En attente de paiement"
2. Changer le statut : ` Préparation en cours` → `Expédiée` → `Livrée`
3. Générer la facture : icône "Facture" → PDF
4. Générer le bon de livraison : icône "Bon de livraison" → PDF (si la version le permet)

**Commande 2 - Client Standard (Yassine)**
1. Se connecter en tant que Yassine
2. Ajouter au panier seulement un produit :
   - PC Bureau Pro (3 299 MAD)
3. Valider la commande en mode paiement "Virement bancaire"
4. Cliquer sur "Confirmer la commande"
5. Statut initial : "Non payé"

**Dans le back-office** :
1. `Commandes → Commandes` → La commande est en statut "Non payé"
2. Mettre à jour le statut : `Attente de paiement` → `Paiement accepté` (si on simule le virement)
3. Ou laisser en `Non payé` pour démontrer le suivi
4. Générer la facture PDF

### 7.2 Modification des statuts de commande
PrestaShop possède par défaut ces statuts :

| Statut | Signification |
|---|---|
| **En attente de paiement** | Client a commandé, paiement en attente |
| **Payé** | Paiement reçu (par carte, virement confirmé) |
| **En préparation** | Commande préparée en entrepôt |
| **Expédiée** | Colis remis au transporteur |
| **Livrée** | Client a reçu la commande |
| **Annulée** | Commande annulée par l'admin ou le client |

**Actions** :
1. En back-office, cliquer sur une commande pour l'ouvrir
2. Dans l'onglet "Historique", voir les changements de statut
3. Cliquer sur "Modifier le statut" pour passer de l'un à l'autre
4. Ajouter un commentaire interne si nécessaire
5. Noter les dates de changement

### 7.3 Factures et bons de livraison
1. Sur la page de la commande, icônes disponibles :
   - **"Facture"** : Génère un PDF avec les détails de la commande, prix, taxes
   - **"Bon de livraison"** : Génère un PDF avec l'adresse de livraison, produits, quantités
2. Cliquer sur ces icônes pour télécharger/afficher les documents
3. Dans les paramètres : `Paramètres → Vent → Préfixe facture`, `Numéro de facture départ`, etc.

---

## 8. Gestion des paiements

### 8.1 Configuration de deux méthodes de paiement

PrestaShop inclut les modules nécessaires. Nous en activerons deux :

#### 8.1.1 Paiement à la livraison (Cash on Delivery)
1. Dans le back-office : `Modules → Gestion des modules`
2. Rechercher "Paiement à la livraison" ou `ps_cashondelivery`
3. Cliquer sur "Configurer"
4. Paramètres :
   - Activer le module : Oui
   - Nom : `Paiement à la livraison`
   - Zone géographique : `Maroc` (ou toutes zones)
   - Taxe : Laisser par défaut
   - Message : "Merci de régler le montant exact à la livraison."
   - Cliquer sur "Enregistrer"

#### 8.1.2 Virement bancaire (Wire transfer)
1. Toujours dans `Modules → Gestion des modules`
2. Rechercher "Virement bancaire" ou `ps_wirepayment`
3. Cliquer sur "Configurer"
4. Paramètres :
   - Activer le module : Oui
   - Nom : `Virement bancaire`
   - IBAN : `000 000 000 000 000 000 000 00` (IBAN fictif en local)
   - BIC/SWIFT : `AAAAAAAA` (optionnel)
   - Instructions : "Veuillez effectuer le virement du montant exact à l'ordre de SDIA Tech Store. Communiquer le numéro de commande sur le virement."
   - Taxe : Laisser par défaut
   - Cliquer sur "Enregistrer"

### 8.2 Test des modes de paiement

**Test 1 : Paiement à la livraison**
1. Passer une commande en front-office (ex. : Fatima, clavier + SSD)
2. Au moment du paiement, sélectionner "Paiement à la livraison"
3. Confirmer la commande
4. Vérifier que le statut passe automatiquement en "En attente de paiement" ou "Non payé"
5. En back-office, changer le statut en "Préparation en cours" → "Expédiée"
6. ✅ Test réussi : mode de paiement enregistré sans carte bancaire

**Test 2 : Virement bancaire**
1. Passer une autre commande en front-office (ex. : Yassine, PC Bureau Pro)
2. Au moment du paiement, sélectionner "Virement bancaire"
3. Confirmer la commande
4. Vérifier que le statut est "Non payé" ou "En attente de paiement"
5. En back-office, noter le numéro de commande et les instructions de virement
6. ✅ Test réussi : mode de paiement configuré, pas de transaction réelle effectuée

### 8.3 Résultat attendu
- Les deux méthodes apparaissent lors du paiement en front-office
- Aucun détail de carte bancaire n'est demandé (conformément au TP)
- Les statuts sont correctement enregistrés en back-office
- Les factures et B/L sont générables en PDF

---

## 9. Modules

### 9.1 Module SEO : "Best SEO" (ou module officiel PrestaShop SEO)
**But** : Améliorer le référencement naturel des produits et catégories sur les moteurs de recherche.

**Installation** :
1. `Modules → Gestion des modules → Ajouter un module`
2. Chercher "SEO" ou "Best SEO"
3. Cliquer sur "Télécharger" (si disponible) ou "Installer"
4. Cliquer sur "Activer"

**Configuration** :
1. Cliquer sur "Configurer" une fois activé
2. Activer les options suivantes :
   - Générer des meta descriptions pour les produits
   - Personnaliser les URL (déjà fait en section 3.4)
   - Ajouter les balises H1, H2 automatiques
   - Activer la carte du site (sitemap.xml)

**Justification pédagogique** :
> "Le module SEO a été installé pour enseigner les bases du référencement naturel (SEO) sur PrestaShop. Il permet de comprendre comment les titres, descriptions, URLs et structure du site influencent le positionnement dans Google. Dans le cadre du Sujet 5 sur l'économie du numérique, cette étape illustre l'importance de la visibilité en ligne pour les boutiques e-commerce."

### 9.2 Module Newsletter : "Newsletter" (module officiel PrestaShop)
**But** : Collecter les adresses e-mail des clients pour des envois promotionnels et fidélisation.

**Installation** :
1. Dans `Modules → Gestion des modules`, chercher "Newsletter"
2. Cliquer sur "Installer"
3. Cliquer sur "Activer"

**Configuration** :
1. Cliquer sur "Configurer"
2. Activer le module : Oui
3. Sujet par défaut pour les e-mails d'inscription
4. Champ "E-mail" requis : Oui
5. Intégrer le bloc "Newsletter" dans le thème :
   - `Apparence → Positions des modules` ou via l'éditeur de thème
   - Ajouter un bloc "Newsletter" en pied de page

**Justification pédagogique** :
> "Le module Newsletter a été configuré pour démontrer la collecte de données consentement (RGPD) et la fidélisation client. Il montre comment une boutique peut construire une base de clients potentiels pour des promotions futures, tout en respectant la réglementation sur la protection des données personnelles."

### 9.3 (Optionnel) Module Contact Form
Si le module n'est pas inclus par défaut, installer un formulaire de contact.

---

## 10. Tests

### 10.1 Checklist de tests complets

| # | Test | Résultat (O/N/NA) | Observations |
|---|---|---|---|
| 1 | XAMPP Apache + MySQL démarrés | | |
| 2 | Accès à `http://localhost/sdia-tech-store/` | | |
| 3 | Installation PrestaShop réussie | | |
| 4 | Connexion back-office (admin) | | |
| 5 | Langue française activée | | |
| 6 | Devise MAD configurée | | |
| 7 | 10 produits créés et visibles | | |
| 8 | Catégories créées (6 catégories) | | |
| 9 | Groupe Étudiants créé (-10 %) | | |
| 10 | 3 clients créés (Fatima/Étudiant, Yassine/Standard, Omar/Étudiant) | | |
| 10 | Réduction étudiant testée | | |
| 11 | Commande 1 testée (Fatima, paiement livraison) | | |
| 12 | Commande 2 testée (Yassine, paiement virement) | | |
| 13 | Statuts de commandes modifiés | | |
| 14 | Factures générées (PDF) | | |
| 15 | Modules SEO + Newsletter installés | | |
| 16 | Site responsive testé (mobile) | | |
| 17 | Absence d'erreurs PHP critiques | | |
| 18 | 19 captures d'écran réalisées | | |
| 19 | Documentation complète | | |

**Résultat visé** : 19/19 tests réussis

### 10.2 Test du responsive design
1. **Ordinateur** (largeur ≥ 1200 px) : Vérifier la mise en page du catalogue, affichage des 6 catégories en grille, produits avec image/prix/nom alignés.
2. **Tablette** (largeur ~ 768 px) : La grille de produits passe à 2 colonnes, le menu se transforme en hamburger, les textes restent lisibles.
3. **Mobile** (largeur ≤ 480 px) : Un seul colonne de produits, menu hamburger uniquement, boutons "Ajouter au panier" suffisamment grands (min 44×44 px), l'image du produit s'adapte à la largeur de l'écran.

### 10.3 Test du formulaire client
1. Créer un nouveau compte client de test
2. Remplir les champs obligatoires (nom, e-mail, adresse)
3. Vérifier la validation HTML5 (format e-mail, champs requis)
4. Se connecter avec le nouveau compte
5. Tester le panier et la commande

---

## 11. Captures d'écran obligatoires

| # | Sujet de la capture | Description |
|---|---|---|
| 1 | Installation PrestaShop | Écran d'accueil de l'installateur, étape 1-6 |
| 2 | Configuration BDD | phpMyAdmin avec base `sdia_tech_store_db` |
| 3 | Front-office | Page d'accueil de SDIA Tech Store |
| 4 | Back-office | Tableau de bord administrateur |
| 5 | Logo et identité | Page Apparence → Logo & favicon |
| 6 | Catégories | Liste des 6 catégories dans Catalogue → Catégories |
| 7 | Catalogue produits | Grille des 10 produits en front-office |
| 8 | Fiche produit | Page d'un produit individuel (ex. : Clavier Mechanic Pro) |
| 9 | Gestion clients | Page Clients → Liste des 3 clients |
| 10 | Groupe Étudiants | Page Clients → Groupes avec -10 % réduction |
| 11 | Règle de réduction | Panier montrant -10 % pour un client Étudiant |
| 12 | Première commande | Commande Fatima en back-office avec statut |
| 14 | Deuxième commande | Commande Yassine en back-office avec statut |
| 15 | Statuts de commandes | Dropdown ou liste des statuts (Préparation, Expédiée, etc.) |
| 16 | Factures | Icône PDF ou PDF généré d'une commande |
| 17 | Méthodes paiement | Options "Paiement à la livraison" + "Virement bancaire" |
| 18 | Modules installés | Liste avec Wordfence/SEO + Newsletter activés |
| 19 | Affichage responsive | Navigateur en mode mobile (375 px) |

**Format** : Toutes les captures doivent être **réelles** et prises depuis l'installation locale. Aucune capture falsifiée ou scénarisée ne sera acceptée pour la validation du TP.

---

## 12. Livrables finaux

### Structure du dossier à remettre
```
TP6_PRESTASHOP/
├── documentation/
│   ├── rapport_TP6.docx        (document Word complet)
│   ├── rapport_TP6.pdf         (export PDF du rapport)
│   └── fiche_configuration.md  (fiche technique résumée)
├── captures/
│   └── 19 captures réelles numérotées de 01 à 19
├── exports/
│   ├── rapport_TP6.docx
│   └── rapport_TP6.pdf
└── README.md
```

### Contenu attendu dans la documentation

#### 1. Introduction (1 page max)
- Contexte du TP (module Culture digitale, Sujet 5)
- Objectifs visés pour ce projet PrestaShop
- Brève présentation de l'approche choisie

#### 2. Objectifs (listés)
1. Installer et configurer PrestaShop en local (XAMPP)
2. Créer une boutique e-commerce "SDIA Tech Store"
3. Configurer 10 produits fictifs avec catégories
4. Gérer 3 clients avec groupe "Étudiants" et réduction
5. Réaliser 2 commandes de test (livraison + virement)
6. Configurer 2 méthodes de paiement
7. Installer 2 modules (SEO + Newsletter)
8. Valider le responsive design
9. Réaliser des tests complets
10. Produire une documentation académique

#### 3. Environnement technique (déjà vu au point 1)
- Système, matériel, versions logelles
- Prérequis vérifiés

#### 4. Installation (points 2 + 3 du guide)
- Étapes détaillées avec captures
- Problèmes rencontrés et résolus

#### 5. Configuration (point 4)
- Paramétrage de base (langue, devise, heure)
- Choix du thème et design
- Identité visuelle (logo, couleurs, bannière)

#### 6. Gestion des produits (point 5)
- Liste des 10 produits avec prix, stock, références
- Structure des catégories (6 catégories principales)
- Exemple de produit avec déclinaisons
- Images optimisées et légendées

#### 7. Gestion des clients (point 6)
- Tableau des 3 clients avec e-mails
- Groupe "Étudiants" créé avec réduction à -10 %
- Test de la réduction en front-office
- Droits et modifications possibles par rôle client

#### 8. Gestion des commandes (point 7)
- Les 2 commandes de test avec détails (produits, prix, total)
- Historique des statuts (En attente → Préparation → Expédiée → Livrée)
- Factures et bons de livraison générés

#### 9. Gestion des paiements (point 8)
- Les 2 méthodes de paiement configurées
- Test de chaque mode sans transaction réelle
- Screenshots des options de paiement en front-office

#### 10. Modules (point 9)
- Module SEO : configuration et justification pédagogique
- Module Newsletter : configuration et justification pédagogique
- Autres modules installés (éventuels)

#### 11. Tests (point 10)
- Checklist de validation (19/19 items)
- Résultats des tests de responsive, formulaire, paiements
- Captures des tests réussis

#### 12. Difficultés rencontrées
- Liste honnête des problèmes rencontrés
- Solutions trouvées (ou besoin d'aide)
- Exemples : port 80 bloqué, thème incompatible, module conflictuel, stock négatif, etc.

#### 13. Conclusion (1/2 page)
- Bilan de la réalisation
- Ce qui a fonctionné/posé problème
- Perspectives (mise en ligne réelle, améliorations futures)

#### 14. Tableau de conformité final
Un tableau indiquant pour chaque exigence du TP :
- Exigence du TP
- Travail effectué
- Test réalisé
- Résultat
- Capture justificative

*Ne pas indiquer "Validé" si le test n'a pas été réalisé.*

---

## 13. Méthode de travail

### Phase 1 : Diagnostique (30 min)
1. Vérifier l'environnement (XAMPP, versions PHP/MySQL)
2. Libre espace disque et ports disponibles
3. Consigner les spécifications de la machine

### Phase 2 : Installation (45 min)
1. Démarrer XAMPP (Apache + MySQL)
2. Télécharger PrestaShop 8.x
3. Extraire dans htdocs → renommer en `sdia-tech-store`
4. Créer la base de données `sdia_tech_store_db`
5. Lancer l'assistant d'installation (6 étapes)
6. Créer le compte admin
7. Supprimer le dossier `install`

### Phase 3 : Configuration de base (30 min)
1. Langue française
2. Devise MAD
3. Fuseau horaire
4. Permaliens
5. Thème Classic personnalisé

### Phase 4 : Produits (60 min)
1. Créer les 6 catégories (Ordinos, Accessoires, etc.)
2. Ajouter les 10 produits fictifs
3. Uploader et optimiser les images
4. Ajouter déclinaisons couleur pour 2-3 produits
5. Vérifier l'affichage catalogue

### Phase 5 : Clients et réductions (30 min)
1. Créer les 3 clients fictifs
2. Créer le groupe "Étudiants" à -10 %
3. Affecter les clients au groupe
4. Tester la réduction en front-office

### Phase 6 : Commandes et paiements (45 min)
1. Passer la commande 1 (Fatima, livraison)
2. Passer la commande 2 (Yassine, virement)
3. Modifier les statuts en back-office
4. Générer factures et B/L
5. Configurer les 2 modes paiement

### Phase 7 : Modules (30 min)
1. Installer le module SEO
2. Configurer les options SEO
3. Installer le module Newsletter
4. Configurer les paramètres newsletter
5. Vérifier l'activation

### Phase 8 : Tests et validation (45 min)
1. Vérifier chaque item de la checklist (19 items)
2. Tester le responsive (3 largeurs)
3. Tester les paiements (2 modes)
4. Tester les permissions clients (3 rôles)
5. Capturer les écrans validés
6. Noter les résultats dans la checklist

### Phase 9 : Documentation (45 min)
1. Remplir le fichier fiche_configuration.md
2. Rédiger le rapport dans documentation/rapport_TP6.docx
3. Exporter en PDF
4. Vérifier la cohérence de tout le dossier

### Phase 10 : Remise (10 min)
1. Vérifier que tous les fichiers sont présents
2. Numéroter les captures 01-19
3. S'assurer que le dossier est complet
4. Remettre au professeur

---

## 14. Règles importantes

- 📌 Travailler progressivement, étape par étape
- 📌 Demander confirmation avant toute opération destructive (suppression BDD, etc.)
- 📌 Ne jamais écraser une installation existante sans sauvegarde
- 📌 Ne pas exposer les mots de passe dans la documentation finale (ne jamais écrire de valeur de mot de passe, même fictive, dans le dépôt)
- 📌 Utiliser uniquement des données fictives clairement identifiées (produits, clients, prix)
- 📌 Ne pas effectuer de transactions réelles (pas de cartes bancaires réelles)
- 📌 Respecter la documentation officielle PrestaShop
- 📌 Produire des livrables réellement utilisables et structurés

---

**Dernière modification : 17 décembre 2026**  
**Réalisé par : [Nom Étudiant]**  
**Module : Culture digitale — Sujet 5 : Économie du numérique**  
**Niveau : Master SDIA-S7, Faculté des Sciences, Meknès, UMI, AU 2026-2027**

---

*Ce fichier README.md sert de carte de route pour la réalisation complète du TP 6 PrestaShop. Toute l'équipe pédagogique pourra s'y référer pour comprendre la démarche attendue et les livrables attendus.*