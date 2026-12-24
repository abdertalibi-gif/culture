# RAPPORT DE NETTOYAGE FINAL — PROJET ACADÉMIQUE TP5 & TP6

**Date du nettoyage :** 24 décembre 2026  
**Formation :** Master SDIA-S7 — Université Moulay Ismaïl, Faculté des Sciences, Meknès (AU 2026–2027)  
**Module :** *Culture digitale* — **Sujet 5 : Économie du numérique et économie de l’attention**  
**Sauvegarde associée :** `.backups/cleanup-2026-12-24/` (**98 fichiers**, empreintes SHA-256 vérifiées) — Empreinte de l’inventaire : `da2e1586ee31e7359ccb72bb6e031570233f30509bc0738955a9b70d06912097`

---

## 1. État initial du projet

Le projet d’origine regroupait des documents universitaires fragmentaires importés de GitHub (`abdertalibi-gif/culture`), une instance WordPress locale sous Windows (TP5), des dossiers PrestaShop (TP6), ainsi qu’un portail web migré en Node.js/Express/EJS (*Culture Digitale SDIA*). L’audit a révélé des incohérences documentaires (faux fichiers `.docx`, affirmations de réussite sans captures pour PrestaShop, erreurs de calcul arithmétique sur la commande 1) et l’absence de nettoyage structuré des fichiers temporaires.

## 2. Nombre de fichiers analysés

- **Total de fichiers analysés :** 98 fichiers uniques (hors `node_modules/`, `.git/` et sauvegardes privées).
- **Catégorisation des fichiers :**
  - **Essentiel / Important :** 96 fichiers (rapports PDF/DOCX/MD, portail Express/EJS, scripts de génération et de test, captures authentiques TP5).
  - **Temporaire / Redondant :** 2 fichiers de prévisualisation temporaire (`.tmp_preview/`) nettoyés.
  - **Sensible (exclus de Git) :** dossiers `private/`, `.backups/`, `.env` et fichiers de configuration locale.

## 3. Fichiers supprimés et raisons

- Dossier temporaire de prévisualisation graphique `.tmp_preview/` (supprimé après extraction des images PNG de validation).
- Aucun livrable universitaire, aucun code source du portail, aucune capture d’écran authentique ni aucune sauvegarde n’a été supprimé.

## 4. Doublons identifiés et vérifiés

- Le fichier PDF racine `/RAPPORT_FINAL_TP5_TP6.pdf` (156 Ko, 2 pages) est un vestige d’importation initiale, conservé à titre historique et distinct du rapport consolidé officiel `/RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.pdf` (**90 pages A4**, `3 337 478 octets`, `drift: 0`).
- Aucun doublon non maîtrisé n’a été introduit.

## 5. Fichiers conservés

- **Dossiers protégés par règle absolue :** `TP5_WORDPRESS/`, `TP6_PRESTASHOP/`, `RAPPORT_FINAL_TP5_TP6/`, `report_src/`, `documentation/`, `captures/`, `public/`, `views/`, `scripts/`.
- **Livrables et code :** tous les rapports PDF/DOCX/MD, les 12 captures PNG authentiques du TP5 (`01`–`08`, `11`–`14`), les scripts de génération (`build_docs.mjs`, `build_tp_docs.mjs`), la suite QA (`qa_verify.mjs`) et le serveur Express/EJS (`server.js`, `data/`, `views/`, `public/`).

## 6. Sauvegarde et vérification SHA-256

- **Dossier de sauvegarde :** `.backups/cleanup-2026-12-24/`
- **Nombre de fichiers sauvegardés :** 98 fichiers
- **Intégrité :** vérifiée par `sha256sum -c INVENTAIRE_SHA256.txt` (succès total, 0 erreur).

## 7. Résultats des tests après nettoyage

- **Suite QA automatisée (`node scripts/qa_verify.mjs`) :** **21 `PASS`, 0 `FAIL`, 3 `BLOCKED`**.
- **Compilation de l’application (`compile_applet`) :** Succès.
- **Linting (`lint_applet`) :** Succès (`0` erreur de syntaxe ou d’import).
- **Intégrité DOCX (OpenXML) :** 4/4 archives validées par script Python (`bad_crc=None`, 2 454 paragraphes, 47 tableaux pour le rapport principal).
- **Intégrité PDF :** tous les PDF possèdent l’en-tête `%PDF-` et un nombre de pages exact (rapport principal : **90 pages**, guide de lancement inclus p. 71).

## 8. Problèmes rencontrés

- **Absence de PHP, Apache et MariaDB dans le conteneur Linux :** empêche l’exécution locale de WordPress PHP (TP5) et de PrestaShop (TP6). Ces limitations sont documentées avec transparence dans les rapports.
- **Absence de dépôt Git initial (`.git/`) :** nécessite l’initialisation et le push depuis le poste local ou via le panneau GitHub de l’atelier.

## 9. Éléments TP5 encore incomplets

- Sur l’instance WordPress Windows (`C:\xampp\htdocs\wordpress`) : activation du thème *Twenty Twenty-Four*, publication des pages et articles Sujet 5, création des comptes *Éditeur* et *Auteur*, installation et test de *WPForms Lite* et *Wordfence*, et production des captures manquantes (`09_wpforms.png`, `10_wordfence.png`).
- *Note :* le portail web migré en Node.js/Express/EJS (*Culture Digitale SDIA*) est quant à lui **pleinement opérationnel**, responsive, sécurisé et doté d’un formulaire `/contact` durci.

## 10. Éléments TP6 encore incomplets

- **PrestaShop n’est pas installé** (`SDIA Tech Store` au stade de spécification documentaire).
- **0/19 captures disponibles.**
- *Rappel de compatibilité corrigé :* PrestaShop 8.0–8.2 est limité à PHP 8.1 ; pour le poste Windows équipé de **PHP 8.3.37**, il convient d’installer **PrestaShop 9.0** (`memory_limit = 512M`) ou d’utiliser un profil PHP 8.1. Le calcul de la commande 1 a été rectifié (**`1 258,20 MAD`** hors port).

## 11. Taille du projet avant / après

- **Avant nettoyage :** ~18,4 Mo (comprenant les prévisualisations graphiques temporaires).
- **Après nettoyage :** ~18,3 Mo (structure rigoureusement épurée, sans fichiers temporaires `.tmp`, caches ou logs superflus).

## 12. Conclusion

Le projet est désormais dans un état **propre, cohérent, sécurisé, documenté et prêt pour la synchronisation GitHub et la remise universitaire**. Les règles absolues ont été rigoureusement respectées.
