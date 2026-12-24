# Rapport de réalisation — TP5 WordPress

**Master SDIA-S7 — Culture digitale — Sujet 5 : Économie du numérique et économie de l’attention**  
**Établissement :** Université Moulay Ismaïl — Faculté des Sciences, Meknès (AU 2026–2027)  
**Mise à jour :** 24 décembre 2026  
**Statut global :** **PARTIEL** — WordPress Windows (18/12/2026) : *INCOMPLET* · Portail web migré *Culture Digitale SDIA* (24/12/2026) : *OPÉRATIONNEL (Node.js/Express/EJS)*

---

## 1. Distinction indispensable des deux environnements

Afin de respecter une traçabilité scientifique stricte, ce rapport sépare clairement :

1. **L’instance locale WordPress 7.2 sous Windows 10 (audit du 18 décembre 2026)** — `C:\xampp\htdocs\wordpress`, Apache 2.4.71, PHP 8.3.37, MariaDB 10.11.19, base `wordpress_sdia` (préfixe `tp5wp_`).
2. **Le portail web migré *Culture Digitale SDIA* (finalisation du 24 décembre 2026)** — application Node.js v22 / Express / EJS exécutée sur le port `3000` dans ce conteneur Linux (où PHP, Apache, MySQL/MariaDB et Docker sont absents).

Aucune fonctionnalité réalisée sur le portail migré n’est présentée à tort comme exécutée dans l’instance WordPress Windows.

---

## 2. État vérifié de l’instance WordPress locale (18 décembre 2026)

| Élément contrôlé | Constat factuel vérifié |
|---|---|
| Installation & URL | `http://localhost/wordpress/` — HTTP 200 ; titre *Culture Digitale SDIA* |
| Version cœur | WordPress 7.2 ; indexation moteurs désactivée (`blog_public=0`) |
| Pages | « Page d’exemple » (publiée) et « Politique de confidentialité » (brouillon) |
| Articles | « Bonjour tout le monde ! » (publié) — les 3 articles thématiques étaient absents |
| Catégorie | « Non classé » |
| Navigation | 2 objets `wp_navigation` nommés « Principal » (éditeur de blocs ; `nav-menus.php` incompatible avec le thème `ipsum`) |
| Thème | `ipsum` actif ; Twenty Twenty-Four installé mais inactif |
| Utilisateurs | `admin_sdia` (Administrateur) seul ; Éditeur et Auteur absents (aucun mot de passe exposé ici) |
| Extensions | Akismet et Hello Dolly installés mais inactifs ; **WPForms Lite et Wordfence absents** |
| Captures authentiques | **12 PNG valides sur disque** (`01`–`08`, `11`–`14`) ; `09_wpforms.png` et `10_wordfence.png` absentes |

*Sauvegarde historique Windows :* `C:\Users\Abde\wordpress-capture-automation\pre-install-wordpress-20261218-095802`.

---

## 3. Réalisations vérifiées sur le portail migré *Culture Digitale SDIA* (24 décembre 2026)

| Composant | Réalisation vérifiée |
|---|---|
| **Sauvegarde préalable** | `.backups/pre-finalisation-TP5-TP6-2026/` (**78 fichiers**, intégrité vérifiée via `INVENTAIRE_SHA256.txt`) |
| **Navigation principale (10 pages)** | `Accueil`, `À propos`, `Formations`, `Galerie`, `Économie numérique`, `GAFAM`, `Économie de l’attention`, `Microtravail`, `Débat données`, `Contact` (plus `Actualités`, `Recherche`, `Rapport`, `Confidentialité`) |
| **3 articles Master SDIA-S7 (Sujet 5)** | 1) *Les modèles économiques des GAFAM et le capitalisme de surveillance* ; 2) *L’économie de l’attention, le microtravail et l’utilisateur comme produit* ; 3) *Faut-il rémunérer nos données personnelles ?* — tous avec problématique, tableaux comparatifs, schémas de flux, liens croisés et références vérifiables (+ 5 articles originaux conservés = **8 articles**) |
| **Sécurité & anti-spam `/contact`** | `app.disable('x-powered-by')`, en-têtes `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, limite de payload `100kb`, champ *honeypot* (`website`), limitation de débit (5 envois / 10 min par IP → HTTP 429) et validation stricte des champs |
| **Accessibilité mobile** | Menu hamburger responsive (`<= 1020px`), fermeture par touche `Escape` et clic extérieur |
| **Centre de livrables `/rapport`** | Lecture PDF intégrée et téléchargements allowlistés (PDF, DOCX, Markdown, TOC, Bibliographie, Validation) |

*Note d’honnêteté :* les rôles multiples WordPress (Administrateur / Éditeur / Auteur), WPForms Lite et Wordfence ne peuvent être exécutés que sur l’instance WordPress PHP/MySQL locale.

---

## 4. Actions restantes sur poste Windows (XAMPP)

1. Activer le thème Twenty Twenty-Four (ou corriger le débordement horizontal mobile du thème sur mesure visible sur `13_accueil_mobile.png`).
2. Importer/publier les 10 pages et les 3 articles Sujet 5 dans l’instance WordPress locale.
3. Créer et tester les comptes `Éditeur` et `Auteur` (permissions vérifiées, sans exposer de mots de passe).
4. Installer et configurer **WPForms Lite** et **Wordfence Security**, puis prendre les captures réelles `09_wpforms.png` et `10_wordfence.png`.
5. Mettre à jour les permaliens propres sans `/index.php/` et supprimer les extensions inutilisées.

---

## 5. Références principales

- Herbert A. Simon (1971), *Designing Organizations for an Information-Rich World*, Johns Hopkins University Press.
- Shoshana Zuboff (2019), *The Age of Surveillance Capitalism*, PublicAffairs.
- Tim Wu (2016), *The Attention Merchants*, Knopf.
- Mary L. Gray & Siddharth Suri (2019), *Ghost Work*, Houghton Mifflin Harcourt.
- Antonio A. Casilli (2019), *En attendant les robots*, Seuil.
- RGPD : `https://eur-lex.europa.eu/eli/reg/2016/679/oj`
- Digital Markets Act (DMA) : `https://digital-markets-act.ec.europa.eu/index_en`
- CNIL : `https://www.cnil.fr/`
- WordPress Documentation : `https://wordpress.org/documentation/`
