# TESTS QA — TP6 (PrestaShop — SDIA Tech Store)

**Exécution :** 24 décembre 2026

| ID | Test | Statut | Détail / Preuve |
|---|---|---|---|
| `T6-ENV` | Présence XAMPP / Apache / PHP / MariaDB / Docker | **BLOCKED** | Tous absents dans ce conteneur Linux |
| `T6-COMPAT` | Compatibilité PHP 8.3.37 / PrestaShop 8.0–8.2 | **FAIL** | Incompatibilité confirmée (PS 8.0–8.2 limité à PHP 8.1) ; utiliser PS 9.0 ou PHP 8.1 |
| `T6-INSTALL` | Installation PrestaShop SDIA Tech Store | **BLOCKED** | Non installé (dépôt et conteneur) |
| `T6-CATALOG` | 6 catégories + 10 produits fictifs + déclinaisons | **NOT TESTED** | Spécifiés uniquement ; boutique non installée |
| `T6-CLIENTS` | 3 clients fictifs + groupe Étudiants (−10 %) | **NOT TESTED** | Boutique non installée |
| `T6-ORDERS` | 2 commandes + statuts + factures/BL PDF | **NOT TESTED** | Calcul corrigé à 1 258,20 MAD hors port ; non exécuté |
| `T6-PAY` | Paiement à la livraison & virement bancaire | **NOT TESTED** | Non configurés |
| `T6-MODS` | Modules SEO & Newsletter | **NOT TESTED** | Non installés |
| `T6-CAPS` | 19 captures authentiques PrestaShop | **BLOCKED** | 0/19 disponible (aucune image fabriquée) |
| `T6-DOCS` | Cohérence MD / DOCX / PDF TP6 | **PASS** | Contradictions corrigées, vrais fichiers PDF et OpenXML DOCX générés |
