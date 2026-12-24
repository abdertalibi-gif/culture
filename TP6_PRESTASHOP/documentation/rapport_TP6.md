# Rapport de réalisation et d’audit — TP6 PrestaShop (SDIA Tech Store)

**Master SDIA-S7 — Culture digitale — Sujet 5 : Économie du numérique et économie de l’attention**  
**Établissement :** Université Moulay Ismaïl — Faculté des Sciences, Meknès (AU 2026–2027)  
**Date de mise à jour :** 24 décembre 2026  
**Statut réel vérifié : NON INSTALLÉ (`BLOCKED` — environnement PHP/MariaDB absent)**

---

## 1. Objectif et contexte pédagogique

Le TP6 vise la création d’une boutique de commerce électronique locale **SDIA Tech Store** (`http://localhost/sdia-tech-store/`, base `sdia_tech_store_db`, langue française, devise `MAD`) illustrant concrètement les mécanismes de l’économie numérique étudiés dans le **Sujet 5** : structuration d’un catalogue en ligne, segmentation tarifaire par groupes clients (réduction *Étudiants* −10 %), tunnel de commande, gestion de la donnée client et consentement (module Newsletter / RGPD), visibilité algorithmique (SEO) et parcours d’achat sans transaction bancaire réelle.

---

## 2. Diagnostic environnemental et blocage technique vérifié

| Critère | Constat sur poste Windows (fiche 17/12) | Constat conteneur Linux (24/12) | Statut |
|---|---|---|---|
| Serveur Apache | 2.4.58 / 2.4.71 | Absent | `BLOCKED` |
| PHP | 8.3.37 | Absent | `BLOCKED` |
| MariaDB | 10.11.19 | Absent | `BLOCKED` |
| Docker | Non documenté | Absent | `BLOCKED` |
| PrestaShop | **Non installé** (téléchargement bloqué) | **Non installé** | `BLOCKED` |
| Captures authentiques | 0 capture | 0 capture | `0/19` |

### Découverte critique de compatibilité PHP

La documentation officielle (`https://devdocs.prestashop-project.org/`) précise que :

- **PrestaShop 8.0, 8.1 et 8.2** ne prennent en charge que **PHP 7.2.5 à 8.1** (recommandé : PHP 8.1 ; l’installeur bloque PHP 8.2+).
- **PrestaShop 9.0** prend en charge **PHP 8.1 à 8.4** (recommandé : PHP 8.4 ; `memory_limit >= 512 Mo` ; MariaDB 10.2+).

Par conséquent, tenter d’installer **PrestaShop 8.0** sur **PHP 8.3.37** provoque un blocage de compatibilité. Deux voies réalistes s’offrent à l’étudiant sur sa machine locale :

1. **Voie recommandée (sans changer PHP) :** télécharger **PrestaShop 9.0** depuis les *releases* officielles GitHub (`PrestaShop/PrestaShop/releases`), augmenter `memory_limit = 512M` dans `php.ini`, activer `curl`, `gd`, `intl`, `zip`, `mbstring`, `pdo_mysql`, `xml`, `fileinfo` et exécuter l’assistant.
2. **Voie alternative (pour rester sur PrestaShop 8.1/8.2) :** utiliser un profil **PHP 8.1** isolé (Laragon ou conteneur Docker Compose officiel PrestaShop).

---

## 3. Spécifications de démonstration préparées (NON EXÉCUTÉES)

Les éléments ci-dessous sont prêts à être saisis après installation réelle et sont tous **explicitement fictifs** :

- **6 catégories :** Ordinateurs, Accessoires informatiques, Claviers et souris, Composants, Stockage, Accessoires mobiles.
- **10 produits fictifs :** PC Gaming Atlas (`4 599 MAD`), PC Bureau Pro (`3 299 MAD`), Clavier Mechanic Pro (`499 MAD`, déclinaisons Noir / Bleu / Rouge), Souris Gaming Storm (`299 MAD`), Souris Bureautique Basic (`129 MAD`), SSD 1 To NVMe (`899 MAD`), Clé USB 64 Go (`89 MAD`), Processeur i7-13700 (`2 499 MAD`), Carte Graphique RTX 3060 (`3 299 MAD`), Coque iPhone 15 (`149 MAD`).
- **3 clients fictifs et 2 groupes :** *Yassine Amrani* (Standard, 0 %), *Fatima Zahra Benali* (Étudiants, −10 %), *Omar Idrissi* (Étudiants, −10 %).
- **2 commandes de démonstration (calcul corrigé hors frais de port) :**
  - Commande 1 (*Fatima*, Étudiants −10 %) : Clavier (`499`) + SSD (`899`) = `1 398,00 − 139,80` = **`1 258,20 MAD`** (paiement à la livraison). *Corrige l’erreur historique `449,10 MAD` qui omettait le SSD.*
  - Commande 2 (*Yassine*, Standard 0 %) : PC Bureau Pro = **`3 299,00 MAD`** (virement bancaire fictif).
- **2 modules cibles :** SEO (URL amicales, métadonnées, sitemap) et Newsletter (collecte consentie RGPD).

---

## 4. Rectifications d’audit effectuées

1. Correction de la contradiction entre `FINAL_SUMMARY.md` (« 17/17 tests réussis ») et `fiche_configuration.md` (« non installé »).
2. Correction du faux fichier `.docx` d’origine (ancien texte Markdown renommé en `.docx`) remplacé par une véritable archive Office Open XML générée et vérifiée.
3. Suppression des exemples de mots de passe en clair dans les résumés et création de `.gitignore` pour exclure `private/`.
4. Correction de la coquille « Sourise » → « Souris », du double `## 4.` et de la numérotation unifiée des **19 captures**.

---

## 5. Conclusion

En l’absence de PHP, Apache et MariaDB dans l’environnement courant, **le TP6 PrestaShop reste officiellement non installé et non validé**. Tous les prérequis, corrections de compatibilité, calculs vérifiés, inventaire des 19 captures et plan d’installation locale sont désormais rigoureusement alignés et prêts pour une exécution réelle sur XAMPP/Laragon/Docker.
