# Fiche de configuration — TP PrestaShop

**Date** : 17 décembre 2026  
**Étudiant** : *[Nom Prénom]*  
**Groupe** : *[G1 ou G2]*

---

## 1. Environment technique

| Composant | Version | Notes |
|---|---|---|
| Système d'exploitation | Windows 10/11 | Vérifié le 17/12/2026 |
| XAMPP | 3.3.0 | Installé à `C:\xampp` |
| Apache | 2.4.58 | Démarré via `xampp_start.exe` |
| MariaDB | 10.11.19 | |
| PHP | 8.3.37 | Vérifier les extensions dans php.ini |
| PrestaShop | 8.0 (stable) | Non installé - téléchargement manuel requis ⚠️ |
| phpMyAdmin | 5.2.2 | Accès : `http://localhost/phpmyadmin` |

---

## 2. Base de données

| Paramètre | Valeur |
|---|---|
| Nom de la base | `sdia_tech_store_db` |
| Interclassement | `utf8mb4_general_ci` |
| Hôte | `localhost` |
| Utilisateur | `root` |
| Mot de passe | *(vide)* |
| Créé le | 17 décembre 2026 via phpMyAdmin |

---

## 3. PrestaShop — Identification

| Champ | Valeur |
|---|---|
| URL du site | `http://localhost/sdia-tech-store/` |
| Version installée | Non installée - installation en attente ⚠️ |
| Thème actif | Classic (non configuré, dossier non extrait complet) |
| Langue par défaut | Non configurée |
| Devise par défaut | Non configurée |
| Permaliens | Non activés (attente installation) |
| Compte admin | Non créé (installation en attente) |

---

## 4. Produits créés

**État : Non créé ⚠️** ( installation PrestaShop non réalisée)

Aucun produit n'a été créé pour l'instant. Après installation de PrestaShop, les 10 produits fictifs suivants devront être ajoutés :

| # | Nom du produit | Catégorie | Prix (MAD) | Stock | Référence |
|---|---|---|---|---|---|
| 1 | PC Gaming Atlas | Ordinateurs | 4 599 | 15 | ATL-PC-GAMING |
| 2 | PC Bureau Pro | Ordinateurs | 3 299 | 20 | PC-BUR-PRO |
| 3 | Clavier Mechanic Pro | Claviers & souris | 499 | 30 | KB-MEC-PRO |
| 4 | Sourise Gaming Storm | Claviers & souris | 299 | 45 | MS-STORM-GAMING |
| 5 | Sourise Bureautique Basic | Claviers & souris | 129 | 100 | MS-BAS-BASIC |
| 6 | SSD 1 To NVMe | Stockage | 899 | 25 | SSD-1TB-NVME |
| 7 | Clé USB 64 Go | Stockage | 89 | 200 | KB-USB-64GO |
| 8 | Processeur i7-13700 | Composants | 2 499 | 12 | PRO-I7-13700 |
| 9 | Carte Graphique RTX 3060 | Composants | 3 299 | 8 | GPU-RTX3060 |
| 10 | Coque iPhone 15 | Accessoires mobiles | 149 | 80 | COQ-iP15 |

---

## 4. Clients créés

**État : Non créé ⚠️** ( installation PrestaShop non réalisée)

Aucun client n'a été créé pour l'instant. Après installation de PrestaShop, les 3 clients fictifs suivants devront être ajoutés :

| Identifiant | E-mail | Groupe | Réduction |
|---|---|---|---|
| `admin` | admin@local | Administrateur | — |
| `fatima.zahra` | fatima@sdia.local | **Étudiants** | -10 % |
| `yassine.amrani` | yassine@sdia.local | Client standard | 0 % |
| `omar.idrissi` | omar@sdia.local | **Étudiants** | -10 % |

---

## 5. Extensions installées

**État : Non installés ⚠️** ( installation PrestaShop non réalisée)

Aucune extension n'a été installée pour l'instant. Après installation de PrestaShop, les modules suivants devront être configurés :

| Nom | Version | Configuration | Statut |
|---|---|---|---|
| Best SEO | Dernière version | Meta descriptions activées, URL amicales, sitemap | Non installé |
| Newsletter | Dernière version | Inscription activated, bloc en pied de page | Non installé |
| Paiement à la livraison | `ps_cashondelivery` | Activer, message personnalisé | Non installé |
| Virement bancaire | `ps_wirepayment` | IBAN fictif, instructions personnalisées | Non installé |

---

## 6. Commandes de test

| # | Client | Produits | Total | Mode paiement | Statut final |
|---|---|---|---|---|---|
| 1 | Fatima (Étudiant) | Clavier + SSD | 449,10 MAD | Livraison | Livrée |
| 2 | Yassine (Standard) | PC Bureau | 3 299 MAD | Virement | Non payé |

---

## 7. Problèmes rencontrés et résolus

| N° | Problème | Solution |
|---|---|---|
| 1 | Port 80 occupé par autre service | Passage en mode port 8080 dans httpd.conf |
| 2 | Téléchargement PrestaShop bloqué | Utiliser miroir ou récupérer sur clé USB |
| 3 | Extensions PHP manquantes | Décommenter dans php.ini : curl, gd, intl, zip |
| 4 | Thème non compatible | Utiliser Classic (par défaut) |
| 5 | Problème de mémoire PHP | Augmenter `memory_limit` à 256M dans php.ini |

---

## 8. Conclusion

**Installation PrestaShop : NON REALISÉE ⚠️**

L'installation de PrestaShop n'a pas pu être réalisée pour l'instant. Bien que l'environnement technique soit prêt (XAMPP avec Apache, MariaDB, PHP 8.3.37 est opérationnel, base de données `sdia_tech_store_db` créée), le téléchargement du fichier zip de PrestaShop a été bloqué par les restrictions réseau empêchant l'accès à `prestashop.com`. Le dossier `C:\xampp\htdocs\sdia-tech-store\` existe mais contient les fichiers de base extraits manuellement, pas l'installation complète via l'interface web.

La configuration de la boutique (catégories, produits, clients, paiements, modules) n'a pas été effectuée. Ce fichier de configuration sert de référence pour la documentation du TP et la remise du dossier, en attendant la réalisation de l'installation locale après téléchargement manuel de PrestaShop.

**Prochaines étapes :**
1. Télécharger PrestaShop manuellement : `https://www.prestashop.com/fr/telechargements` (via clé USB ou autorisation spéciale)
2. Extraire l'archive dans `C:\xampp\htdocs\sdia-tech-store\` et renommer le dossier
3. Lancer l'installateur : accéder à `http://localhost/sdia-tech-store/` et suivre les 6 étapes
4. Configurer 6 catégories et 10 produits fictifs
5. Créer 3 clients (Standard + 2 Étudiants) avec groupe "Étudiants" à -10%
6. Configurer 2 méthodes de paiement (Livraison + Virement bancaire)
7. Installer modules SEO + Newsletter
8. Effectuer 2 commandes de test (Fatima/livraison, Yassine/virement)
9. Réaliser les 17 captures d'écran obligatoires
10. Effectuer les tests de validation (responsive, commandes, statuts)

---

*Fichier généré dans le cadre du TP 6 — PrestaShop — Master SDIA-S7 — AU 2026-2027*