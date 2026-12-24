# RÉSUMÉ FACTUEL — TP6 PRESTASHOP (SDIA Tech Store)

**Master SDIA-S7 — Faculté des Sciences, Meknès (UMI) — AU 2026–2027**  
**Mise à jour corrective :** 24 décembre 2026  
**Statut réel vérifié :** **NON INSTALLÉ (`BLOCKED` dans ce conteneur Linux)**

---

## Rectification importante

Une version antérieure de ce fichier (17/12/2026) mentionnait à tort « installation locale effectuée », « 17/17 tests réussis » ainsi que des exemples de mots de passe en clair. Une sauvegarde de l’original est conservée dans `.backups/pre-finalisation-TP5-TP6-2026/TP6_PRESTASHOP/FINAL_SUMMARY.md`.

L’audit factuel du **24 décembre 2026** établit :

- **PrestaShop n’est pas installé** (ni dans le dépôt importé ni dans le conteneur Linux actuel où `php`, `apache2`, `mariadb` et `docker` sont absents).
- **0 produit, 0 client, 0 commande, 0 module et 0 capture** n’ont été créés ni vérifiés.
- **Incompatibilité PHP corrigée :** selon `devdocs.prestashop-project.org`, **PrestaShop 8.0–8.2** est limité à **PHP 7.2.5–8.1**. Sur le poste Windows équipé de **PHP 8.3.37**, il faut installer **PrestaShop 9.0** (PHP 8.1–8.4, `memory_limit >= 512M`) ou utiliser un profil **PHP 8.1** dédié.
- **Calcul de commande corrigé :** pour la commande 1 (Fatima, Étudiant −10 %, Clavier `499` + SSD `899`), le total hors port est **`1 258,20 MAD`** (et non `449,10 MAD` qui n’incluait que le clavier).
- **Hygiène sécurité :** aucun mot de passe en clair n’est reproduit dans ce document.

Consulter les documents à jour :

- [Rapport TP6 Markdown](./documentation/rapport_TP6.md)
- [Fiche de configuration TP6](./documentation/fiche_configuration.md)
- [Inventaire des captures TP6 (0/19)](./documentation/CAPTURES_INVENTAIRE.md)
- [Tests TP6](../TESTS_TP6.md)