<?php

require_once 'C:/xampp/htdocs/wordpress/wp-load.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/media.php';
require_once ABSPATH . 'wp-admin/includes/image.php';

if (!is_dir(ABSPATH . 'wp-content/uploads')) {
    wp_mkdir_p(ABSPATH . 'wp-content/uploads');
}

function sdia_ensure_term($name, $slug, $description = '') {
    $term = get_term_by('slug', $slug, 'category');
    if ($term) {
        return (int) $term->term_id;
    }

    $created = wp_insert_term($name, 'category', [
        'slug' => $slug,
        'description' => $description,
    ]);

    if (is_wp_error($created)) {
        throw new RuntimeException($created->get_error_message());
    }

    return (int) $created['term_id'];
}

function sdia_ensure_post($type, $slug, $title, $content, $excerpt, $menu_order = 0) {
    $existing = get_page_by_path($slug, OBJECT, $type);
    $postarr = [
        'post_type' => $type,
        'post_name' => $slug,
        'post_title' => $title,
        'post_content' => $content,
        'post_excerpt' => $excerpt,
        'post_status' => 'publish',
        'menu_order' => $menu_order,
    ];

    if ($existing) {
        $postarr['ID'] = $existing->ID;
    }

    $post_id = wp_insert_post($postarr, true);
    if (is_wp_error($post_id)) {
        throw new RuntimeException($post_id->get_error_message());
    }

    return (int) $post_id;
}

function sdia_import_image($name, $title, $alt, $source_url, $parent_id = 0) {
    $existing = get_posts([
        'post_type' => 'attachment',
        'post_status' => 'inherit',
        'meta_key' => '_sdia_source_name',
        'meta_value' => $name,
        'numberposts' => 1,
    ]);
    if ($existing) {
        return (int) $existing[0]->ID;
    }

    $source_path = 'C:/Users/Abde/Desktop/wordpress/TP5_WORDPRESS/assets/images/' . $name;
    if (!is_file($source_path)) {
        throw new RuntimeException('Fichier média absent : ' . $source_path);
    }

    $temporary_path = wp_tempnam($name);
    if (!$temporary_path || !copy($source_path, $temporary_path)) {
        throw new RuntimeException('Copie temporaire impossible pour ' . $name);
    }

    $credit = 'Image Unsplash, utilisée selon la licence Unsplash : https://unsplash.com/license. '
        . 'Source du fichier : ' . $source_url;
    $file_array = [
        'name' => $name,
        'tmp_name' => $temporary_path,
        'type' => 'image/jpeg',
        'size' => filesize($temporary_path),
        'error' => 0,
    ];
    $attachment_id = media_handle_sideload($file_array, $parent_id, $credit);

    if (is_wp_error($attachment_id)) {
        @unlink($temporary_path);
        throw new RuntimeException($attachment_id->get_error_message());
    }

    wp_update_post([
        'ID' => $attachment_id,
        'post_title' => $title,
        'post_content' => $credit,
    ]);
    update_post_meta($attachment_id, '_wp_attachment_image_alt', $alt);
    update_post_meta($attachment_id, '_sdia_source_name', $name);
    update_post_meta($attachment_id, '_sdia_source_url', $source_url);
    update_post_meta($attachment_id, '_sdia_license_url', 'https://unsplash.com/license');

    return (int) $attachment_id;
}

$categories = [
    'intelligence-artificielle' => sdia_ensure_term('Intelligence artificielle', 'intelligence-artificielle', 'IA, modèles, usages et responsabilité.'),
    'economie-numerique' => sdia_ensure_term('Économie numérique', 'economie-numerique', 'Plateformes, valeur, données et transformation économique.'),
    'attention-societe' => sdia_ensure_term('Attention et société', 'attention-societe', 'Réseaux sociaux, attention, usages et citoyenneté numérique.'),
    'data-science' => sdia_ensure_term('Data Science', 'data-science', 'Données, méthodes d’analyse, qualité et gouvernance.'),
    'cybersecurite' => sdia_ensure_term('Cybersécurité', 'cybersecurite', 'Protection des systèmes, des données et des personnes.'),
    'culture-numerique' => sdia_ensure_term('Culture numérique', 'culture-numerique', 'Repères critiques pour comprendre les technologies numériques.'),
];

$image_sources = [
    'intelligence-artificielle.jpg' => 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1400&auto=format&fit=crop&q=82',
    'economie-numerique.jpg' => 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&auto=format&fit=crop&q=82',
    'attention-reseaux.jpg' => 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400&auto=format&fit=crop&q=82',
    'data-science.jpg' => 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&auto=format&fit=crop&q=82',
    'cybersecurite.jpg' => 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&auto=format&fit=crop&q=82',
    'apprentissage-numerique.jpg' => 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&auto=format&fit=crop&q=82',
];

$image_alt = [
    'intelligence-artificielle.jpg' => 'Installation visuelle autour de lettres IA et de réseaux numériques.',
    'economie-numerique.jpg' => 'La Terre observée depuis l’espace, image des échanges numériques mondiaux.',
    'attention-reseaux.jpg' => 'Une personne utilise une tablette dans un environnement de travail.',
    'data-science.jpg' => 'Ordinateur affichant du code dans un espace de travail.',
    'cybersecurite.jpg' => 'Détail d’une carte électronique et de ses composants.',
    'apprentissage-numerique.jpg' => 'Un groupe d’étudiants échange autour d’ordinateurs portables.',
];

$images = [];
foreach ($image_sources as $filename => $source_url) {
    $images[$filename] = sdia_import_image(
        $filename,
        ucfirst(str_replace(['-', '.jpg'], [' ', ''], $filename)),
        $image_alt[$filename],
        $source_url
    );
}

$home_id = sdia_ensure_post(
    'page',
    'accueil',
    'Culture Digitale SDIA',
    '<p>La culture digitale ne consiste pas seulement à maîtriser des outils. Elle invite à comprendre les systèmes, à interroger leurs effets et à participer à la conception de solutions utiles, accessibles et responsables.</p><p>À travers des parcours autour de l’intelligence artificielle, des données, du développement web et de la cybersécurité, le Master SDIA relie compétences techniques, analyse critique et enjeux de société.</p>',
    'Un espace de réflexion et d’apprentissage autour des technologies numériques et de leurs usages.',
    1
);

$about_id = sdia_ensure_post(
    'page',
    'a-propos',
    'À propos de Culture Digitale SDIA',
    <<<'HTML'
<p>Culture Digitale SDIA est un espace éditorial et pédagogique consacré aux transformations numériques. Il accompagne les étudiantes, étudiants et professionnels qui souhaitent comprendre les technologies autant que les utiliser.</p>
<h2>Notre vision</h2>
<p>Le numérique façonne les façons de communiquer, d’apprendre, de produire et de décider. Une formation avancée doit donc associer maîtrise technique, capacité d’analyse et attention aux conséquences humaines, économiques et environnementales des choix technologiques.</p>
<h2>Notre mission</h2>
<p>Nous proposons des repères accessibles pour explorer l’intelligence artificielle, la science des données, le développement web, la cybersécurité et l’économie des plateformes. Les contenus relient des notions théoriques à des situations concrètes, sans présenter une technologie comme une solution automatique à tous les problèmes.</p>
<h2>Objectifs pédagogiques</h2>
<ul><li>Décrire le fonctionnement général des outils numériques et leurs limites.</li><li>Formuler une question, choisir une méthode et interpréter les résultats avec prudence.</li><li>Concevoir des interfaces accessibles et respectueuses des personnes.</li><li>Identifier les enjeux de sécurité, de vie privée, de biais et de gouvernance.</li><li>Argumenter un choix technique à partir de besoins explicites et de sources vérifiables.</li></ul>
<h2>Public et méthode</h2>
<p>Le site s’adresse aux étudiantes et étudiants du Master SDIA, aux enseignants, ainsi qu’aux personnes curieuses des usages numériques. La démarche associe cours, veille, études de cas, expérimentation et échanges. Les ressources sont conçues pour être discutées et mises à jour lorsque les pratiques ou les connaissances évoluent.</p>
<h2>Nos valeurs</h2>
<p>Rigueur dans les sources, curiosité face aux innovations, respect des personnes, inclusion dans la conception et transparence sur les limites : ces principes guident les contenus et les activités présentés ici.</p>
HTML,
    'La vision, la mission et l’approche pédagogique du projet Culture Digitale SDIA.',
    2
);

$formations_id = sdia_ensure_post(
    'page',
    'formations',
    'Formations numériques',
    <<<'HTML'
<p>Les parcours ci-dessous structurent l’exploration des compétences numériques. Ils constituent une présentation pédagogique du site; le calendrier, le volume horaire et les modalités d’inscription doivent être confirmés auprès de l’équipe enseignante.</p>
<h2>Intelligence artificielle</h2>
<p><strong>Description :</strong> comprendre les grandes familles de systèmes d’IA, de l’apprentissage supervisé aux modèles génératifs, et analyser leurs usages dans les organisations.</p>
<p><strong>Objectifs :</strong> distinguer données, modèle et inférence; préparer une expérimentation simple; évaluer les erreurs et les biais; documenter les limites et les conditions d’un usage responsable.</p>
<p><strong>Compétences visées :</strong> lire une fiche de modèle, construire un protocole d’évaluation, expliquer les résultats à un public non spécialiste et repérer les risques liés aux données sensibles.</p>
<p><strong>Contenu :</strong> données d’entraînement, classification, réseaux neuronaux, modèles de langage, évaluation, explicabilité, gouvernance et éthique.</p>
<h2>Data Science</h2>
<p><strong>Description :</strong> transformer une question en démarche d’analyse reproductible, depuis la collecte et la préparation jusqu’à la communication des résultats.</p>
<p><strong>Objectifs :</strong> explorer un jeu de données, traiter les valeurs manquantes, choisir une représentation pertinente et distinguer corrélation et causalité.</p>
<p><strong>Compétences visées :</strong> documenter les transformations, produire des visualisations lisibles, discuter l’incertitude et rendre une analyse reproductible.</p>
<p><strong>Contenu :</strong> qualité des données, statistiques descriptives, visualisation, préparation, interprétation, confidentialité et communication.</p>
<h2>Machine Learning</h2>
<p><strong>Description :</strong> étudier comment des algorithmes apprennent des régularités à partir d’exemples et comment tester leur comportement hors des données d’entraînement.</p>
<p><strong>Objectifs :</strong> choisir une tâche et une métrique adaptées, séparer entraînement et test, comparer des modèles de référence et analyser les erreurs.</p>
<p><strong>Compétences visées :</strong> concevoir un pipeline simple, éviter les fuites de données, interpréter les compromis entre précision et rappel et documenter les conditions de validité.</p>
<p><strong>Contenu :</strong> régression, classification, validation croisée, régularisation, déséquilibre des classes, dérive et suivi des modèles.</p>
<h2>Développement Web</h2>
<p><strong>Description :</strong> construire des interfaces et des services web compréhensibles, responsives et accessibles.</p>
<p><strong>Objectifs :</strong> structurer un document avec HTML, présenter une interface avec CSS, ajouter des interactions utiles et relier le front-end à des contenus administrables.</p>
<p><strong>Compétences visées :</strong> utiliser une sémantique correcte, tester au clavier et sur plusieurs tailles d’écran, optimiser les médias et maintenir un projet versionné.</p>
<p><strong>Contenu :</strong> HTML, CSS, JavaScript, responsive design, accessibilité, formulaires, gestion de contenu et performance.</p>
<h2>Cybersécurité</h2>
<p><strong>Description :</strong> adopter une approche de réduction des risques qui protège les comptes, les équipements, les données et les services.</p>
<p><strong>Objectifs :</strong> reconnaître les menaces courantes, appliquer des mesures de protection proportionnées, organiser les sauvegardes et comprendre les premières étapes de réponse à incident.</p>
<p><strong>Compétences visées :</strong> gérer les accès, mettre à jour les composants, repérer un message de hameçonnage et établir une procédure de restauration vérifiable.</p>
<p><strong>Contenu :</strong> authentification, mises à jour, sauvegardes, sécurité web, confidentialité, gestion des incidents et sensibilisation.</p>
<h2>Culture numérique</h2>
<p><strong>Description :</strong> analyser les dimensions sociales, économiques, juridiques et environnementales des technologies numériques.</p>
<p><strong>Objectifs :</strong> comprendre les modèles des plateformes, les mécanismes de recommandation et les enjeux de l’économie de l’attention; confronter des points de vue à des sources fiables.</p>
<p><strong>Compétences visées :</strong> vérifier une information, identifier les intérêts des acteurs, argumenter une position et participer à des choix numériques éclairés.</p>
<p><strong>Contenu :</strong> économie des plateformes, médias sociaux, données personnelles, inclusion, accessibilité, sobriété numérique et citoyenneté.</p>
HTML,
    'Parcours pédagogiques en intelligence artificielle, Data Science, Machine Learning, développement web, cybersécurité et culture numérique.',
    3
);

$news_id = sdia_ensure_post(
    'page',
    'actualites',
    'Actualités & analyses',
    '<p>Analyses, ressources et repères pour mieux comprendre les technologies numériques. Les articles distinguent les faits établis, les interprétations et les questions encore ouvertes.</p>',
    'Articles et analyses autour de l’intelligence artificielle, de l’économie numérique, des données et de la cybersécurité.',
    4
);

$gallery_id = sdia_ensure_post(
    'page',
    'galerie',
    'Galerie numérique',
    '<p>Quelques images pour parcourir les univers abordés par Culture Digitale SDIA : apprentissage collaboratif, systèmes intelligents, réseaux, données et infrastructures numériques.</p>',
    'Une galerie thématique consacrée aux technologies, aux données et aux apprentissages numériques.',
    5
);

$contact_id = sdia_ensure_post(
    'page',
    'contact',
    'Contact',
    '<p>Une question sur les contenus, une proposition de ressource ou une idée de collaboration ? Utilisez le formulaire ci-dessous. Les coordonnées institutionnelles détaillées ne sont pas publiées ici tant qu’elles n’ont pas été confirmées.</p><p><strong>Localisation :</strong> Faculté des Sciences, Université Moulay Ismaïl, Meknès, Maroc.</p><p>[wpforms id=""]</p>',
    'Contacter l’équipe Culture Digitale SDIA pour une question ou une proposition de collaboration.',
    6
);

$articles = [
    [
        'slug' => 'intelligence-artificielle-transformation-societe',
        'title' => 'Intelligence artificielle : transformer les organisations sans perdre de vue l’humain',
        'excerpt' => 'De l’automatisation à l’aide à la décision, l’IA recompose les pratiques. Comprendre ses mécanismes et ses limites aide à en faire un usage responsable.',
        'category' => $categories['intelligence-artificielle'],
        'image' => 'intelligence-artificielle.jpg',
        'description' => 'Une analyse des usages de l’intelligence artificielle, de ses apports, de ses limites et des conditions d’une transformation numérique responsable.',
        'keyword' => 'intelligence artificielle, transformation numérique, responsabilité',
        'body' => <<<'HTML'
<p>L’intelligence artificielle est passée des laboratoires à des outils utilisés pour rechercher, rédiger, classer, recommander ou assister une décision. Cette diffusion ne constitue pas une transformation uniforme : les effets dépendent des données, des objectifs, des personnes concernées et de la manière dont un système est intégré au travail. Pour évaluer une promesse d’automatisation ou d’assistance, il faut donc regarder au-delà de la démonstration technique.</p>
<h2>De quoi parle-t-on quand on parle d’IA ?</h2>
<p>Le terme recouvre des approches différentes. Un système de classification attribue une catégorie à une observation; un système de recommandation ordonne des options; un modèle génératif produit un texte, une image ou du code à partir d’une consigne. Dans chaque cas, le résultat est calculé à partir d’un modèle et de données, selon un objectif défini. Il ne faut pas confondre la fluidité d’une réponse avec une compréhension humaine ou une garantie de vérité.</p>
<h3>Un exemple dans l’enseignement</h3>
<p>Un assistant peut aider à reformuler une consigne, proposer des pistes de recherche ou générer un premier exemple de code. L’étudiant doit encore vérifier les références, comprendre les choix, tester le code et être capable d’expliquer son raisonnement. L’enseignant, de son côté, doit préciser les usages acceptables et les modalités de citation. L’outil accélère certaines étapes, mais ne remplace ni l’apprentissage ni l’évaluation du travail.</p>
<h2>Quels changements dans les organisations ?</h2>
<p>L’IA peut réduire le temps consacré à des tâches répétitives, faciliter l’accès à une information ou aider à repérer des régularités dans un grand ensemble de documents. Une équipe de support peut, par exemple, classer les demandes pour les orienter plus vite; un service de maintenance peut prioriser l’examen d’équipements à partir de signaux disponibles. Ces usages exigent une mesure du bénéfice réel : qualité de service, temps gagné, erreurs introduites et charge de contrôle.</p>
<p>La transformation concerne aussi les métiers et les processus. Quand un système prend en charge une étape, les responsabilités se déplacent vers la formulation du besoin, la validation, la gestion des exceptions et la relation avec les personnes. Une mise en œuvre réussie associe les équipes dès la conception, explique les critères de décision et prévoit une voie de recours lorsque le résultat est contesté.</p>
<h2>Des limites à intégrer dès le départ</h2>
<p>Les modèles apprennent à partir d’exemples qui peuvent être incomplets, anciens ou déséquilibrés. Ils peuvent reproduire des biais, échouer sur des situations peu représentées ou produire des réponses convaincantes mais fausses. La performance observée sur un jeu de test ne prouve pas qu’un système convient à tous les publics ou à toutes les conditions d’utilisation. Les données confidentielles posent également une question de gouvernance : qui peut les saisir, où sont-elles traitées et combien de temps sont-elles conservées ?</p>
<p>Il faut aussi évaluer le coût total : infrastructure, énergie, maintenance, sécurité, formation et supervision humaine. Une solution n’est pas automatiquement plus efficace parce qu’elle utilise un modèle plus complexe. Parfois, une règle explicite, une recherche bien organisée ou une amélioration du processus répond mieux au besoin.</p>
<h2>Une méthode de déploiement responsable</h2>
<ol><li>Décrire le problème et les personnes concernées avant de choisir une technologie.</li><li>Comparer l’IA à des solutions plus simples et définir des critères de succès vérifiables.</li><li>Tester sur des cas représentatifs, documenter les erreurs et prévoir une supervision adaptée.</li><li>Informer les utilisateurs, protéger les données et clarifier les responsabilités.</li><li>Réévaluer le système après son déploiement, car les données et les usages évoluent.</li></ol>
<p>Les principes de l’OCDE sur l’IA et la recommandation de l’UNESCO sur l’éthique de l’intelligence artificielle insistent sur une approche centrée sur les droits, la transparence et la responsabilité. Ils fournissent des repères, mais leur mise en pratique demande des choix concrets adaptés à chaque contexte.</p>
<h2>Conclusion</h2>
<p>L’intelligence artificielle peut soutenir des activités utiles lorsqu’elle répond à un besoin bien défini et que ses limites sont prises au sérieux. La transformation numérique ne se résume pas à installer un outil : elle demande de revoir les processus, d’accompagner les compétences et de répartir clairement la responsabilité. La question essentielle n’est pas seulement « que peut faire le modèle ? », mais « dans quelles conditions son usage améliore-t-il réellement la situation des personnes concernées ? »</p>
HTML,
        'sources' => '<ul><li><a href="https://oecd.ai/en/ai-principles" rel="noopener">Principes de l’OCDE sur l’intelligence artificielle</a></li><li><a href="https://www.unesco.org/en/artificial-intelligence/recommendation-ethics" rel="noopener">UNESCO, Recommandation sur l’éthique de l’intelligence artificielle</a></li></ul>',
    ],
    [
        'slug' => 'economie-numerique-plateformes-valeur',
        'title' => 'Économie numérique : plateformes, données et nouvelles chaînes de valeur',
        'excerpt' => 'Les plateformes coordonnent des échanges et redessinent la création de valeur. Leur analyse suppose d’examiner les effets de réseau, les règles d’accès et la gouvernance des données.',
        'category' => $categories['economie-numerique'],
        'image' => 'economie-numerique.jpg',
        'description' => 'Comment les plateformes numériques créent de la valeur, structurent les marchés et posent des questions de concurrence et de gouvernance.',
        'keyword' => 'économie numérique, plateformes, données, création de valeur',
        'body' => <<<'HTML'
<p>L’économie numérique ne désigne pas uniquement la vente de produits sur Internet. Elle comprend des infrastructures, des logiciels, des services de données, des réseaux de paiement, des places de marché et des activités traditionnelles transformées par le numérique. La valeur se crée dans les interactions entre ces éléments : connecter des utilisateurs, réduire certains coûts de recherche, organiser une transaction ou fournir un service à distance.</p>
<h2>La plateforme comme organisatrice d’échanges</h2>
<p>Une plateforme met en relation plusieurs groupes : acheteurs et vendeurs, créateurs et publics, développeurs et utilisateurs, ou encore passagers et conducteurs. Elle fixe des règles d’accès, des mécanismes de classement, des modalités de paiement et des procédures de résolution de litige. Elle n’est donc pas un simple espace neutre. Ses choix de conception déterminent qui peut participer et dans quelles conditions.</p>
<h3>Effets de réseau et concentration</h3>
<p>La valeur d’un service peut augmenter lorsque davantage de personnes l’utilisent : plus d’acheteurs attirent plus de vendeurs, et inversement. Ces effets de réseau peuvent faciliter le démarrage d’un service, mais aussi renforcer les acteurs déjà établis. La portabilité des données, l’interopérabilité, la confiance et les coûts de changement influencent la possibilité pour les utilisateurs de choisir une alternative.</p>
<h2>Où se trouve la création de valeur ?</h2>
<p>La valeur peut provenir de la mise en relation, de l’hébergement, de la logistique, du traitement de données, de la publicité, d’un abonnement ou d’une commission sur la transaction. Un service gratuit pour une partie du public peut être financé par une autre activité. Comprendre le modèle économique consiste donc à identifier qui paie, pour quel service, quelles données sont produites et qui bénéficie des améliorations.</p>
<p>Dans le commerce, une petite entreprise peut accéder à un public plus vaste grâce à une place de marché, tout en dépendant de ses règles de classement, de ses frais et de ses outils publicitaires. Dans le logiciel, une API peut permettre à des équipes tierces de construire des services complémentaires, mais un changement d’accès ou de tarif peut modifier brutalement leur activité. Ces exemples montrent que l’efficacité de coordination s’accompagne d’une question de dépendance.</p>
<h2>Données, confiance et pouvoir de marché</h2>
<p>Les données peuvent améliorer un service lorsqu’elles sont pertinentes, protégées et utilisées conformément à une finalité explicite. Elles peuvent aussi créer un avantage cumulatif : davantage d’usage produit davantage de données, qui peuvent améliorer le service et attirer de nouveaux usages. Cet avantage n’est ni automatique ni illimité; la qualité des données, les règles de confidentialité, les coûts de calcul et la capacité d’innovation comptent également.</p>
<p>La confiance se construit par la clarté des conditions, la sécurité, la possibilité de corriger une information et l’existence d’un recours. Une organisation doit expliquer les données nécessaires, limiter leur collecte à l’objectif poursuivi et éviter de transformer une relation de service en surveillance opaque.</p>
<h2>Évaluer une plateforme sans confondre croissance et utilité</h2>
<p>Le nombre de comptes ou le volume de transactions ne suffit pas à caractériser la qualité d’un modèle. Une évaluation utile examine la valeur pour les différents groupes, l’accessibilité, la rémunération des contributeurs, les coûts de changement, les pratiques de modération, l’empreinte des infrastructures et la distribution du pouvoir de décision. Elle interroge aussi les externalités : quels coûts sont supportés par les travailleurs, les collectivités ou l’environnement ?</p>
<p>Les cadres réglementaires, comme le règlement européen sur les marchés numériques, cherchent notamment à encadrer certaines pratiques des grandes plateformes et à préserver des conditions de concurrence. Leur portée dépend des définitions, de l’application et de l’évolution des modèles techniques; ils ne remplacent pas l’analyse de chaque marché.</p>
<h2>Conclusion</h2>
<p>L’économie numérique produit de nouvelles possibilités de coordination et d’innovation, mais elle redistribue aussi les dépendances et le pouvoir. Comprendre une plateforme demande de suivre les flux de valeur, les règles d’accès, les données mobilisées et les personnes qui supportent les coûts. Cette lecture permet aux organisations, aux professionnels et aux citoyens de discuter les choix numériques avec davantage de précision.</p>
HTML,
        'sources' => '<ul><li><a href="https://www.oecd.org/en/topics/digital-economy.html" rel="noopener">OCDE, ressources sur l’économie numérique</a></li><li><a href="https://digital-markets-act.ec.europa.eu/index_en" rel="noopener">Commission européenne, règlement sur les marchés numériques (DMA)</a></li></ul>',
    ],
    [
        'slug' => 'economie-attention-reseaux-algorithmes',
        'title' => 'Économie de l’attention : réseaux sociaux, algorithmes et autonomie des usages',
        'excerpt' => 'Les services numériques organisent la visibilité des contenus et sollicitent le temps des utilisateurs. Comprendre ces mécanismes aide à préserver une relation plus choisie aux médias sociaux.',
        'category' => $categories['attention-societe'],
        'image' => 'attention-reseaux.jpg',
        'description' => 'Une lecture critique des modèles d’attention, des systèmes de recommandation et des moyens de renforcer l’autonomie numérique.',
        'keyword' => 'économie de l’attention, réseaux sociaux, algorithmes, autonomie numérique',
        'body' => <<<'HTML'
<p>Les services numériques rivalisent pour apparaître dans les moments disponibles de leurs publics. Dans un fil social, un moteur de recommandation choisit l’ordre des contenus; une notification peut inviter à revenir; une lecture automatique enchaîne les vidéos. Ces mécanismes ne déterminent pas mécaniquement les comportements, mais ils structurent l’environnement dans lequel les choix sont effectués.</p>
<h2>Comment l’attention devient un enjeu économique</h2>
<p>Lorsque le modèle d’un service dépend de la publicité ou de l’engagement, le temps passé et les interactions deviennent des signaux utiles à l’activité. Les entreprises peuvent alors optimiser la pertinence, la fréquence et le moment des contenus présentés. Cette logique favorise parfois des formats qui déclenchent une réaction rapide plutôt qu’une compréhension durable. Elle ne s’applique pas de la même façon à tous les services : les abonnements, les outils professionnels ou les services publics poursuivent d’autres objectifs.</p>
<h2>Recommandation et personnalisation</h2>
<p>Un système de recommandation compare des signaux, par exemple les contenus consultés, les abonnements ou les réactions, pour proposer un ordre ou une sélection. Cette personnalisation peut aider à découvrir des ressources pertinentes dans un grand catalogue. Elle peut aussi rendre moins visibles certains sujets, répéter des contenus proches de préférences passées ou privilégier des signaux d’engagement faciles à mesurer.</p>
<p>Les recommandations sont des décisions de conception. Les critères utilisés, la possibilité de choisir un fil chronologique, le réglage des notifications et les outils de contrôle modifient l’expérience. Il est donc utile de se demander quel objectif le classement poursuit, quels signaux il observe et comment une personne peut corriger ses préférences.</p>
<h2>Des effets qui varient selon les personnes et les contextes</h2>
<p>Les réseaux sociaux peuvent maintenir des liens, soutenir des communautés, faciliter l’expression et rendre visibles des ressources qui circulent peu dans les médias traditionnels. Ils peuvent également exposer à la désinformation, au harcèlement, à la comparaison sociale ou à une interruption répétée de l’attention. Les effets ne se résument pas à une opposition entre « bien » et « mal » : ils dépendent du contenu, de la fréquence, de l’âge, des besoins, du contexte social et des mécanismes de protection disponibles.</p>
<p>Pour étudier une situation, on peut comparer les expériences rapportées, observer les réglages disponibles et consulter des recommandations de santé publique. Les travaux de l’Organisation mondiale de la Santé sur l’usage des médias sociaux par les adolescents insistent sur l’importance du contexte et de la protection; ils ne justifient pas de généraliser un effet unique à tous les utilisateurs.</p>
<h2>Renforcer son autonomie numérique</h2>
<ul><li>Désactiver les notifications non essentielles et réserver des moments dédiés à la consultation.</li><li>Choisir les comptes suivis, diversifier les sources et vérifier l’origine d’une information avant de la partager.</li><li>Examiner les réglages de recommandation, de confidentialité et de lecture automatique.</li><li>Repérer les signes d’interruption ou de fatigue et adapter ses usages sans culpabiliser.</li><li>Pour les équipes qui conçoivent un service, tester les effets des choix d’interface et offrir des options compréhensibles.</li></ul>
<h2>Concevoir des services plus respectueux</h2>
<p>Les équipes produit peuvent aller au-delà des indicateurs de clics. La qualité d’une interaction, la compréhension, la maîtrise des notifications, la facilité de quitter un flux et la diversité des contenus sont aussi des critères d’expérience. Expliquer les recommandations, proposer des réglages accessibles et éviter les parcours trompeurs soutient une relation plus équilibrée.</p>
<h2>Conclusion</h2>
<p>L’économie de l’attention révèle une question de pouvoir de conception : qui décide de ce qui devient visible, selon quels critères et avec quels moyens de contrôle ? L’objectif n’est pas de rejeter les réseaux sociaux, mais de comprendre leur fonctionnement et de préserver une capacité de choix. Une culture numérique critique associe des pratiques personnelles réfléchies à des exigences collectives de transparence et de responsabilité.</p>
HTML,
        'sources' => '<ul><li><a href="https://www.who.int/europe/publications/i/item/9789289060356" rel="noopener">OMS Europe, rapport sur les comportements de santé des adolescents et les médias sociaux</a></li><li><a href="https://www.unesco.org/en/media-information-literacy" rel="noopener">UNESCO, éducation aux médias et à l’information</a></li></ul>',
    ],
    [
        'slug' => 'big-data-data-science-demarche-responsable',
        'title' => 'Big Data et Data Science : de la donnée à une décision mieux éclairée',
        'excerpt' => 'Une analyse de données ne vaut que par la qualité de sa question, de ses sources et de son interprétation. La méthode compte autant que le volume.',
        'category' => $categories['data-science'],
        'image' => 'data-science.jpg',
        'description' => 'Les étapes d’une démarche Data Science : question, qualité des données, analyse, interprétation, confidentialité et décision.',
        'keyword' => 'Big Data, Data Science, qualité des données, gouvernance',
        'body' => <<<'HTML'
<p>Le terme « Big Data » évoque des volumes importants, mais une grande quantité de données ne produit pas automatiquement une connaissance fiable. Une démarche de Data Science commence par une question utile, puis examine comment les données ont été produites, ce qu’elles représentent et ce qu’elles laissent de côté. La technique transforme l’information; la méthode détermine si l’interprétation est défendable.</p>
<h2>Partir d’une question, pas d’un tableau de bord</h2>
<p>Une organisation peut vouloir comprendre pourquoi certains usagers abandonnent une démarche en ligne. Avant de collecter davantage de traces, elle doit préciser le phénomène, les personnes concernées et la décision qui pourrait changer. Une question floue conduit souvent à multiplier les indicateurs sans savoir lesquels sont pertinents. Une question bien formulée permet de choisir une période d’observation, des variables et une méthode proportionnées.</p>
<h2>Qualité et provenance des données</h2>
<p>La qualité couvre la cohérence, la complétude, l’actualité et la représentativité. Un fichier peut contenir des doublons, des valeurs manquantes, des catégories ambiguës ou des erreurs de saisie. Les données historiques peuvent aussi refléter les choix d’une organisation plutôt que le phénomène étudié. Documenter la source, la date, les transformations et les exclusions facilite la reproduction et la discussion des résultats.</p>
<p>Les données ne sont pas une photographie neutre du monde. Par exemple, les demandes enregistrées dans un système de support décrivent les personnes qui ont pu accéder à ce service et choisi de l’utiliser; elles ne décrivent pas nécessairement les besoins de celles qui en sont absentes.</p>
<h2>De l’exploration à l’interprétation</h2>
<p>L’analyse exploratoire aide à repérer des distributions, des tendances et des anomalies. Des statistiques descriptives et des visualisations bien choisies rendent visibles les ordres de grandeur et les incertitudes. Elles ne prouvent pas à elles seules une causalité. Si deux variables évoluent ensemble, d’autres facteurs peuvent expliquer cette relation; un protocole adapté est nécessaire avant d’attribuer un effet à une action.</p>
<p>Un modèle prédictif estime une valeur ou une catégorie à partir de données disponibles. Il doit être évalué sur des observations distinctes de celles utilisées pour l’entraînement, avec des critères cohérents avec l’usage. Les erreurs ne sont pas équivalentes pour tous les publics : un faux positif peut imposer une vérification inutile, tandis qu’un faux négatif peut empêcher l’accès à un service. L’analyse doit discuter ces conséquences, et pas seulement un score agrégé.</p>
<h2>Vie privée et gouvernance</h2>
<p>La collecte doit avoir une finalité claire et une base légitime; les accès doivent être limités aux personnes qui en ont besoin. La minimisation, les durées de conservation, la sécurité et l’information des personnes font partie de la qualité d’un projet, pas d’une étape administrative ajoutée à la fin. Une anonymisation doit être évaluée au regard des possibilités de réidentification, surtout lorsque plusieurs sources peuvent être rapprochées.</p>
<p>Le RGPD fournit un cadre européen pour la protection des données personnelles. Le NIST Privacy Framework propose, lui, une démarche volontaire pour aider les organisations à identifier et gérer les risques liés à la vie privée. Ces références éclairent des décisions différentes et ne remplacent pas un avis juridique lorsqu’il est nécessaire.</p>
<h2>Un cycle de travail reproductible</h2>
<ol><li>Définir la question, les utilisateurs des résultats et les décisions concernées.</li><li>Inventorier les sources et vérifier leur qualité, leur provenance et leurs conditions d’usage.</li><li>Préparer les données en documentant chaque transformation.</li><li>Choisir une analyse simple avant d’augmenter la complexité; comparer avec une référence.</li><li>Présenter les limites, les incertitudes et les conséquences possibles pour les groupes concernés.</li><li>Surveiller l’usage des résultats et réviser la méthode lorsque le contexte change.</li></ol>
<h2>Conclusion</h2>
<p>La Data Science devient utile lorsqu’elle améliore une décision sans masquer ses hypothèses. La taille d’un jeu de données n’est pas un substitut à la pertinence, à la qualité ou à la responsabilité. Relier la compétence technique à la gouvernance et à l’interprétation permet de produire des analyses plus transparentes et plus utiles.</p>
HTML,
        'sources' => '<ul><li><a href="https://www.nist.gov/privacy-framework" rel="noopener">NIST Privacy Framework</a></li><li><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" rel="noopener">Règlement général sur la protection des données (RGPD), texte officiel</a></li></ul>',
    ],
    [
        'slug' => 'cybersecurite-protection-donnees-bonnes-pratiques',
        'title' => 'Cybersécurité : protéger les données par des gestes et des choix durables',
        'excerpt' => 'La sécurité numérique repose sur des mesures cohérentes : accès maîtrisés, mises à jour, sauvegardes testées et capacité à réagir lorsqu’un incident survient.',
        'category' => $categories['cybersecurite'],
        'image' => 'cybersecurite.jpg',
        'description' => 'Repères pratiques pour réduire les risques numériques, protéger les données et préparer une réponse aux incidents.',
        'keyword' => 'cybersécurité, protection des données, sauvegarde, bonnes pratiques',
        'body' => <<<'HTML'
<p>La cybersécurité vise à préserver la confidentialité, l’intégrité et la disponibilité des systèmes et des informations. Elle concerne les grandes infrastructures comme les comptes quotidiens, les sites web et les appareils personnels. Aucun outil ne supprime tous les risques; une protection utile combine des pratiques humaines, des réglages techniques, des procédures et une préparation à la reprise.</p>
<h2>Commencer par les risques concrets</h2>
<p>Un compte compromis peut exposer des échanges; un serveur non mis à jour peut devenir une porte d’entrée; une suppression accidentelle peut interrompre un service. Pour chaque situation, identifiez l’actif à protéger, la menace plausible, les conséquences et les mesures déjà en place. Cette cartographie simple aide à concentrer les efforts sur les risques les plus importants au lieu de cocher des listes sans contexte.</p>
<h2>Protéger les comptes et les accès</h2>
<p>Utilisez un mot de passe unique pour chaque service et privilégiez un gestionnaire de mots de passe. Activez l’authentification multifacteur lorsqu’elle est disponible, particulièrement pour les comptes d’administration et de messagerie. Attribuez à chaque personne les droits nécessaires à sa tâche, retirez les accès devenus inutiles et évitez de partager un compte administrateur entre plusieurs utilisateurs.</p>
<p>Les messages de hameçonnage cherchent souvent à provoquer une action urgente : ouvrir une pièce jointe, suivre un lien ou communiquer un code. Vérifiez le domaine de l’expéditeur, accédez au service par une adresse connue et confirmez une demande inhabituelle par un canal indépendant. Un message plausible n’est pas une preuve d’authenticité.</p>
<h2>Réduire les vulnérabilités des systèmes</h2>
<p>Les mises à jour corrigent parfois des failles importantes. Maintenir à jour le système, le navigateur, les extensions et les thèmes réduit l’exposition, à condition de vérifier la compatibilité et de conserver une sauvegarde avant une mise à niveau majeure. Supprimez les composants inutilisés et limitez l’accès aux interfaces d’administration. Sur un site web, une extension doit provenir d’une source reconnue et être maintenue par son éditeur.</p>
<h2>Sauvegarder et savoir restaurer</h2>
<p>Une sauvegarde est utile uniquement si elle peut être restaurée. Définissez les données à protéger, une fréquence adaptée à leur évolution, un emplacement séparé du système principal et une durée de conservation. Testez régulièrement une restauration sur un environnement distinct. Conservez plusieurs copies lorsque le niveau de risque le justifie, et protégez-les contre la suppression ou le chiffrement par un compte compromis.</p>
<h2>Préparer la réponse à incident</h2>
<p>Un plan simple indique qui prévenir, comment isoler un appareil ou un compte, où trouver les sauvegardes et comment documenter les faits. En cas d’incident, évitez les gestes qui détruisent des preuves ou propagent le problème. Réinitialisez les accès concernés depuis un appareil fiable, conservez les journaux disponibles et demandez l’aide d’une personne compétente. Les obligations de notification dépendent du contexte et de la réglementation applicable.</p>
<p>Le cadre NIST Cybersecurity Framework 2.0 organise la gestion autour de fonctions telles que gouverner, identifier, protéger, détecter, répondre et rétablir. CISA propose également des conseils pratiques de cybersécurité destinés aux organisations et au grand public. Ces ressources aident à structurer une démarche; elles ne remplacent pas une analyse adaptée au système réel.</p>
<h2>Une checklist réaliste pour un site WordPress</h2>
<ul><li>Conserver une sauvegarde récente des fichiers et de la base, et tester sa restauration.</li><li>Utiliser des comptes individuels et limiter le rôle Administrateur.</li><li>Mettre à jour WordPress, le thème et les extensions après sauvegarde et vérification.</li><li>Activer une authentification forte et protéger les accès administratifs.</li><li>Supprimer les extensions inutilisées plutôt que les laisser actives.</li><li>Surveiller les erreurs et vérifier les formulaires et liens après chaque changement.</li></ul>
<h2>Conclusion</h2>
<p>Une posture de cybersécurité se construit dans la durée. Des accès bien gérés, des systèmes maintenus, des sauvegardes restaurables et une réponse préparée réduisent les conséquences d’un incident. La sécurité n’est pas un badge affiché sur un site : c’est un ensemble de pratiques que l’on vérifie régulièrement et que l’on adapte aux risques réels.</p>
HTML,
        'sources' => '<ul><li><a href="https://www.nist.gov/cyberframework" rel="noopener">NIST Cybersecurity Framework 2.0</a></li><li><a href="https://www.cisa.gov/secure-our-world" rel="noopener">CISA, Secure Our World</a></li></ul>',
    ],
];

$article_ids = [];
foreach ($articles as $article) {
    $post_id = sdia_ensure_post('post', $article['slug'], $article['title'], $article['body'], $article['excerpt']);
    wp_set_post_categories($post_id, [$article['category']], false);
    set_post_thumbnail($post_id, $images[$article['image']]);
    update_post_meta($post_id, 'sdia_meta_description', $article['description']);
    update_post_meta($post_id, 'sdia_focus_keyword', $article['keyword']);
    update_post_meta($post_id, 'sdia_sources', $article['sources']);
    $article_ids[] = $post_id;
}

$gallery_items = [
    ['image' => 'apprentissage-numerique.jpg', 'caption' => 'Apprentissage collaboratif et partage des pratiques numériques.'],
    ['image' => 'intelligence-artificielle.jpg', 'caption' => 'Intelligence artificielle : modèles, usages et responsabilité.'],
    ['image' => 'economie-numerique.jpg', 'caption' => 'Réseaux et infrastructures qui soutiennent les échanges numériques.'],
    ['image' => 'data-science.jpg', 'caption' => 'Développement et analyse au service d’une démarche reproductible.'],
    ['image' => 'cybersecurite.jpg', 'caption' => 'Les composants techniques au cœur des systèmes numériques.'],
    ['image' => 'attention-reseaux.jpg', 'caption' => 'Usages des écrans et place des technologies dans la vie quotidienne.'],
];
$gallery_html = '<div class="wp-block-gallery has-nested-images columns-3 is-cropped">';
foreach ($gallery_items as $item) {
    $image_id = $images[$item['image']];
    $gallery_html .= '<figure class="wp-block-image"><img src="' . esc_url(wp_get_attachment_image_url($image_id, 'large')) . '" alt="' . esc_attr(get_post_meta($image_id, '_wp_attachment_image_alt', true)) . '"><figcaption>' . esc_html($item['caption']) . '</figcaption></figure>';
}
$gallery_html .= '</div><p>Crédits des images : Unsplash, licence Unsplash. Les sources directes et les textes alternatifs figurent dans la médiathèque WordPress.</p>';
wp_update_post(['ID' => $gallery_id, 'post_content' => '<p>Quelques images pour parcourir les univers abordés par Culture Digitale SDIA : apprentissage collaboratif, systèmes intelligents, réseaux, données et infrastructures numériques.</p>' . $gallery_html]);

set_post_thumbnail($home_id, $images['apprentissage-numerique.jpg']);
update_post_meta($home_id, 'sdia_meta_description', 'Culture Digitale SDIA : explorer l’intelligence artificielle, les données, le développement web et la cybersécurité avec rigueur et responsabilité.');
update_post_meta($about_id, 'sdia_meta_description', 'Découvrez la vision, la mission et l’approche pédagogique de Culture Digitale SDIA, un espace de culture numérique critique.');
update_post_meta($formations_id, 'sdia_meta_description', 'Parcours pédagogiques en IA, Data Science, Machine Learning, développement web, cybersécurité et culture numérique.');
update_post_meta($news_id, 'sdia_meta_description', 'Articles et analyses documentées sur l’IA, l’économie numérique, les réseaux sociaux, la Data Science et la cybersécurité.');
update_post_meta($gallery_id, 'sdia_meta_description', 'Galerie thématique des apprentissages, des infrastructures et des technologies numériques de Culture Digitale SDIA.');
update_post_meta($contact_id, 'sdia_meta_description', 'Contacter Culture Digitale SDIA à la Faculté des Sciences, Université Moulay Ismaïl, Meknès.');

update_option('show_on_front', 'page');
update_option('page_on_front', $home_id);
update_option('page_for_posts', $news_id);
update_option('blogdescription', 'Comprendre les technologies numériques, leurs usages et leurs enjeux de société.');

$menu = wp_get_nav_menu_object('Navigation principale SDIA');
$menu_id = $menu ? (int) $menu->term_id : wp_create_nav_menu('Navigation principale SDIA');
if (is_wp_error($menu_id)) {
    throw new RuntimeException($menu_id->get_error_message());
}

foreach ([[$home_id, 'Accueil'], [$about_id, 'À propos'], [$formations_id, 'Formations'], [$news_id, 'Actualités'], [$gallery_id, 'Galerie'], [$contact_id, 'Contact']] as [$page_id, $label]) {
    $already_added = false;
    foreach ((array) wp_get_nav_menu_items($menu_id) as $menu_item) {
        if ((int) $menu_item->object_id === $page_id && $menu_item->object === 'page') {
            $already_added = true;
            break;
        }
    }
    if (!$already_added) {
        wp_update_nav_menu_item($menu_id, 0, [
            'menu-item-title' => $label,
            'menu-item-object' => 'page',
            'menu-item-object-id' => $page_id,
            'menu-item-type' => 'post_type',
            'menu-item-status' => 'publish',
        ]);
    }
}
set_theme_mod('nav_menu_locations', ['primary' => $menu_id]);

$sample_post = get_page_by_path('bonjour-tout-le-monde', OBJECT, 'post');
if ($sample_post && $sample_post->post_status === 'publish') {
    wp_update_post(['ID' => $sample_post->ID, 'post_status' => 'draft']);
}

$account_file = 'C:/Users/Abde/Desktop/wordpress/TP5_WORDPRESS/private/comptes-test.txt';
$account_records = [
    ['login' => 'editeur_sdia', 'name' => 'Éditeur SDIA', 'email' => 'editeur@culture-digitale.example', 'role' => 'editor'],
    ['login' => 'auteur_sdia', 'name' => 'Auteur SDIA', 'email' => 'auteur@culture-digitale.example', 'role' => 'author'],
];
$account_lines = [
    'Comptes pédagogiques WordPress — domaine .example réservé aux tests; aucune adresse de courrier réelle.',
    'Ne pas publier ce fichier. Les mots de passe sont générés localement pour les vérifications de rôles.',
];

foreach ($account_records as $record) {
    $user = get_user_by('login', $record['login']);
    if (!$user) {
        $password = wp_generate_password(28, true, true);
        $user_id = wp_insert_user([
            'user_login' => $record['login'],
            'user_pass' => $password,
            'user_email' => $record['email'],
            'display_name' => $record['name'],
            'role' => $record['role'],
        ]);
        if (is_wp_error($user_id)) {
            throw new RuntimeException($user_id->get_error_message());
        }
        $account_lines[] = $record['login'] . ' | ' . $record['role'] . ' | ' . $record['email'] . ' | ' . $password;
    } else {
        $user->set_role($record['role']);
        $account_lines[] = $record['login'] . ' | ' . $record['role'] . ' | ' . $record['email'] . ' | mot de passe conservé';
    }
}
file_put_contents($account_file, implode(PHP_EOL, $account_lines) . PHP_EOL, LOCK_EX);

echo 'Pages publiées : Accueil, À propos, Formations, Actualités, Galerie, Contact.' . PHP_EOL;
echo 'Articles publiés : ' . count($article_ids) . PHP_EOL;
echo 'Catégories thématiques : ' . count($categories) . PHP_EOL;
echo 'Images importées dans la médiathèque : ' . count($images) . PHP_EOL;
echo 'Menu principal : ' . count((array) wp_get_nav_menu_items($menu_id)) . ' entrées.' . PHP_EOL;
echo 'Accueil configuré : page #' . $home_id . '; actualités : page #' . $news_id . PHP_EOL;
echo 'Comptes test créés ou confirmés; identifiants enregistrés dans le dossier privé.' . PHP_EOL;