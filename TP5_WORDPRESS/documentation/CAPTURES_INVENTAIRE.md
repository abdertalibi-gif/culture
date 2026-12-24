# Inventaire et validation des captures — TP5 WordPress

**Dossier local :** `TP5_WORDPRESS/documentation/captures/`  
**Contrôle binaire final :** 24 décembre 2026 (signature PNG + décodage largeur/hauteur vérifiés par script Python)  
**Règle :** aucune image artificielle ni capture issue d’Internet n’est utilisée.

| Nom | Octets | Dimensions | État vérifié |
|---|---:|---:|---|
| `01_accueil.png` | 22 003 | 1100 × 700 | Valide — page publique WordPress de démarrage |
| `02_tableau_de_bord.png` | 63 337 | 1100 × 700 | Valide — tableau de bord administrateur |
| `03_pages_wordpress.png` | 37 056 | 1100 × 700 | Valide — liste réelle des pages |
| `04_edition_page.png` | 74 214 | 1100 × 700 | Valide — éditeur Gutenberg d’une page existante |
| `05_articles.png` | 35 593 | 1100 × 700 | Valide — liste réelle des articles |
| `06_categories.png` | 55 590 | 1100 × 700 | Valide — catégories réelles |
| `07_menus.png` | 23 123 | 1100 × 700 | Valide — éditeur réel de navigation par blocs |
| `08_extensions.png` | 53 384 | 1100 × 700 | Valide — extensions installées et états |
| `09_wpforms.png` | — | — | **Absente** — WPForms Lite non installé sur WordPress local |
| `10_wordfence.png` | — | — | **Absente** — Wordfence non installé sur WordPress local |
| `11_utilisateurs.png` | 34 124 | 1100 × 700 | Valide — compte `admin_sdia` configuré (Administrateur seul) |
| `12_apparence.png` | 74 967 | 1100 × 700 | Valide — thème actif `ipsum` et thèmes installés |
| `13_accueil_mobile.png` | 870 798 | 563 × 9566 | Valide — prototype mobile du thème *Culture Digitale SDIA* (ajoutée post-18/12) |
| `14_menu_mobile.png` | 39 556 | 585 × 1266 | Valide — menu mobile du prototype de thème (ajoutée post-18/12) |

## Résultat

- **12 captures PNG authentiques et valides sur disque** (10 captures desktop 1100 × 700 px + 2 captures mobiles).
- **2 captures absentes (`09_wpforms.png`, `10_wordfence.png`)** en raison de l’absence réelle des extensions correspondantes sur l’instance WordPress Windows. Elles ne sont pas remplacées par des images fictives.
- *Remarque :* le portail web actif migré en Node.js / Express / EJS (`server.js`) applique en revanche un durcissement réel du formulaire `/contact` (honeypot, limitation de débit, validation stricte) et des en-têtes HTTP de sécurité, sans navigateur headless (`chromium`) disponible dans ce conteneur Linux pour produire de nouvelles captures d’écran.
