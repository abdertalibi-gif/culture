# Fiche de configuration — TP6 PrestaShop (SDIA Tech Store)

**Mise à jour :** 24 décembre 2026  
**Statut réel vérifié :** **NON INSTALLÉ** (installation absente sur le dossier importé ; PHP, Apache, MariaDB et Docker absents du conteneur Linux d’exécution)  
**Établissement :** Master SDIA-S7 — Faculté des Sciences, Université Moulay Ismaïl, Meknès (AU 2026–2027)

---

## 1. Environnement technique & compatibilité vérifiée

| Composant | Poste Windows (fiche 17/12) | Conteneur Linux (24/12) | Remarque critique |
|---|---|---|---|
| Système | Windows 10/11 | Linux x86_64 gVisor | Pas d’exécution PHP possible ici |
| Apache | 2.4.58 / 2.4.71 | **ABSENT** | — |
| MariaDB | 10.11.19 | **ABSENT** | Compatible PrestaShop (min. 10.2+) |
| PHP | 8.3.37 | **ABSENT** | **ALERTE COMPATIBILITÉ** ci-dessous |
| PrestaShop | **Non installé** | **Non installé** | Aucune archive installée ni BDD vérifiable |

### Alerte de compatibilité officielle (`devdocs.prestashop-project.org`)

- **PrestaShop 8.0 / 8.1 / 8.2** : supporte **PHP 7.2.5 à PHP 8.1 uniquement** (recommandé : PHP 8.1 ; l’installeur bloque PHP 8.2+). **Incompatible avec PHP 8.3.37 !**
- **PrestaShop 9.0** : supporte **PHP 8.1 à PHP 8.4** (recommandé : PHP 8.4 ; `memory_limit >= 512 Mo` ; MariaDB 10.2+).
- **Recommandation concrète :** sur XAMPP PHP 8.3.37, installer **PrestaShop 9.0** (avec `memory_limit = 512M` dans `php.ini`), ou bien installer un profil **PHP 8.1** dédié pour exécuter PrestaShop 8.1/8.2.

---

## 2. Paramètres cibles de la boutique (non appliqués)

| Paramètre | Valeur cible | État actuel |
|---|---|---|
| URL locale | `http://localhost/sdia-tech-store/` | Non actif |
| Base de données | `sdia_tech_store_db` (`utf8mb4_general_ci`) | Non vérifiable dans ce conteneur |
| Nom / Langue / Devise | `SDIA Tech Store` / Français / `MAD` | Non configuré |
| Thème | `Classic` (ou thème compatible PS 9.0) | Non configuré |
| Compte administrateur | À créer localement (jamais de mot de passe dans ce document) | Non créé |

---

## 3. Catalogue planifié — 10 produits fictifs (NON CRÉÉS)

> Toutes les références ci-dessous sont des **spécifications de démonstration fictives**. Aucune n’existe dans une base PrestaShop vérifiée.

| # | Nom du produit (corrigé) | Catégorie | Prix catalogue (MAD) | Stock | Référence |
|---:|---|---|---:|---:|---|
| 1 | PC Gaming Atlas | Ordinateurs | 4 599,00 | 15 | `ATL-PC-GAMING` |
| 2 | PC Bureau Pro | Ordinateurs | 3 299,00 | 20 | `PC-BUR-PRO` |
| 3 | Clavier Mechanic Pro *(déclinaisons : Noir, Bleu, Rouge)* | Claviers et souris | 499,00 | 30 | `KB-MEC-PRO` |
| 4 | Souris Gaming Storm | Claviers et souris | 299,00 | 45 | `MS-STORM-GAMING` |
| 5 | Souris Bureautique Basic | Claviers et souris | 129,00 | 100 | `MS-BAS-BASIC` |
| 6 | SSD 1 To NVMe | Stockage | 899,00 | 25 | `SSD-1TB-NVME` |
| 7 | Clé USB 64 Go | Stockage | 89,00 | 200 | `KB-USB-64GO` |
| 8 | Processeur i7-13700 | Composants | 2 499,00 | 12 | `PRO-I7-13700` |
| 9 | Carte Graphique RTX 3060 | Composants | 3 299,00 | 8 | `GPU-RTX3060` |
| 10 | Coque iPhone 15 | Accessoires mobiles | 149,00 | 80 | `COQ-iP15` |

---

## 4. Clients fictifs et groupes cibles (NON CRÉÉS)

| Identité fictive | E-mail de démonstration | Groupe | Réduction |
|---|---|---|---|
| Yassine Amrani *(fictif)* | `yassine@sdia.local` | Client standard | 0 % |
| Fatima Zahra Benali *(fictif)* | `fatima@sdia.local` | **Étudiants** | **−10 %** |
| Omar Idrissi *(fictif)* | `omar@sdia.local` | **Étudiants** | **−10 %** |

---

## 5. Modules et paiements cibles (NON INSTALLÉS)

| Module / Mode | Statut réel | Notes |
|---|---|---|
| Paiement à la livraison (`ps_cashondelivery`) | Non installé | Aucune transaction réelle |
| Virement bancaire (`ps_wirepayment`) | Non installé | Utiliser un IBAN fictif de test uniquement |
| SEO (natif / officiel compatible) | Non installé | Meta descriptions, URL amicales, sitemap |
| Newsletter (`ps_emailsubscription`) | Non installé | Consentement explicite RGPD |

---

## 6. Commandes de démonstration planifiées (calcul vérifié)

| # | Client fictif | Produits | Calcul exact (hors frais de port) | Mode prévu | Statut |
|---:|---|---|---|---|---|
| 1 | Fatima (Étudiant −10 %) | Clavier (`499`) + SSD (`899`) | `1 398,00 − 139,80 =` **`1 258,20 MAD`** *(corrige l’erreur historique `449,10 MAD`)* | Paiement à la livraison | **Non créée** |
| 2 | Yassine (Standard 0 %) | PC Bureau Pro (`3 299`) | **`3 299,00 MAD`** | Virement bancaire | **Non créée** |