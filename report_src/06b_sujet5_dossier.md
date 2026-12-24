<!-- PAGE_BREAK -->

# DOSSIER THÉMATIQUE — SUJET 5 : ÉTUDES ACADÉMIQUES APPROFONDIES

> **Traçabilité de la mise à jour (24 décembre 2026).** Après vérification de l'environnement d'exécution Linux (absence de PHP, Apache, MariaDB, XAMPP et Docker — rendant l'installation de PrestaShop 8 **impossible** dans ce conteneur), le portail web actif *Culture Digitale SDIA* (Express + EJS, migration du thème WordPress TP5) a été enrichi de **trois études académiques complètes de niveau Master SDIA-S7** et de **cinq pages thématiques dédiées** (*Économie numérique*, *GAFAM*, *Économie de l'attention*, *Microtravail*, *Débat sur les données personnelles*), sans suppression d'aucune donnée antérieure. Une sauvegarde complète préalable est conservée dans `.backups/pre-sujet5-2026-12-24/`.

## Étude 1 — Les modèles économiques des GAFAM et le capitalisme de surveillance

### S5.1.1 Introduction, problématique et objectifs

Les cinq groupes **GAFAM** — **Google (Alphabet)**, **Apple**, **Facebook (Meta)**, **Amazon** et **Microsoft** — structurent une part déterminante des infrastructures mondiales de recherche, de réseaux sociaux, de commerce électronique et d'informatique en nuage (*cloud computing*). Ils s'appuient sur des **marchés bifaces ou multifaces** (Rochet et Tirole, 2003) : un côté subventionné ou gratuit attire l'audience, tandis que l'autre côté (annonceurs, vendeurs tiers, développeurs, entreprises) finance l'écosystème. *Problématique :* comment ces modèles différenciés transforment-ils les données d'usage et les effets de réseau en rentes de position, et en quoi le concept de *capitalisme de surveillance* éclaire-t-il leurs asymétries de pouvoir ?

### S5.1.2 Effets de réseau et boucle de données

Suivant Shapiro et Varian (1999), l'économie de l'information associe des coûts fixes élevés à un coût marginal de reproduction quasi nul. Trois mécanismes amplifient la concentration : les **effets de réseau directs** (WhatsApp, Instagram, LinkedIn), les **effets de réseau croisés** (Amazon Marketplace, boutiques d'applications iOS/Android) et la **boucle de rétroaction par les données** (*data flywheel*), qui améliore les algorithmes de pertinence et élève les coûts de changement (*switching costs*).

| Acteur | Services phares | Sources dominantes de revenus | Stratégie de données | Levier de verrouillage (*lock-in*) |
|---|---|---|---|---|
| **Google (Alphabet)** | Search, YouTube, Android, Chrome, Gmail, Maps, Cloud | Publicité d'intention/programmatique, Cloud, Google Play | Central : ciblage par recherche, navigation, géolocalisation | Comptes intégrés, Chrome, Android, standard adtech |
| **Meta** | Facebook, Instagram, WhatsApp, Messenger | Publicité ciblée dans les fils et vidéos courtes | Central : graphe social, signaux d'engagement, inférences | Effets de réseau sociaux directs |
| **Amazon** | Marketplace, Prime, AWS, Amazon Advertising | Commissions commerce, Prime, **AWS**, pub sponsorisée | Hybride : intention d'achat directe, logistique prédictive | Logistique Prime, dépendance des entreprises à AWS |
| **Apple** | iPhone, Mac, iOS, App Store, iCloud, Services | Matériel premium, abonnements, commissions App Store | Différenciateur de confiance (cadre ATT sur iOS) | Écosystème intégré matériel–logiciel–services |
| **Microsoft** | Windows, Microsoft 365, Azure, LinkedIn, GitHub | Abonnements B2B (SaaS), **Azure**, LinkedIn | Productivité B2B, télémétrie, graphes professionnels | Ancrage dans les SI d'entreprise et workflows dev |

**Tableau S5.1** — *Comparaison structurelle des modèles économiques et stratégies de données des cinq GAFAM (aucune donnée financière non vérifiée).*

### S5.1.3 Publicité ciblée (RTB) et capitalisme de surveillance

Sur les plateformes publicitaires, la donnée personnelle n'est généralement pas cédée nominativement : elle nourrit des modèles prédictifs utilisés dans des **enchères en temps réel** (*Real-Time Bidding*, RTB). Shoshana Zuboff (2019) formalise ce régime comme un **capitalisme de surveillance** articulant quatre maillons : extraction du **surplus comportemental**, modélisation prédictive, **marchés des comportements futurs** et asymétrie épistémique/démocratique. En Europe, le **RGPD** (minimisation, base légale, droits des personnes) et le **Digital Markets Act** (*DMA*, obligations d'interopérabilité et encadrement des *gatekeepers*) constituent les principales réponses réglementaires.

## Étude 2 — L'économie de l'attention, le microtravail et l'utilisateur comme produit

### S5.2.1 Rareté cognitive et algorithmes d'engagement

Dès 1971, **Herbert A. Simon** résumait la contrainte fondamentale de la société de l'information : *« une abondance d'information crée une pauvreté d'attention »*. Comme l'analyse Tim Wu (2016), le numérique industrialise cette captation via la mesure continue des micro-interactions, la personnalisation algorithmique, les notifications *push*, le défilement infini et la lecture automatique. Les algorithmes de recommandation optimisent fréquemment des métriques de substitution (taux de clic, durée de session) qui ne coïncident pas toujours avec la qualité informationnelle ni le bien-être de l'usager (OMS Europe, 2024 ; UNESCO).

### S5.2.2 L'utilisateur comme produit et le microtravail invisible (*ghost work*)

Au-delà de la formule *« si c'est gratuit, vous êtes le produit »*, la création de valeur combine deux apports humains : la **trace d'usage** (attention et signaux convertis en audience publicitaire) et le **travail numérique invisible** documenté par Mary L. Gray et Siddharth Suri (2019) et Antonio Casilli (2019).

| Catégorie de travail numérique | Tâches typiques | Rôle dans la chaîne IA / plateforme | Enjeux socio-économiques |
|---|---|---|---|
| **Annotation & étiquetage** | Détourage d'images, transcription, classification | Constitution des jeux d'entraînement supervisé | Rémunération à la tâche, fragmentation, précarité |
| **Alignement humain (ex. RLHF)** | Notation et comparaison de réponses IA | Amélioration de la pertinence et sécurité des modèles | Invisibilisation des évaluateurs et sous-traitance |
| **Modération de contenus** | Tri de contenus haineux, violents ou illicites | Acceptabilité légale et publicitaire des réseaux | Charge psychologique documentée |
| **Travail gratuit de l'usager** | Avis, hashtags, CAPTCHA, signalements | Enrichissement continu des données de plateforme | Absence de reconnaissance et de partage de valeur |

**Tableau S5.2** — *Typologie des formes de microtravail et de travail numérique invisible derrière les plateformes et l'IA.*

## Étude 3 — Débat universitaire : faut-il rémunérer nos données personnelles ?

### S5.3.1 Nature économique et juridique des données

Une donnée personnelle est **non rivale** (reproductible sans destruction), **faiblement valorisable isolément** (sa valeur provient de l'agrégation massive) et **relationnelle** (elle révèle souvent des informations sur des tiers). Le RGPD la qualifie non pas de marchandise patrimoniale cessible, mais d'expression d'un **droit fondamental à la vie privée** soumis à minimisation, finalité légitime et révocabilité du consentement.

### S5.3.2 Arguments POUR, CONTRE et troisième voie

| Critère | Gratuité pub (statu quo) | Rémunération individuelle | Troisième voie (gouvernance collective) |
|---|---|---|---|
| **Statut de la donnée** | Extraite tacitement via CGU | Marchandise patrimoniale | Bien commun / droit fondamental encadré |
| **Arguments / bénéfices** | Accès gratuit universel apparent | Partage explicite de valeur, transparence des prix | Pouvoir de négociation collectif, intérêt général |
| **Limites / risques** | Opacité, *consent fatigue*, rente concentrée | Vie privée réservée aux plus aisés, micro-montants, légitimation de la surveillance | Complexité institutionnelle et coordination |
| **Compatibilité RGPD** | Sous surveillance CNIL / DMA | Tension forte avec l'inaliénabilité | **Forte** (fiducies de données, portabilité, communs) |

**Tableau S5.3** — *Synthèse comparative du débat « Les données personnelles doivent-elles être rémunérées ? » (Master SDIA-S7).*

*Conclusion du débat :* face aux limites du consentement individuel (*consent fatigue*) et aux risques sociaux d'une marchandisation individuelle de l'intimité, la **troisième voie** — **fiducies/coopératives de données**, portabilité effective (DMA), publicité contextuelle et redistribution collective vers la recherche et l'éducation — offre la réponse la plus cohérente sur les plans économique, juridique et éthique.

## État vérifié de l'environnement d'exécution (24 décembre 2026)

| Composant vérifié | Résultat observé dans ce conteneur Linux | Conséquence pour TP5 & TP6 |
|---|---|---|
| **Node.js / Express / EJS** | **Disponible et actif** (port 3000) | Portail *Culture Digitale SDIA* finalisé (10 pages au menu principal, 8 articles, `/contact` durci, `/rapport` PDF/DOCX) |
| **Sécurité portail migré** | En-têtes HTTP sûrs, `x-powered-by` désactivé, *honeypot* + limite 5 req/10 min | Formulaire `/contact` protégé contre le spam et les abus basiques (sans exposer de secrets) |
| **PHP / Apache / MariaDB / Docker** | **Absents** (`which` vide) | Impossibilité technique d'installer ou exécuter PrestaShop / WordPress PHP ici |
| **Dépôt Git (`.git/`)** | **Absent** (`not a git repository`) | Inspection distante et `git push` impossibles depuis ce conteneur ; `.gitignore` créé |
| **Sauvegardes préalables** | `.backups/pre-sujet5-2026-12-24/` et `.backups/pre-finalisation-TP5-TP6-2026/` | 78 fichiers sauvegardés et vérifiés via `INVENTAIRE_SHA256.txt` |
| **TP6 PrestaShop (`SDIA Tech Store`)** | **Non installé** (0 produit, 0 client, 0 capture) | Aucune réalisation fictive déclarée ; compatibilité PHP 8.3.37 corrigée (viser **PS 9.0** ou **PHP 8.1**) |

**Tableau S5.4** — *Constat technique honnête de l'environnement d'exécution au 24 décembre 2026.*
