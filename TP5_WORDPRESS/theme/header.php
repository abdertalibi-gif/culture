<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#contenu">Aller au contenu</a>
<header class="site-header">
    <div class="site-header__inner wrap">
        <a class="brand" href="<?php echo esc_url(home_url('/')); ?>" aria-label="Culture Digitale SDIA, accueil">
            <span class="brand__mark" aria-hidden="true">CD</span>
            <span class="brand__text"><strong>Culture Digitale</strong><small>Master SDIA · Meknès</small></span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="navigation-principale">
            <span class="nav-toggle__bars" aria-hidden="true"></span><span class="screen-reader-text">Ouvrir le menu</span>
        </button>
        <nav class="site-nav" id="navigation-principale" aria-label="Navigation principale">
            <?php wp_nav_menu(['theme_location' => 'primary', 'container' => false, 'menu_class' => 'site-nav__list', 'fallback_cb' => 'sdia_menu_fallback']); ?>
            <a class="button button--small button--outline" href="<?php echo esc_url(sdia_page_url('contact')); ?>">Nous contacter <span aria-hidden="true">↗</span></a>
        </nav>
    </div>
</header>
<main id="contenu">