<?php get_header(); ?>
<?php while (have_posts()) : the_post(); ?>
<section class="hero">
    <div class="hero__grid wrap">
        <div class="hero__copy">
            <p class="eyebrow"><span class="eyebrow__dot"></span> Comprendre · Expérimenter · Transmettre</p>
            <h1>Le numérique se comprend. <span>Il se construit.</span></h1>
            <p class="hero__lead">Un espace de réflexion et d’apprentissage autour de l’intelligence artificielle, des données et des technologies qui transforment nos sociétés.</p>
            <div class="hero__actions"><a class="button" href="<?php echo esc_url(sdia_page_url('formations')); ?>">Découvrir les formations <span aria-hidden="true">→</span></a><a class="text-link" href="<?php echo esc_url(sdia_page_url('a-propos')); ?>">Notre démarche <span aria-hidden="true">↗</span></a></div>
            <div class="hero__meta"><span>Master SDIA</span><span>Culture digitale</span><span>Meknès, Maroc</span></div>
        </div>
        <div class="hero-art" aria-label="Illustration abstraite des réseaux numériques">
            <?php if (has_post_thumbnail()) : the_post_thumbnail('large', ['class' => 'hero-art__image', 'alt' => '']); else : ?>
                <div class="hero-art__fallback" aria-hidden="true"><span class="orbit orbit--one"></span><span class="orbit orbit--two"></span><span class="orbit orbit--three"></span><span class="core">SDIA</span><i class="node node--one"></i><i class="node node--two"></i><i class="node node--three"></i></div>
            <?php endif; ?>
            <div class="hero-art__caption"><span class="pulse"></span> Technologie · Société · Créativité</div>
        </div>
    </div>
    <div class="hero__base wrap"><span>Une culture numérique pour agir avec discernement</span><span class="hero__scroll">Explorer <span aria-hidden="true">↓</span></span></div>
</section>
<section class="intro-section section-pad wrap">
    <div class="section-kicker">01 / La démarche</div>
    <div class="intro-grid"><h2>Relier les savoirs aux enjeux du monde numérique.</h2><div class="intro-copy"><?php the_content(); ?><a class="text-link" href="<?php echo esc_url(sdia_page_url('a-propos')); ?>">En savoir plus sur le projet <span aria-hidden="true">→</span></a></div></div>
</section>
<section class="domains section-pad">
    <div class="wrap"><div class="section-top"><div><div class="section-kicker">02 / Domaines d’exploration</div><h2>Des technologies, des usages, des questions.</h2></div><p>Une approche transversale pour apprendre à concevoir, évaluer et utiliser les outils numériques de façon responsable.</p></div>
        <div class="domain-grid">
            <a class="domain-item" href="<?php echo esc_url(sdia_page_url('formations')); ?>"><span class="domain-index">01</span><span class="domain-symbol" aria-hidden="true">✳</span><h3>Intelligence artificielle</h3><p>Modèles, usages et responsabilité dans les systèmes intelligents.</p><span class="domain-arrow" aria-hidden="true">↗</span></a>
            <a class="domain-item" href="<?php echo esc_url(sdia_page_url('formations')); ?>"><span class="domain-index">02</span><span class="domain-symbol" aria-hidden="true">▦</span><h3>Data Science</h3><p>De la donnée à l’analyse, puis de l’analyse à la décision.</p><span class="domain-arrow" aria-hidden="true">↗</span></a>
            <a class="domain-item" href="<?php echo esc_url(sdia_page_url('formations')); ?>"><span class="domain-index">03</span><span class="domain-symbol" aria-hidden="true">⌘</span><h3>Développement web</h3><p>Créer des expériences accessibles, utiles et durables.</p><span class="domain-arrow" aria-hidden="true">↗</span></a>
            <a class="domain-item" href="<?php echo esc_url(sdia_page_url('formations')); ?>"><span class="domain-index">04</span><span class="domain-symbol" aria-hidden="true">◇</span><h3>Cybersécurité</h3><p>Protéger les systèmes, les données et les personnes.</p><span class="domain-arrow" aria-hidden="true">↗</span></a>
        </div>
    </div>
</section>
<section class="learning-section section-pad wrap">
    <div class="learning-panel"><div><div class="section-kicker">03 / Apprendre en pratique</div><h2>Des compétences pour comprendre et faire.</h2><p>Des parcours structurés associent fondamentaux, expérimentation et réflexion critique. Chaque sujet est replacé dans son contexte social, économique et éthique.</p><a class="button button--light" href="<?php echo esc_url(sdia_page_url('formations')); ?>">Voir les parcours <span aria-hidden="true">→</span></a></div><div class="learning-art" aria-hidden="true"><span class="learning-art__ring"></span><span class="learning-art__ring learning-art__ring--two"></span><span class="learning-art__label">SDIA<br>×<br>DIGITAL</span></div></div>
</section>
<section class="latest section-pad wrap">
    <div class="section-top"><div><div class="section-kicker">04 / Idées & actualités</div><h2>Prendre le temps de comprendre.</h2></div><a class="text-link" href="<?php echo esc_url(sdia_page_url('actualites')); ?>">Tous les articles <span aria-hidden="true">→</span></a></div>
    <div class="article-grid">
        <?php $latest = new WP_Query(['post_type' => 'post', 'post_status' => 'publish', 'posts_per_page' => 3, 'ignore_sticky_posts' => true]); ?>
        <?php if ($latest->have_posts()) : while ($latest->have_posts()) : $latest->the_post(); ?>
            <article class="article-card"><a class="article-card__image" href="<?php the_permalink(); ?>"><?php if (has_post_thumbnail()) { the_post_thumbnail('large', ['alt' => esc_attr(get_the_title())]); } else { echo '<span class="image-placeholder" aria-hidden="true">CD</span>'; } ?></a><div class="article-card__body"><div class="article-meta"><?php the_category(' · '); ?><span><?php echo esc_html(get_the_date('j F Y')); ?></span></div><h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3><p><?php echo esc_html(get_the_excerpt()); ?></p><a class="text-link" href="<?php the_permalink(); ?>">Lire l’article <span aria-hidden="true">→</span></a></div></article>
        <?php endwhile; wp_reset_postdata(); else : ?><p>Les prochains articles sont en préparation.</p><?php endif; ?>
    </div>
</section>
<section class="closing-cta"><div class="wrap closing-cta__inner"><div><div class="section-kicker">Une question, une idée, un projet ?</div><h2>La conversation commence ici.</h2></div><a class="button button--light" href="<?php echo esc_url(sdia_page_url('contact')); ?>">Entrer en contact <span aria-hidden="true">↗</span></a></div></section>
<?php endwhile; ?>
<?php get_footer(); ?>