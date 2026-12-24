# TP PrestaShop — Guide pas à pas (Boutique de démonstration)

> Objectif final : une **boutique locale opérationnelle** (catalogue de 10 produits, clients, commandes tests, paiements, modules) avec toutes les **captures d'écran** listées. Exemple utilisé : **« TechCampus »**, boutique d'accessoires high-tech pour étudiants (vous pouvez adapter les noms).

---

## 0. Prérequis (≈ 30 min)

1. **XAMPP** installé et **Apache + MySQL** démarrés (cf. guide WordPress, section 0).
2. Vérifier les extensions PHP nécessaires : ouvrir `C:\xampp\php\php.ini`, décommenter (retirer le `;`) si besoin : `extension=curl`, `extension=gd`, `extension=intl`, `extension=zip`, `extension=openssl`, `extension=pdo_mysql`, `extension=dom` → redémarrer Apache.
3. Télécharger **PrestaShop** (https://www.prestashop.com/fr/telechargements) → version 8 ou 9 → fichier `.zip`.
4. Extraire le zip dans `C:\xampp\htdocs\` → renommer le dossier en `techcampus`.
   - ⚠️ L'extraction donne souvent un dossier `prestashop/` contenant un zip à l'intérieur : extraire ce zip **directement dans** `htdocs\techcampus`.

📸 Capture : XAMPP avec Apache + MySQL démarrés.

---

## 1. a) Installation et environnement

### 1.1 Créer la base de données
`http://localhost/phpmyadmin` → **Bases de données** → nom : `techcampus_db` → `utf8mb4_general_ci` → **Créer**.
*(L'installateur PrestaShop peut aussi la créer lui-même ; la créer à la main montre la maîtrise de l'étape « créer la BDD » demandée.)*

📸 Capture : phpMyAdmin avec la base créée.

### 1.2 Lancer l'installateur
1. Aller sur `http://localhost/techcampus` → l'assistant s'ouvre en 6 étapes.
2. **Langue** : Français → **Accords de licence** : accepter → **Compatibilité** : tout doit être vert (sinon, activer l'extension PHP manquante) → **Informations boutique** :
   - Nom : `TechCampus` ; activité : *High tech / Électronique* ; pays : Maroc ; e-mail boutique.
   - Compte admin : identifiant (ex. `admin`), mot de passe **solide** (l'installateur le note : il sécurise aussi le dossier admin).
3. **Contenu de la boutique** : décocher les produits de démonstration si vous voulez un catalogue 100 % à vous (conseillé).
4. **Configuration système** : hôte `localhost`, base `techcampus_db`, identifiant `root`, mot de passe vide, préfixe `ps_`.
5. Installation… puis écran de succès.

### 1.3 Sécuriser et accéder
1. **Supprimer le dossier `install`** (l'installateur l'exige) dans `C:\xampp\htdocs\techcampus`.
2. **Renommer le dossier `admin`** en quelque chose de privé, ex. `admin123tech` (notez-le).
3. Front-office : `http://localhost/techcampus` — Back-office : `http://localhost/techcampus/admin123tech`.

📸 Captures : étapes de l'installateur (langue, infos boutique, BDD), écran de succès, front-office vierge, tableau de bord back-office.

### 1.4 Paramètres de base
1. `Panneau → International → Localisation` : vérifier **Langue : Français**, **Devise : MAD — Dirigent marocain** (installer/activer si absent), pays par défaut : Maroc, fuseau : Africa/Casablanca.
2. `International → Localisation` → onglet **Langues**/**Devises** pour activer.
3. `Paramètres de la boutique → Coordonnées & Paramètres` : nom, e-mail, logo.

📸 Capture : page Localisation (langue/devise) → à coller dans la **fiche paramètres** :

| Paramètre | Valeur |
|---|---|
| Version PrestaShop | |
| URL front-office | http://localhost/techcampus |
| URL back-office | http://localhost/techcampus/admin123tech |
| Langue / Devise / Pays | Français / MAD / Maroc |
| Base de données | techcampus_db (préfixe ps_) |
| Thème actif | Classic |

---

## 2. b) Personnalisation de la boutique

1. **Logo & favicon** : `Apparence → Thème & Logo` → téléverser `logo-techcampus.png` et `favicon-techcampus.ico` (créer un favicon 64×64 sur https://favicon.io).
2. **Page d'accueil** : `Apparence → Pages` (ou modifier la page « Accueil ») → ajouter un texte d'accueil : *« TechCampus, la boutique étudiante du Département d'informatique : accessoires, périphériques et goodies livrés sur le campus. »*
3. **Bannières** : configurer le module **Carrousel d'images (ps_imageslider)** : 1–2 bannières (ex. « Rentrée : -10 % pour les étudiants ») via `Modules → Gestion des modules → Carrousel d'images → Configurer`.
4. **Couleurs / typographie** : le thème Classic se personnalise dans `Apparence → Thème & Logo → Personnalisation avancée` (couleurs des liens, boutons…) — ou modifier directement `themes/classic/assets/css/theme.css`. Choisir une cohérence simple (ex. bleu foncé + blanc).

📸 Captures : Thème & Logo avec logo/favicon, page d'accueil personnalisée, carrousel configuré.

---

## 3. c) Gestion des produits (catalogue de 10)

### 3.1 Arborescence de catégories
`Catalogue → Catégories` :

```
Accueil (racine)
├── Périphériques
│   ├── Claviers
│   ├── Souris
│   └── Audio
├── Stockage & Charge
├── Textile & Goodies
└── Éclairage bureau
```

📸 Capture : liste des catégories avec sous-catégories.

### 3.2 Attributs (pour les déclinaisons)
`Catalogue → Attributs & Caractéristiques` → créer l'attribut **Taille** (S, M, L) et l'attribut **Couleur** (Noir, Bleu).

### 3.3 Les 10 produits
`Catalogue → Produits → Nouveau produit`. Pour chacun : nom, catégorie, **prix**, quantité (stock), image optimisée (< 150 Ko), description courte. Exemple cohérent :

| # | Produit | Catégorie | Prix (MAD) | Remarque |
|---|---|---|---|---|
| 1 | Clavier mécanique RGB Pro | Claviers | 349 | |
| 2 | Clavier compact étudiant | Claviers | 149 | **Promo** : 129 |
| 3 | Souris sans fil Silencio | Souris | 99 | |
| 4 | Souris gaming 7200 dpi | Souris | 179 | **Promo** : 149 |
| 5 | Casque audio Campus Studio | Audio | 259 | |
| 6 | SSD externe 1 To USB-C | Stockage & Charge | 599 | |
| 7 | Hub USB-C 6-en-1 | Stockage & Charge | 219 | |
| 8 | T-shirt « Coder & Chill » | Textile & Goodies | 89 | **Déclinaisons** : tailles S/M/L |
| 9 | Sac à dos porte-PC 15" | Textile & Goodies | 199 | **Déclinaisons** : couleurs Noir/Bleu |
| 10 | Lampe LED bureau abat-jour | Éclairage bureau | 129 | **Promo** : 99 |

- **Promotion** : dans la fiche produit, onglet `Prix` → *Prix spécifique* (ou « prix barré » = prix HT + prix décollé). Le prix barré s'affiche automatiquement en front-office.
- **Déclinaisons** : fiche produit → onglet `Déclinaisons` → générer les déclinaisons (Taille/Couleur), régler stock et prix éventuel par déclinaison.

📸 Captures : fiche produit complète (prix, stock, image), produit avec prix barré, produit avec déclinaisons (sélecteur taille/couleur en front-office), catalogue front-office navigable.

---

## 4. d) Gestion des clients

### 4.1 Créer 3 clients
`Clients → Clients → Ajouter un nouveau client` :

| Client | Groupe | E-mail |
|---|---|---|
| Yassine Amrani | Client | yassine@mail.local |
| Fatima Zahra Benali | **Étudiants** | fatima@mail.local |
| Omar Idrissi | **Étudiants** | omar@mail.local |

### 4.2 Groupe « Étudiants » avec remise
1. `Clients → Groupes → Ajouter un nouveau groupe` : nom **Étudiants**.
2. Onglet **Prix** → champ **Réduction** : `10` (%) → Enregistrer.
3. Affecter les clients au groupe (fiche client → champ Groupe).
4. En front-office, se connecter avec un compte « Étudiants » : la remise apparaît dans le panier (colonne « Réductions »).

📸 Captures : liste des clients, configuration du groupe avec -10 %, panier montrant la remise appliquée.

---

## 5. e) Gestion des commandes (cycle complet)

### 5.1 Activer les documents
`Panneau → Paramètres de la boutique → Paramètres des commandes` → activer la génération des factures ; `Commandes → Factures` → vérifier le modèle.

### 5.2 Passer 2 commandes tests (front-office)
- **Commande 1** : client **Étudiants** → ajouter « Souris gaming 7200 dpi » + « T-shirt M » → passer commande avec **paiement à la livraison**.
- **Commande 2** : client « Client » → « SSD externe 1 To » → commande avec **virement bancaire**.

### 5.3 Suivre le workflow (back-office)
`Commandes → Commandes` → ouvrir chaque commande → changer le statut :
`En attente de paiement` → **Préparation en cours** → **Expédiée**.
(Pour la commande 2 : ajouter le statut « Paiement accepté » après le virement.)

### 5.4 Documents
Sur la page de la commande : icônes PDF → **Facture** et **Bon de livraison** (un statut « Expédiée/Préparation » peut être requis pour le BL).

📸 Captures : tunnel de commande front (panier → paiement), liste des commandes avec statuts, statut modifié avec historique, facture PDF, bon de livraison PDF.

---

## 6. f) Gestion des paiements (2 méthodes)

PrestaShop inclut les modules nécessaires — les activer dans `Modules → Gestion des modules` :

| Module | Nom technique | Configuration |
|---|---|---|
| **Virement bancaire** | `ps_wirepayment` | Ajouter un IBAN fictif (ex. `000 000 000 000`), nom du titulaire, instructions de virement. |
| **Paiement à la livraison** | `ps_cashondelivery` | Activer, vérifier la zone/frais éventuels. |

- Restreindre si besoin par groupe de clients (`Paramètres de paiement` du module).
- **Tester chaque méthode** avec les commandes 1 et 2 de la section 5 (une commande par méthode = test effectué ✔).

📸 Captures : page de paiement front avec les 2 choix, configuration du virement (IBAN), page commande montrant le mode utilisé.

---

## 7. g) Ajout de modules (1 à 2)

Installer/configurer parmi les modules **déjà fournis** (zéro risque, tout en local) :

| Module | Intérêt pédagogique (justification à recopier) |
|---|---|
| **Plan du site Google (`gsitemap`)** — SEO | Génère un sitemap XML : fait découvrir le catalogue par les moteurs de recherche ; initie la notion de référencement naturel. |
| **Formulaire de contact (`contactform`)** | Met en relation clients/support : indispensable au service client d'une boutique. |
| **Inscription à la newsletter (`ps_emailsubscription`)** | Fidélisation : constitue une base clients consentante pour les promos (lien avec le RGPD). |

Exemple de justification (à adapter) :
> « Nous avons configuré *gsitemap*, car un catalogue invisible n'existe pas : le sitemap permet l'indexation des 10 produits. La newsletter, elle, illustre la fidélisation dans le respect du consentement (RGPD), thème étudié dans notre sujet d'économie du numérique. »

📸 Captures : liste des modules avec statut « installé/activé », page de configuration du module, résultat (sitemap généré ou bloc newsletter visible en front).

---

## 8. Checklist finale des captures PrestaShop

| # | Capture | Partie |
|---|---|---|
| 1 | XAMPP opérationnel | 0 |
| 2 | Base de données créée | 1.1 |
| 3 | Étapes de l'installateur + succès | 1.2 |
| 4 | Front-office + tableau de bord | 1.3 |
| 5 | Localisation (langue/devise) | 1.4 |
| 6 | Logo/favicon + accueil + bannière | 2 |
| 7 | Catégories + sous-catégories | 3.1 |
| 8 | Fiche produit (prix/stock/image) + promo + déclinaisons | 3.3 |
| 9 | Clients + groupe Étudiants (-10 %) + panier remisé | 4 |
| 10 | Tunnel de commande + statuts + facture + BL | 5 |
| 11 | 2 modes de paiement configurés et testés | 6 |
| 12 | Modules installés/configurés | 7 |

---

## Problèmes fréquents

| Symptôme | Solution |
|---|---|
| Installateur bloqué sur « Vérification de compatibilité » | Activer l'extension PHP signalée dans `php.ini` puis redémarrer Apache. |
| « Le dossier install existe encore » | Supprimer `C:\xampp\htdocs\techcampus\install`. |
| Page blanche en back-office | Vider le cache : supprimer le contenu de `var/cache/` (PS 8/9). |
| Images produits manquantes après réinstallation | Régénérer les miniatures : `Apparence → Images`. |
| Ports 80/3306 occupés | Voir section 0 du guide WordPress (port 8080) ; fermer Skype/autres services MySQL. |

---

*Enregistrez vos captures dans un dossier `captures-prestashop/` numérotées comme la checklist (section 8).*
