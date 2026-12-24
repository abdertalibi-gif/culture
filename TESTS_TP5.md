# TESTS QA — TP5 (Portail Culture Digitale SDIA & WordPress)

**Exécution :** 24 décembre 2026 (script `scripts/qa_verify.mjs`)

| ID | Test | Statut | Détail / Preuve |
|---|---|---|---|
| `T5-ROUTES` | Vérification de 33 routes principales du portail | **PASS** | 33/33 HTTP 200 |
| `T5-301` | Redirection /accueil -> / | **PASS** | HTTP 301 |
| `T5-404` | Gestion HTTP 404 sur route inexistante | **PASS** | HTTP 404 |
| `T5-501` | Route /wp-admin signalée non migrée (501) | **PASS** | HTTP 501 |
| `T5-LINKS` | Crawl des liens internes uniques du portail | **PASS** | 39/39 liens valides |
| `T5-SEC-HDR` | En-têtes HTTP de sécurité & masquage X-Powered-By | **PASS** | nosniff=nosniff, referrer=strict-origin-when-cross-origin, permissions=ok, x-powered-by=masqué |
| `T5-FORM-BAD` | Rejet formulaire invalide (HTTP 400) | **PASS** | HTTP 400 |
| `T5-FORM-HP` | Piège anti-spam honeypot (traitement silencieux) | **PASS** | HTTP 200 |
| `T5-FORM-RL` | Limitation de débit formulaire contact (5 req / 10 min → 429) | **PASS** | 6e envoi HTTP 429 |
| `T5-CAPS` | Intégrité PNG des captures TP5 existantes | **PASS** | 12/12 PNG valides |
| `T5-WP-LIVE` | Tests WPForms Lite, Wordfence et rôles Éditeur/Auteur sur WordPress PHP | **BLOCKED** | PHP/Apache/MySQL absents dans le conteneur Linux |
