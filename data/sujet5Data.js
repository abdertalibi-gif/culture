// Contenus académiques Master SDIA-S7 — Sujet 5 : Économie du numérique et économie de l'attention
// Aucune statistique chiffrée non vérifiée n'est introduite ; seules des structures documentées
// et des références scientifiques/institutionnelles vérifiables sont mobilisées.

export const sujet5Categories = [
  {
    slug: 'gafam-surveillance',
    name: 'GAFAM & Surveillance',
    description: 'Modèles économiques des grandes plateformes, publicité ciblée et capitalisme de surveillance.',
  },
  {
    slug: 'microtravail-attention',
    name: 'Attention & Microtravail',
    description: 'Rareté cognitive, algorithmes de recommandation et travail invisible d’annotation de données.',
  },
  {
    slug: 'debat-donnees',
    name: 'Débat & Gouvernance',
    description: 'Rémunération des données personnelles, RGPD, consentement et gouvernance collective.',
  },
];

export function buildSujet5Articles(images) {
  return [
    {
      slug: 'modeles-economiques-gafam-capitalisme-surveillance',
      title: 'Les modèles économiques des GAFAM et le capitalisme de surveillance',
      excerpt:
        'Analyse structurelle de Google (Alphabet), Meta, Amazon, Apple et Microsoft : marchés bifaces, publicité ciblée, extraction de données comportementales et asymétries de pouvoir face à la régulation européenne.',
      categorySlug: 'gafam-surveillance',
      dateLabel: '24 décembre 2026',
      image: images['economie-numerique.jpg'],
      metaDescription:
        'Analyse académique Master SDIA des modèles économiques des GAFAM (Alphabet, Meta, Amazon, Apple, Microsoft), de la publicité ciblée, du capitalisme de surveillance (Zuboff) et du règlement DMA.',
      contentHtml: `
<div class="academic-box academic-box--meta">
  <p><strong>Module :</strong> Culture digitale — Sujet 5 : Économie du numérique et économie de l’attention (Master SDIA-S7, Université Moulay Ismaïl, Meknès)</p>
  <p><strong>Objectifs de l’étude :</strong> caractériser les logiques de plateforme des GAFAM, expliquer la chaîne de monétisation des données comportementales et évaluer les enjeux de pouvoir de marché et de régulation (RGPD, DMA).</p>
</div>

<h2>Introduction et problématique</h2>
<p>Depuis le début des années 2000, cinq acteurs technologiques américains regroupés sous l’acronyme <strong>GAFAM</strong> — <strong>Google (Alphabet)</strong>, <strong>Apple</strong>, <strong>Facebook (Meta)</strong>, <strong>Amazon</strong> et <strong>Microsoft</strong> — structurent une part déterminante des infrastructures mondiales de l’information, de la communication, du commerce en ligne et de l’informatique en nuage (<em>cloud computing</em>). Contrairement à une entreprise industrielle classique qui vend un bien fini contre un prix unitaire, ces firmes articulent des <strong>marchés bifaces ou multifaces</strong> (<em>multi-sided markets</em>) théorisés par Rochet et Tirole (2003) : un côté du marché (souvent subventionné ou gratuit pour l’utilisateur final) attire une audience massive, tandis que l’autre côté (annonceurs, vendeurs tiers, développeurs, entreprises) finance le système.</p>
<blockquote class="academic-quote">
  <strong>Problématique :</strong> Comment les modèles économiques différenciés des GAFAM transforment-ils les données d’usage et les effets de réseau en rentes de position, et en quoi la notion de <em>capitalisme de surveillance</em> permet-elle d’en éclairer les asymétries structurelles ?
</blockquote>
<p>Pour approfondir la face cognitive et humaine de ces mécanismes, cet article s’articule directement avec nos deux autres études : <a href="/articles/economie-attention-microtravail-utilisateur-produit">l’économie de l’attention, le microtravail et l’utilisateur comme produit</a> ainsi que le débat universitaire <a href="/articles/debat-remunerer-donnees-personnelles">« Faut-il rémunérer nos données personnelles ? »</a>.</p>

<h2>1. Logiques de plateformes et effets de réseau cumulatifs</h2>
<p>Selon Shapiro et Varian (1999), l’économie de l’information se caractérise par des <strong>coûts fixes de conception élevés</strong> mais un <strong>coût marginal de reproduction et de distribution proche de zéro</strong>. Les grandes plateformes numériques amplifient cette propriété au moyen de trois mécanismes interdépendants :</p>
<ul>
  <li><strong>Effets de réseau directs :</strong> la valeur d’un service augmente avec le nombre de ses pairs (messageries WhatsApp, réseaux professionnels LinkedIn, réseaux sociaux Instagram et Facebook).</li>
  <li><strong>Effets de réseau croisés (indirects) :</strong> davantage de consommateurs sur une place de marché attirent davantage de vendeurs tiers (Amazon Marketplace) ; davantage d’utilisateurs sur un système d’exploitation mobile attirent davantage de développeurs (iOS, Android).</li>
  <li><strong>Boucle de rétroaction par les données (<em>data flywheel</em>) :</strong> plus une plateforme enregistre d’interactions, plus elle entraîne ses algorithmes de classement, de pertinence publicitaire ou de recommandation, renforçant à leur tour la rétention et les <strong>coûts de changement</strong> (<em>switching costs</em>) qui verrouillent l’utilisateur dans un écosystème.</li>
</ul>
<p>Il en résulte une dynamique concurrentielle dite de <em>winner-take-all</em> (ou <em>winner-take-most</em>) : la plateforme dominante fixe unilatéralement les règles techniques (API, conditions générales, classements algorithmiques) et capte la rente d’intermédiation.</p>

<h2>2. Analyse comparée des modèles économiques des cinq GAFAM</h2>
<p>Une erreur analytique fréquente consiste à réduire l’ensemble des GAFAM à la seule vente de publicité. En réalité, ces cinq groupes combinent de manière distincte revenus publicitaires, commissions de place de marché, vente de matériel, abonnements logiciels et services d’infrastructure <em>cloud</em>, comme le synthétise le tableau ci-dessous (basé sur leurs architectures commerciales publiquement documentées, sans extrapolation chiffrée non vérifiée).</p>

<div class="table-wrap">
<table class="academic-table">
  <thead>
    <tr>
      <th>Acteur</th>
      <th>Services phares</th>
      <th>Sources dominantes de revenus</th>
      <th>Rôle des données personnelles</th>
      <th>Levier de verrouillage (<em>lock-in</em>)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Google (Alphabet)</strong></td>
      <td>Search, YouTube, Android, Chrome, Gmail, Maps, Google Cloud</td>
      <td>Publicité d’intention et programmatique (Search, YouTube), services Cloud, Google Play</td>
      <td><strong>Central :</strong> ciblage par intention de recherche, historique de navigation, géolocalisation</td>
      <td>Intégration transversale des comptes, navigateur Chrome, Android et standard publicitaire</td>
    </tr>
    <tr>
      <td><strong>Meta</strong></td>
      <td>Facebook, Instagram, WhatsApp, Messenger</td>
      <td>Publicité ciblée dans les fils d’actualité et formats vidéo courts</td>
      <td><strong>Central :</strong> graphe social, signaux d’engagement, inférence comportementale et intérêts</td>
      <td>Effets de réseau sociaux directs (quitter implique de perdre son cercle relationnel)</td>
    </tr>
    <tr>
      <td><strong>Amazon</strong></td>
      <td>Marketplace, Prime, AWS, Amazon Advertising, Alexa</td>
      <td>Commerce &amp; commissions vendeurs, abonnements Prime, Cloud <strong>AWS</strong>, publicité sponsorisée sur le site</td>
      <td><strong>Hybride :</strong> historique d’achat, intention commerciale directe et logistique prédictive</td>
      <td>Logistique intégrée, fidélité Prime, dépendance des entreprises à AWS</td>
    </tr>
    <tr>
      <td><strong>Apple</strong></td>
      <td>iPhone, Mac, iOS, App Store, iCloud, Services</td>
      <td>Vente de matériel premium, abonnements/services, commissions App Store</td>
      <td><strong>Différenciateur de confiance :</strong> valorisation marketing de la confidentialité (ex. cadre ATT sur iOS)</td>
      <td>Écosystème intégré matériel–logiciel–services et exclusivité de l’App Store hors obligations locales</td>
    </tr>
    <tr>
      <td><strong>Microsoft</strong></td>
      <td>Windows, Microsoft 365, Azure, LinkedIn, GitHub</td>
      <td>Licences/abonnements B2B (SaaS), infrastructure Cloud <strong>Azure</strong>, publicité/recrutement LinkedIn</td>
      <td><strong>Orienté productivité / B2B :</strong> données professionnelles, télémétrie logicielle et graphes de compétences</td>
      <td>Ancrage dans les systèmes d’information d’entreprises, suites bureautiques et workflows développeurs</td>
    </tr>
  </tbody>
</table>
</div>
<p class="table-caption"><strong>Tableau 1</strong> — Comparaison structurelle des modèles économiques et stratégies de données des cinq GAFAM.</p>

<p>Cette cartographie met en lumière un contraste stratégique majeur : alors que <strong>Google</strong> et <strong>Meta</strong> dépendent structurellement de la publicité ciblée, <strong>Apple</strong> a fait du respect affiché de la vie privée un argument concurrentiel (notamment via le dispositif <em>App Tracking Transparency</em> sur iOS, qui impose un consentement explicite au suivi inter-applications, fragilisant du même coup les revenus publicitaires de tiers tout en renforçant le contrôle d’Apple sur sa propre plateforme). <strong>Amazon</strong> et <strong>Microsoft</strong>, quant à eux, s’appuient fortement sur le <em>cloud computing</em> (AWS, Azure), véritable « couche infrastructurelle » qui héberge une partie croissante de l’économie numérique mondiale — y compris des concurrents directs.</p>

<h2>3. Publicité ciblée, enchères en temps réel et monétisation des données</h2>
<p>Sur les plateformes financées par la publicité, les données personnelles ne sont généralement pas vendues sous forme de fichiers bruts nominatifs à des tiers : elles servent de <strong>carburant prédictif</strong> permettant de vendre de la précision de ciblage. La chaîne opérationnelle repose sur un écosystème automatisé d’<strong>enchères en temps réel</strong> (<em>Real-Time Bidding</em>, RTB) :</p>
<div class="flow-diagram" role="img" aria-label="Chaîne de monétisation publicitaire programmatique">
  <span class="flow-step">1. Traces d’usage<br><small>Recherches, clics, temps d’écran</small></span>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <span class="flow-step">2. Profilage<br><small>Segments &amp; inférences prédictives</small></span>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <span class="flow-step">3. Enchère RTB<br><small>Mise en concurrence d’annonceurs</small></span>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <span class="flow-step">4. Exposition ciblée<br><small>Affichage personnalisé &amp; mesure</small></span>
</div>
<p>Comme le soulignent la <a href="https://www.cnil.fr" rel="noopener noreferrer">CNIL</a> et le texte officiel du <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" rel="noopener noreferrer">RGPD</a>, cette mécanique soulève trois difficultés majeures : l’<strong>opacité</strong> des chaînes d’intermédiaires publicitaires (<em>adtech</em>), la <strong>multiplication des inférences sensibles</strong> (état émotionnel, vulnérabilités, opinions supposées déduites de signaux anodins) et l’<strong>asymétrie d’information</strong> entre l’ingénierie prédictive de la plateforme et la compréhension réelle de l’utilisateur.</p>

<h2>4. Le capitalisme de surveillance selon Shoshana Zuboff</h2>
<p>Dans son ouvrage de référence <em>The Age of Surveillance Capitalism</em> (2019), la professeure émérite de Harvard <strong>Shoshana Zuboff</strong> conceptualise un nouveau régime d’accumulation fondé sur l’extraction unilatérale de l’expérience humaine. Son raisonnement repose sur quatre étapes clés :</p>
<ol>
  <li><strong>Le surplus comportemental (<em>behavioral surplus</em>) :</strong> au-delà des données strictement nécessaires à l’amélioration d’un service (données de fonctionnement), les plateformes captent un surplus considérable de traces (frappe, pause, localisation, relations, tonalité).</li>
  <li><strong>Les moyens de modification et de prédiction :</strong> ce surplus alimente des modèles d’apprentissage automatique conçus pour anticiper les actions futures de l’individu.</li>
  <li><strong>Les marchés des comportements futurs (<em>behavioral futures markets</em>) :</strong> ces prédictions sont commercialisées auprès de clients professionnels (en premier lieu les annonceurs) cherchant à réduire l’incertitude de leurs campagnes.</li>
  <li><strong>L’asymétrie épistémique et démocratique :</strong> la logique d’accumulation pousse non seulement à <em>observer</em> les comportements, mais à les <em>orienter</em> (personnalisation, notifications, incitations) — ce qui questionne l’autonomie de décision individuelle et collective.</li>
</ol>
<p>Ce cadre théorique doit toutefois être manié avec rigueur académique : il s’applique prioritairement aux modèles financés par la publicité comportementale et l’engagement massif, et moins uniformément aux logiciels B2B payés par abonnement ou aux services publics numériques. Il offre néanmoins une grille critique indispensable pour analyser les rapports de force entre plateformes et sociétés.</p>

<h2>5. Asymétrie de pouvoir et réponses réglementaires</h2>
<p>Face à la position de « contrôleurs d’accès » (<em>gatekeepers</em>) occupée par les très grandes plateformes, les pouvoirs publics ont développé des instruments juridiques contraignants, principalement en Europe :</p>
<ul>
  <li><strong>Le RGPD (Règlement UE 2016/679) :</strong> impose une base légale explicite, le principe de minimisation des données, le droit d’accès, de rectification, d’effacement et de portabilité, ainsi qu’une gouvernance de la confidentialité dès la conception (<em>privacy by design</em>).</li>
  <li><strong>Le <em>Digital Markets Act</em> (DMA) :</strong> désigne les contrôleurs d’accès et impose des obligations d’interopérabilité, d’interdiction de certaines pratiques d’auto-préférence et d’accès plus équitable pour les entreprises tierces et les développeurs (<a href="https://digital-markets-act.ec.europa.eu/index_en" rel="noopener noreferrer">Commission européenne</a>).</li>
  <li><strong>La régulation par l’éthique et la gouvernance IA :</strong> les <a href="https://oecd.ai/en/ai-principles" rel="noopener noreferrer">Principes de l’OCDE sur l’IA</a> et la <a href="https://www.unesco.org/en/artificial-intelligence/recommendation-ethics" rel="noopener noreferrer">Recommandation de l’UNESCO</a> complètent ces cadres par des exigences de transparence, de supervision humaine et de redevabilité.</li>
</ul>

<h2>Analyse critique et conclusion</h2>
<p>L’analyse des cinq GAFAM montre que la puissance des plateformes contemporaines repose moins sur une seule technologie que sur la <strong>convergence entre infrastructures cloud, effets de réseau, algorithmes prédictifs et contrôle des règles d’accès</strong>. Si les services gratuits ou intégrés procurent des gains indéniables d’efficacité, de coordination et de diffusion des connaissances, ils introduisent aussi une dépendance structurelle et une capture asymétrique de la valeur issue des comportements humains.</p>
<p>Pour un étudiant de Master SDIA, comprendre ces modèles invite à concevoir des architectures web et IA plus sobres, transparentes et respectueuses des droits — en prolongeant cette lecture par <a href="/articles/economie-attention-microtravail-utilisateur-produit">l’étude sur l’attention et le microtravail</a> puis par <a href="/articles/debat-remunerer-donnees-personnelles">le débat sur la rémunération des données personnelles</a>.</p>
`,
      sourcesHtml: `<ul>
        <li>Zuboff, S. (2019). <em>The Age of Surveillance Capitalism</em>. PublicAffairs (éd. fr. <em>L’âge du capitalisme de surveillance</em>, Zulma, 2020).</li>
        <li>Rochet, J.-C., &amp; Tirole, J. (2003). Platform Competition in Two-Sided Markets. <em>Journal of the European Economic Association</em>, 1(4), 990–1029.</li>
        <li>Shapiro, C., &amp; Varian, H. R. (1999). <em>Information Rules: A Strategic Guide to the Network Economy</em>. Harvard Business School Press.</li>
        <li><a href="https://digital-markets-act.ec.europa.eu/index_en" rel="noopener noreferrer">Commission européenne — Digital Markets Act (DMA)</a></li>
        <li><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" rel="noopener noreferrer">Union européenne — Règlement général sur la protection des données (RGPD)</a></li>
        <li><a href="https://www.oecd.org/en/topics/digital-economy.html" rel="noopener noreferrer">OCDE — Ressources sur l’économie numérique</a></li>
      </ul>`,
    },
    {
      slug: 'economie-attention-microtravail-utilisateur-produit',
      title: 'L’économie de l’attention, le microtravail et l’utilisateur comme produit',
      excerpt:
        'De Herbert Simon à l’entraînement des modèles d’IA : comment la rareté cognitive, les algorithmes de recommandation et le travail invisible des microtravailleurs produisent la valeur des plateformes contemporaines.',
      categorySlug: 'microtravail-attention',
      dateLabel: '24 décembre 2026',
      image: images['attention-reseaux.jpg'],
      metaDescription:
        'Étude Master SDIA : Herbert Simon et la rareté de l’attention, algorithmes de recommandation, microtravail (ghost work, Casilli, Gray & Suri) et transformation de l’attention en valeur.',
      contentHtml: `
<div class="academic-box academic-box--meta">
  <p><strong>Module :</strong> Culture digitale — Sujet 5 : Économie du numérique et économie de l’attention (Master SDIA-S7, Université Moulay Ismaïl, Meknès)</p>
  <p><strong>Objectifs de l’étude :</strong> relier la théorie de la rareté cognitive (Herbert Simon) au design algorithmique de l’engagement, rendre visible la chaîne mondiale du microtravail et questionner la formule « si c’est gratuit, vous êtes le produit ».</p>
</div>

<h2>Introduction et problématique</h2>
<p>En 1971, bien avant l’avènement des smartphones et des réseaux sociaux algorithmiques, l’économiste et chercheur en intelligence artificielle <strong>Herbert A. Simon</strong> formulait un diagnostic prémonitoire : <em>« une abondance d’information crée une pauvreté d’attention »</em> (Simon, 1971). Dans un environnement numérique saturé de messages, de vidéos, d’alertes et de flux continus, la ressource réellement rare n’est plus l’accès au contenu, mais la <strong>capacité cognitive limitée des individus</strong> à sélectionner, comprendre et mémoriser une information.</p>
<p>Parallèlement, derrière la façade fluide et apparemment autonome des algorithmes et de l’intelligence artificielle, se dissimule une seconde face peu visible du capitalisme de plateforme : le <strong>microtravail</strong> (annotation d’images, transcription audio, évaluation de réponses, modération de contenus violents). Cette réalité prolonge l’analyse des <a href="/articles/modeles-economiques-gafam-capitalisme-surveillance">modèles économiques des GAFAM et du capitalisme de surveillance</a>.</p>
<blockquote class="academic-quote">
  <strong>Problématique :</strong> Comment les plateformes numériques articulent-elles la captation algorithmique de l’attention humaine et la mobilisation invisible du microtravail pour produire et optimiser leur valeur économique ?
</blockquote>

<h2>1. De Herbert Simon aux marchands d’attention</h2>
<p>Dans une économie de la connaissance, l’attention humaine constitue une grandeur finie (le temps biologique d’une journée n’est pas extensible). Comme le documente Tim Wu (2016) dans <em>The Attention Merchants</em>, la captation de l’attention à des fins publicitaires n’est pas née avec Internet — la presse de masse, la radio et la télévision commerciale en ont posé les bases — mais le numérique en a radicalement augmenté la granularité et l’automatisation.</p>
<p>Trois transformations distinguent le régime numérique contemporain :</p>
<ul>
  <li><strong>La mesure continue :</strong> temps de visionnage au dixième de seconde, vitesse de défilement, hésitations, partages, sauvegardes et retours en arrière remplacent les anciens sondages d’audience agrégés.</li>
  <li><strong>L’optimisation individualisée :</strong> deux utilisateurs ouvrant la même application au même instant ne voient plus le même fil ; la hiérarchisation s’adapte dynamiquement aux signaux passés.</li>
  <li><strong>La persistance ubiquitaire :</strong> notifications <em>push</em>, lecture automatique (<em>autoplay</em>), défilement infini (<em>infinite scroll</em>) et boucles de récompense intermittente entretiennent la sollicitation tout au long de la journée.</li>
</ul>

<h2>2. Algorithmes de recommandation et économie de l’engagement</h2>
<p>Les systèmes de recommandation reposent sur des techniques de filtrage collaboratif, de filtrage par le contenu et d’apprentissage profond qui maximisent généralement des métriques de substitution (<em>proxy metrics</em>) faciles à mesurer : taux de clic (CTR), durée de session, fréquence de retour ou volume d’interactions.</p>
<p>Or, optimiser le temps passé ne coïncide pas nécessairement avec la qualité de l’information ni avec l’intérêt à long terme de l’utilisateur. Des contenus suscitant une réaction émotionnelle forte (surprise, indignation, peur, polarisation) génèrent fréquemment davantage de clics ou de commentaires que des analyses nuancées. Cette tension illustre le décalage entre <strong>utilité économique pour la plateforme</strong> et <strong>bien-être cognitif ou démocratique</strong>.</p>
<p>Les travaux de l’<a href="https://www.who.int/europe/publications/i/item/9789289060356" rel="noopener noreferrer">OMS Europe (2024)</a> sur l’usage des médias sociaux par les adolescents rappellent toutefois la nécessité d’une approche mesurée : les effets varient selon la durée d’usage, le contexte social, l’âge et la capacité à reprendre le contrôle sur les réglages de l’interface, d’où l’importance de l’<a href="https://www.unesco.org/en/media-information-literacy" rel="noopener noreferrer">éducation aux médias et à l’information promue par l’UNESCO</a>.</p>

<h2>3. L’utilisateur comme produit : portée et limites d’une formule</h2>
<p>La formule célèbre — <em>« Si vous ne payez pas le produit, vous êtes le produit »</em> — synthétise efficacement le financement publicitaire de services gratuits. Néanmoins, d’un point de vue de Master SDIA, elle mérite une nuance analytique : l’utilisateur n’est pas directement cédé comme une marchandise. Plus exactement :</p>
<div class="flow-diagram" role="img" aria-label="Transformation de l'attention humaine en valeur économique">
  <span class="flow-step">Attention humaine<br><small>Temps &amp; interactions gratuites</small></span>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <span class="flow-step">Données &amp; signaux<br><small>Traces, goûts, comportements</small></span>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <span class="flow-step">Modèles prédictifs<br><small>Classement &amp; ciblage</small></span>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <span class="flow-step">Audience monétisée<br><small>Espaces publicitaires vendus</small></span>
</div>
<p>À cette production involontaire de valeur (par la simple utilisation du service) s’ajoute le <strong>travail numérique participatif gratuit</strong> analysé par Antonio Casilli (2019) : évaluer un produit, corriger une adresse sur une carte, répondre à un CAPTCHA, publier une critique ou signaler un contenu indésirable améliorent directement les bases de données et modèles commerciaux de la plateforme.</p>

<h2>4. Le microtravail et le travail invisible derrière l’IA</h2>
<p>Contrairement au mythe d’une intelligence artificielle entièrement « magique » ou autonome, les pipelines modernes de <em>Machine Learning</em> et d’IA générative dépendent fortement d’une main-d’œuvre humaine distribuée à l’échelle mondiale, que Mary L. Gray et Siddharth Suri (2019) nomment le <strong><em>ghost work</em></strong> (travail fantôme) et Antonio Casilli (2019) le <strong><em>digital labor</em></strong>.</p>

<div class="table-wrap">
<table class="academic-table">
  <thead>
    <tr>
      <th>Catégorie de travail numérique</th>
      <th>Tâches concrètes typiques</th>
      <th>Rôle dans la chaîne de valeur IA / plateforme</th>
      <th>Principaux enjeux socio-économiques</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Annotation &amp; étiquetage</strong></td>
      <td>Détourage d’images, classification de textes, transcription vocale</td>
      <td>Construction des jeux de données d’apprentissage supervisé</td>
      <td>Rémunération à la tâche, fragmentation du travail, absence de protection sociale</td>
    </tr>
    <tr>
      <td><strong>Alignement &amp; évaluation (ex. RLHF)</strong></td>
      <td>Comparaison et notation de réponses générées par des modèles de langage</td>
      <td>Amélioration de la pertinence, de la cohérence et de la sécurité des modèles</td>
      <td>Invisibilisation des évaluateurs et dépendance envers des plateformes de sous-traitance</td>
    </tr>
    <tr>
      <td><strong>Modération de contenus</strong></td>
      <td>Tri et retrait de contenus haineux, violents ou illicites</td>
      <td>Maintien de l’acceptabilité légale et publicitaire des réseaux sociaux</td>
      <td>Exposition psychologique intense et conditions de travail documentées comme difficiles</td>
    </tr>
    <tr>
      <td><strong>Travail gratuit de l’usager</strong></td>
      <td>Avis, hashtags, CAPTCHA, signalements, curation communautaire</td>
      <td>Enrichissement continu des données d’usage et des graphes de pertinence</td>
      <td>Absence de reconnaissance et de partage de la valeur créée</td>
    </tr>
  </tbody>
</table>
</div>
<p class="table-caption"><strong>Tableau 2</strong> — Typologie des formes de microtravail et de travail numérique invisible dans l’économie des plateformes.</p>

<p>Comme le soulignent Gray et Suri (2019) et Casilli (2019), ces activités posent un défi majeur de justice sociale et de transparence industrielle : une plateforme mondiale coordonne des travailleurs isolés, souvent situés dans des pays à bas coûts salariaux, payés à la micro-tâche sans statut salarial stabilisé ni droit collectif de négociation, alors même que la qualité des modèles d’IA dépend directement de leur rigueur.</p>

<h2>5. Vers une conception numérique respectueuse de l’attention</h2>
<p>Comprendre ces mécanismes permet aux futurs ingénieurs en Data Science et IA d’arbitrer autrement lors de la conception d’interfaces et de systèmes algorithmiques :</p>
<ul>
  <li><strong>Sobriété attentionnelle :</strong> privilégier des interfaces calmes, sans pop-ups agressifs ni lecture automatique imposée, et laisser l’utilisateur choisir un fil chronologique ou désactiver les recommandations.</li>
  <li><strong>Indicateurs de qualité au-delà du clic :</strong> évaluer un produit par la compréhension, la satisfaction déclarée et l’absence de regret d’usage plutôt que par le seul temps de rétention.</li>
  <li><strong>Responsabilité éthique envers les annotateurs :</strong> documenter l’origine des jeux de données (<em>Datasheets for Datasets</em>), vérifier les conditions de travail de la sous-traitance d’annotation et défendre la transparence des modèles.</li>
</ul>

<h2>Conclusion</h2>
<p>L’économie de l’attention et le microtravail constituent les deux faces complémentaires d’un même modèle : capter notre temps conscient d’un côté, invisibiliser le travail humain de préparation et de modération de l’autre. Cette double extraction de valeur explique pourquoi une question politique et juridique majeure s’impose aujourd’hui à l’échelle universitaire et citoyenne — question examinée dans notre troisième étude : <a href="/articles/debat-remunerer-donnees-personnelles">« Faut-il rémunérer nos données personnelles ? »</a>.</p>
`,
      sourcesHtml: `<ul>
        <li>Simon, H. A. (1971). Designing Organizations for an Information-Rich World. In M. Greenberger (dir.), <em>Computers, Communications, and the Public Interest</em> (pp. 37–72). Johns Hopkins University Press.</li>
        <li>Wu, T. (2016). <em>The Attention Merchants: The Epic Scramble to Get Inside Our Heads</em>. Knopf.</li>
        <li>Gray, M. L., &amp; Suri, S. (2019). <em>Ghost Work: How to Stop Silicon Valley from Building a New Global Underclass</em>. Houghton Mifflin Harcourt.</li>
        <li>Casilli, A. A. (2019). <em>En attendant les robots : enquête sur le travail du clic</em>. Seuil.</li>
        <li><a href="https://www.who.int/europe/publications/i/item/9789289060356" rel="noopener noreferrer">OMS Europe (2024) — Médias sociaux et adolescents</a></li>
        <li><a href="https://www.unesco.org/en/media-information-literacy" rel="noopener noreferrer">UNESCO — Éducation aux médias et à l’information</a></li>
      </ul>`,
    },
    {
      slug: 'debat-remunerer-donnees-personnelles',
      title: 'Faut-il rémunérer nos données personnelles ? Analyse critique et débat universitaire',
      excerpt:
        'Un dossier de débat structuré pour le Master SDIA : arguments POUR et CONTRE la monétisation directe des données personnelles, limites du RGPD et exploration d’une troisième voie fondée sur la gouvernance collective.',
      categorySlug: 'debat-donnees',
      dateLabel: '24 décembre 2026',
      image: images['data-science.jpg'],
      metaDescription:
        'Débat universitaire Master SDIA : « Les données personnelles doivent-elles être rémunérées ? » Arguments pour et contre, propriété des données, RGPD, consentement et gouvernance collective.',
      contentHtml: `
<div class="academic-box academic-box--meta">
  <p><strong>Activité officielle — Sujet 5 :</strong> Débat universitaire « Les données personnelles doivent-elles être rémunérées ? » (Culture digitale, Master SDIA-S7)</p>
  <p><strong>Liens avec le dossier :</strong> complète <a href="/articles/modeles-economiques-gafam-capitalisme-surveillance">l’analyse des GAFAM et du capitalisme de surveillance</a> ainsi que <a href="/articles/economie-attention-microtravail-utilisateur-produit">l’étude sur l’attention et le microtravail</a>.</p>
</div>

<h2>Introduction et problématique du débat</h2>
<p>Si nos traces numériques — recherches, déplacements, achats, interactions sociales, signaux biologiques — permettent à des entreprises mondiales de générer des profits considérables grâce à la publicité ciblée et aux modèles prédictifs, une question intuitive surgit : <strong>les utilisateurs ne devraient-ils pas être rémunérés en contrepartie ?</strong> L’idée, parfois défendue sous le nom de « dividende des données » (<em>data dividend</em>) ou de droits de propriété individuelle sur les données, séduit par sa simplicité apparente et sa promesse de justice distributive.</p>
<p>Toutefois, une analyse approfondie mobilisant l’économie des données, le droit fondamental de la vie privée (<a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" rel="noopener noreferrer">RGPD</a>) et l’éthique numérique révèle des tensions majeures entre <strong>rémunération marchande individuelle</strong> et <strong>protection inaliénable des personnes</strong>.</p>
<blockquote class="academic-quote">
  <strong>Problématique :</strong> Transformer les données personnelles en marchandise rémunérée permettrait-il réellement de rééquilibrer le partage de la valeur numérique, ou risquerait-il au contraire de légitimer la surveillance et de transformer la vie privée en privilège réservé aux plus aisés ?
</blockquote>

<h2>1. Propriété juridique et valeur économique réelle des données</h2>
<p>La valeur économique d’une donnée personnelle obéit à des lois très différentes de celles d’un bien matériel classique :</p>
<ul>
  <li><strong>Non-rivalité :</strong> une même information peut être copiée, combinée et exploitée simultanément par de multiples acteurs sans être détruite.</li>
  <li><strong>Valeur relationnelle et collective :</strong> une donnée isolée (un clic, une position GPS unique) a une valeur monétaire unitaire très faible ; sa valeur naît de l’<strong>agrégation</strong> à l’échelle de millions de profils et de sa <strong>corrélation</strong> avec d’autres sources.</li>
  <li><strong>Externalités relationnelles :</strong> céder ses propres données (carnet d’adresses, photos de groupe, gènes, habitudes de consommation) expose presque toujours des informations concernant <em>d’autres personnes</em> qui n’y ont pas consenti.</li>
</ul>
<p>Sur le plan juridique européen, le <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" rel="noopener noreferrer">RGPD</a> ne traite pas la donnée personnelle comme une propriété marchande cessible définitivement, mais comme le prolongement d’un <strong>droit fondamental à la protection de la vie privée</strong> : même si un utilisateur acceptait un paiement, le responsable de traitement resterait tenu aux principes de loyauté, de minimisation, de finalité légitime et de révocabilité du consentement.</p>

<h2>2. Confrontation argumentée : POUR vs CONTRE</h2>

<div class="debate-grid">
  <section class="debate-card debate-card--pro">
    <h3>Arguments POUR la rémunération</h3>
    <ul>
      <li><strong>Équité et partage de la valeur :</strong> la donnée est le fruit de l’activité humaine ; rémunérer les contributeurs corrige l’appropriation unilatérale par les plateformes.</li>
      <li><strong>Incitation à la transparence :</strong> attribuer un prix explicite oblige les entreprises à divulguer clairement ce qu’elles collectent et pourquoi elles le valorisent.</li>
      <li><strong>Rééquilibrage face aux modèles gratuits :</strong> l’utilisateur qui cède ses traces obtient un revenu direct (micro-paiement, réduction d’abonnement ou crédit de service).</li>
      <li><strong>Signal économique de rareté :</strong> devoir payer la donnée pourrait théoriquement freiner la collecte abusive et encourager la minimisation.</li>
    </ul>
  </section>
  <section class="debate-card debate-card--con">
    <h3>Arguments CONTRE la rémunération</h3>
    <ul>
      <li><strong>Inégalité sociale (la vie privée comme luxe) :</strong> les personnes précaires vendraient leurs données par nécessité financière, tandis que les plus aisées paieraient pour préserver leur intimité.</li>
      <li><strong>Faible valeur unitaire individuelle :</strong> en l’absence de pouvoir de négociation, un particulier recevrait une somme symbolique face à des monopoles de données.</li>
      <li><strong>Légitimation de la surveillance :</strong> le paiement risque de transformer une intrusion éthiquement contestable en transaction commerciale « normalisée ».</li>
      <li><strong>Problème du consentement et des tiers :</strong> on ne peut vendre de manière éclairée une donnée dont on ignore les inférences futures — et qui concerne souvent nos proches.</li>
    </ul>
  </section>
</div>

<div class="table-wrap">
<table class="academic-table">
  <thead>
    <tr>
      <th>Critère d’évaluation</th>
      <th>Option A : Gratuité financée par la pub (statu quo)</th>
      <th>Option B : Rémunération marchande individuelle</th>
      <th>Option C : Troisième voie (gouvernance collective)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Statut de la donnée</strong></td>
      <td>Ressource extraite tacitement via CGU</td>
      <td>Marchandise patrimoniale cessible</td>
      <td>Bien commun / droit fondamental encadré</td>
    </tr>
    <tr>
      <td><strong>Justice distributive</strong></td>
      <td>Très faible (rente concentrée)</td>
      <td>Limitée (micro-montants individuels)</td>
      <td><strong>Élevée</strong> (redistribution collective / services publics)</td>
    </tr>
    <tr>
      <td><strong>Protection de la vie privée</strong></td>
      <td>Fragile (<em>consent fatigue</em>)</td>
      <td>Asymétrique selon le revenu</td>
      <td><strong>Renforcée</strong> (délégation à des tiers de confiance)</td>
    </tr>
    <tr>
      <td><strong>Pouvoir de négociation</strong></td>
      <td>Nul pour l’utilisateur isolé</td>
      <td>Faible (contrat d’adhésion individuel)</td>
      <td><strong>Fort</strong> (négociation collective, fiducies de données)</td>
    </tr>
    <tr>
      <td><strong>Faisabilité juridique (RGPD)</strong></td>
      <td>Sous forte surveillance réglementaire</td>
      <td>Tensions majeures avec l’inaliénabilité</td>
      <td>Compatible avec la portabilité et les communs</td>
    </tr>
  </tbody>
</table>
</div>
<p class="table-caption"><strong>Tableau 3</strong> — Comparaison des trois modèles de gouvernance et de partage de la valeur des données personnelles.</p>

<h2>3. Limites du RGPD et fatigue du consentement</h2>
<p>En pratique, même dans un cadre avancé comme le RGPD, le modèle fondé sur le <strong>consentement individuel</strong> atteint ses limites : les bandeaux de cookies répétés et les politiques de confidentialité longues de plusieurs dizaines de pages engendrent une <strong>fatigue du consentement</strong> (<em>consent fatigue</em>) conduisant la majorité des usagers à cliquer sur « Tout accepter » pour accéder immédiatement au service.</p>
<p>Comme le rappelle la <a href="https://www.cnil.fr" rel="noopener noreferrer">CNIL</a>, un consentement valide doit être libre, spécifique, éclairé et univoque — et refuser doit être aussi simple qu’accepter. Cela suppose une lutte déterminée contre les interfaces trompeuses (<em>dark patterns</em>) qui orientent artificiellement le choix.</p>

<h2>4. Une troisième voie : gouvernance collective et partage équitable</h2>
<p>Pour dépasser l’impasse entre « tout gratuit opaque » et « vente individuelle inégalitaire », plusieurs chercheurs et institutions explorent une <strong>troisième voie</strong> articulée autour de quatre leviers :</p>
<ol>
  <li><strong>Fiducies et coopératives de données (<em>data trusts</em>) :</strong> des intermédiaires de confiance indépendants gèrent collectivement les droits d’accès et négocient les conditions d’usage (recherche médicale, urbanisme, services d’intérêt général) avec un pouvoir de négociation réel.</li>
  <li><strong>Portabilité effective et interopérabilité :</strong> renforcer la liberté de quitter une plateforme sans perdre ses contenus ni son réseau (en cohérence avec les objectifs du <a href="https://digital-markets-act.ec.europa.eu/index_en" rel="noopener noreferrer">DMA</a>).</li>
  <li><strong>Taxation et contribution aux communs numériques :</strong> plutôt que de verser quelques centimes par utilisateur, taxer les bénéfices tirés de l’exploitation massive des données afin de financer la recherche publique, l’éducation numérique, les infrastructures ouvertes et la protection des travailleurs.</li>
  <li><strong>Confidentialité par défaut et modèles alternatifs :</strong> encourager les services respectueux de la vie privée, les architectures locales ou fédérées, les logiciels open source et la publicité contextuelle (qui cible le contenu de la page plutôt que l’identité intime de la personne).</li>
</ol>

<h2>5. Guide d’animation du débat universitaire (Master SDIA)</h2>
<p>Dans le cadre du module <em>Culture digitale</em>, ce dossier peut être débattu en séance plénière selon une structuration simple : un groupe défend la thèse patrimoniale (« rémunérer pour rendre la valeur visible et équitable »), un second groupe défend l’approche par les droits fondamentaux (« ne pas marchandiser la vie privée »), et un troisième groupe présente la synthèse « gouvernance collective et régulation ». La question clé de synthèse peut être formulée ainsi : <em>« Quelles données méritent de rester strictement hors marché, et à quelles conditions d’intérêt général un partage collectif de valeur est-il légitime ? »</em></p>

<h2>Conclusion critique</h2>
<p>La réponse à la question <em>« Faut-il rémunérer nos données personnelles ? »</em> ne saurait être binaire. Une rémunération individuelle naïve risque de consolider la logique du capitalisme de surveillance en donnant une caution morale à l’exploitation de la vie privée des plus vulnérables. En revanche, reconnaître collectivement la valeur économique des données — par le biais de <strong>droits effectifs, de fiducies indépendantes, de concurrence loyale et de redistribution publique</strong> — constitue une piste nettement plus robuste sur les plans juridique, social et éthique.</p>
`,
      sourcesHtml: `<ul>
        <li><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" rel="noopener noreferrer">Union européenne — Règlement général sur la protection des données (RGPD, UE 2016/679)</a></li>
        <li><a href="https://www.cnil.fr" rel="noopener noreferrer">CNIL — Ressources sur le consentement, la minimisation et la protection des données</a></li>
        <li><a href="https://digital-markets-act.ec.europa.eu/index_en" rel="noopener noreferrer">Commission européenne — Digital Markets Act (DMA)</a></li>
        <li>Zuboff, S. (2019). <em>The Age of Surveillance Capitalism</em>. PublicAffairs.</li>
        <li><a href="https://www.nist.gov/privacy-framework" rel="noopener noreferrer">NIST Privacy Framework</a></li>
      </ul>`,
    },
  ];
}

export function buildSujet5Pages(images) {
  return [
    {
      slug: 'economie-numerique',
      title: 'Économie numérique et logiques de plateformes',
      excerpt:
        'Comprendre comment les infrastructures, les données et les marchés multifaces recomposent la création de valeur dans l’économie numérique contemporaine.',
      metaDescription:
        'Dossier académique Master SDIA sur l’économie numérique : marchés bifaces, effets de réseau, données et régulation des plateformes.',
      featuredImage: images['economie-numerique.jpg'],
      contentHtml: `
<p>L’<strong>économie numérique</strong> dépasse largement le simple commerce électronique : elle englobe les réseaux, les logiciels, le <em>cloud computing</em>, les places de marché, la publicité programmatique et l’ensemble des activités économiques transformées par la donnée et l’automatisation.</p>
<h2>Axes structurants du dossier</h2>
<ul>
  <li><strong>Coût marginal quasi nul et rendements croissants :</strong> la reproduction numérique facilite la croissance rapide des acteurs dotés d’infrastructures globales (Shapiro &amp; Varian, 1999).</li>
  <li><strong>Marchés multifaces :</strong> les plateformes relient plusieurs catégories d’utilisateurs et déterminent des règles asymétriques de tarification et de visibilité (Rochet &amp; Tirole, 2003).</li>
  <li><strong>Effets de réseau et verrouillage :</strong> l’accumulation d’usage et de données élève les coûts de changement et renforce la concentration de marché.</li>
  <li><strong>Régulation européenne et concurrence :</strong> le RGPD et le <em>Digital Markets Act</em> (DMA) encadrent l’usage des données et la loyauté des contrôleurs d’accès.</li>
</ul>
<h2>Articles de référence liés</h2>
<div class="inline-cards">
  <a class="inline-card" href="/articles/modeles-economiques-gafam-capitalisme-surveillance"><strong>Étude principale →</strong><span>Les modèles économiques des GAFAM et le capitalisme de surveillance</span></a>
  <a class="inline-card" href="/articles/economie-numerique-plateformes-valeur"><strong>Article complémentaire →</strong><span>Économie numérique : plateformes, données et nouvelles chaînes de valeur</span></a>
  <a class="inline-card" href="/gafam"><strong>Explorer l’axe GAFAM →</strong><span>Comparaison de Google, Meta, Amazon, Apple et Microsoft</span></a>
</div>
`,
    },
    {
      slug: 'gafam',
      title: 'GAFAM : modèles économiques et capitalisme de surveillance',
      excerpt:
        'Cartographie critique des stratégies de Google (Alphabet), Apple, Meta, Amazon et Microsoft autour de la publicité ciblée, du cloud et des données.',
      metaDescription:
        'Page dédiée aux GAFAM (Master SDIA-S7) : comparaison des modèles d’affaires, publicité ciblée, effets de réseau et capitalisme de surveillance.',
      featuredImage: images['cybersecurite.jpg'],
      contentHtml: `
<p>L’acronyme <strong>GAFAM</strong> désigne cinq géants technologiques américains dont la domination repose sur la combinaison d’écosystèmes intégrés, d’infrastructures mondiales et de mécanismes différenciés de monétisation des données.</p>
<div class="table-wrap">
<table class="academic-table">
  <thead>
    <tr>
      <th>Entreprise</th>
      <th>Pilier principal</th>
      <th>Stratégie vis-à-vis des données</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Google (Alphabet)</strong></td><td>Recherche, YouTube, Android, Cloud</td><td>Publicité d’intention et ciblage comportemental</td></tr>
    <tr><td><strong>Meta</strong></td><td>Facebook, Instagram, WhatsApp</td><td>Publicité ciblée appuyée sur le graphe social et l’engagement</td></tr>
    <tr><td><strong>Amazon</strong></td><td>Marketplace, Prime, AWS, Advertising</td><td>Données d’achat, logistique prédictive et infrastructure Cloud</td></tr>
    <tr><td><strong>Apple</strong></td><td>Matériel, iOS, App Store, Services</td><td>Différenciation par la confidentialité et contrôle de l’écosystème</td></tr>
    <tr><td><strong>Microsoft</strong></td><td>Windows, M365, Azure, LinkedIn</td><td>Abonnements B2B, Cloud d’entreprise et graphe professionnel</td></tr>
  </tbody>
</table>
</div>
<p class="table-caption">Synthèse des piliers économiques des cinq GAFAM (aucune donnée financière non vérifiée n’est présentée).</p>
<h2>Approfondir l’analyse</h2>
<div class="inline-cards">
  <a class="inline-card" href="/articles/modeles-economiques-gafam-capitalisme-surveillance"><strong>Lire l’article complet →</strong><span>Les modèles économiques des GAFAM et le capitalisme de surveillance</span></a>
  <a class="inline-card" href="/economie-attention"><strong>Axe suivant →</strong><span>Économie de l’attention et algorithmes de recommandation</span></a>
  <a class="inline-card" href="/debat-donnees"><strong>Débat associé →</strong><span>Faut-il rémunérer nos données personnelles ?</span></a>
</div>
`,
    },
    {
      slug: 'economie-attention',
      title: 'Économie de l’attention et algorithmes d’engagement',
      excerpt:
        'De la rareté cognitive décrite par Herbert Simon (1971) aux fils algorithmiques contemporains : comprendre la captation du temps humain et le design éthique.',
      metaDescription:
        'Comprendre l’économie de l’attention (Herbert Simon, Tim Wu), les algorithmes de recommandation et les moyens de préserver l’autonomie numérique.',
      featuredImage: images['attention-reseaux.jpg'],
      contentHtml: `
<p>Comme l’a formulé <strong>Herbert A. Simon (1971)</strong>, lorsque l’information devient abondante, l’attention humaine devient la ressource la plus rare. Les plateformes numériques financées par la publicité optimisent leurs interfaces et leurs algorithmes pour maximiser la durée d’exposition et les interactions.</p>
<h2>Mécanismes clés de captation attentionnelle</h2>
<ul>
  <li><strong>Défilement infini et lecture automatique :</strong> suppression des points d’arrêt naturels qui permettent de décider de quitter un flux.</li>
  <li><strong>Notifications ciblées :</strong> relance régulière de la consultation afin de réactiver la boucle d’habitude.</li>
  <li><strong>Recommandation optimisée pour l’engagement :</strong> priorisation de contenus suscitant une réaction rapide au détriment parfois de la nuance et de la fiabilité.</li>
  <li><strong>Mesure comportementale continue :</strong> transformation du temps d’écran en signaux prédictifs monétisables.</li>
</ul>
<h2>Ressources du dossier</h2>
<div class="inline-cards">
  <a class="inline-card" href="/articles/economie-attention-microtravail-utilisateur-produit"><strong>Lire l’étude approfondie →</strong><span>L’économie de l’attention, le microtravail et l’utilisateur comme produit</span></a>
  <a class="inline-card" href="/articles/economie-attention-reseaux-algorithmes"><strong>Article complémentaire →</strong><span>Réseaux sociaux, algorithmes et autonomie des usages</span></a>
  <a class="inline-card" href="/microtravail"><strong>Voir aussi →</strong><span>Le microtravail et le travail invisible derrière l’IA</span></a>
</div>
`,
    },
    {
      slug: 'microtravail',
      title: 'Microtravail, annotation des données et travail invisible',
      excerpt:
        'Explorer la face cachée de l’intelligence artificielle et des plateformes numériques : étiquetage de données, alignement de modèles et modération humaine.',
      metaDescription:
        'Microtravail et digital labor (Gray & Suri, Antonio Casilli) : annotation des données, RLHF, modération de contenus et enjeux éthiques de l’IA.',
      featuredImage: images['intelligence-artificielle.jpg'],
      contentHtml: `
<p>Derrière la promesse d’automatisation totale de l’intelligence artificielle se trouve un travail humain fragmenté, souvent invisibilisé : le <strong>microtravail</strong> (ou <em>ghost work</em> selon Gray &amp; Suri, 2019 ; <em>digital labor</em> selon Antonio Casilli, 2019). Sans ces millions de micro-tâches réalisées à travers le monde, la plupart des systèmes supervisés, des algorithmes de recommandation et des dispositifs de modération ne pourraient fonctionner de manière fiable.</p>
<h2>Les quatre formes majeures étudiées en Master SDIA</h2>
<ol>
  <li><strong>Annotation et étiquetage de données :</strong> détourage d’objets sur des images, transcription audio, catégorisation de documents pour entraîner les modèles.</li>
  <li><strong>Évaluation humaine et alignement (ex. RLHF) :</strong> notation de réponses générées par des modèles de langage afin d’en améliorer la qualité et la sécurité.</li>
  <li><strong>Modération de contenus :</strong> filtrage des propos haineux, violents ou illicites pour préserver l’acceptabilité légale et publicitaire des plateformes.</li>
  <li><strong>Travail participatif gratuit des utilisateurs :</strong> avis, signalements, CAPTCHA et création de métadonnées au quotidien.</li>
</ol>
<div class="inline-cards">
  <a class="inline-card" href="/articles/economie-attention-microtravail-utilisateur-produit"><strong>Lire l’étude complète →</strong><span>Attention, microtravail et l’utilisateur comme produit</span></a>
  <a class="inline-card" href="/debat-donnees"><strong>Ouvrir le débat →</strong><span>Faut-il rémunérer nos données personnelles ?</span></a>
</div>
`,
    },
    {
      slug: 'debat-donnees',
      title: 'Débat : les données personnelles doivent-elles être rémunérées ?',
      excerpt:
        'Synthèse universitaire du débat central du Sujet 5 : arguments POUR, arguments CONTRE, limites du consentement RGPD et exploration d’une troisième voie collective.',
      metaDescription:
        'Débat universitaire Master SDIA-S7 : rémunération des données personnelles, arguments pour et contre, RGPD, fiducies de données et gouvernance collective.',
      featuredImage: images['data-science.jpg'],
      contentHtml: `
<p>Le débat officiel du <strong>Sujet 5</strong> oppose deux visions majeures de la donnée personnelle : faut-il la reconnaître comme une ressource patrimoniale individuelle rémunérée (<em>data dividend</em>), ou la protéger comme un droit fondamental inaliénable hors marché ?</p>
<div class="debate-grid">
  <section class="debate-card debate-card--pro">
    <h3>Thèse POUR</h3>
    <p>Rémunérer les données vise à partager la valeur captée par les plateformes, à rendre explicite le coût réel des services « gratuits » et à inciter économiquement les acteurs à limiter la collecte.</p>
  </section>
  <section class="debate-card debate-card--con">
    <h3>Thèse CONTRE</h3>
    <p>La monétisation individuelle risque de faire de la vie privée un luxe réservé aux plus aisés, d’offrir une compensation minime face à des monopoles et de légitimer la surveillance de masse.</p>
  </section>
</div>
<div class="academic-box">
  <h3>Troisième voie explorée : la gouvernance collective</h3>
  <p>Plutôt que la vente individuelle isolée, la littérature économique et juridique explore des <strong>fiducies de données</strong> (<em>data trusts</em>), l’interopérabilité effective (DMA), la publicité contextuelle et la redistribution collective de la valeur via la recherche, l’éducation et les communs numériques.</p>
</div>
<div class="inline-cards">
  <a class="inline-card" href="/articles/debat-remunerer-donnees-personnelles"><strong>Lire le dossier de débat intégral →</strong><span>Arguments détaillés, tableau comparatif et guide d’animation</span></a>
  <a class="inline-card" href="/rapport"><strong>Accéder au rapport PDF (90 p.) →</strong><span>Documentation académique complète TP5 &amp; TP6</span></a>
</div>
`,
    },
  ];
}
