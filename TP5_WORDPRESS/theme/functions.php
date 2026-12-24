<?php

function sdia_theme_setup() {
    load_theme_textdomain('culture-digitale-sdia', get_template_directory() . '/languages');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
    add_theme_support('responsive-embeds');
    add_theme_support('custom-logo', ['height' => 72, 'width' => 240, 'flex-height' => true, 'flex-width' => true]);
    register_nav_menus(['primary' => __('Navigation principale', 'culture-digitale-sdia')]);
}
add_action('after_setup_theme', 'sdia_theme_setup');

function sdia_enqueue_assets() {
    wp_enqueue_style('sdia-fonts', 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap', [], null);
    wp_enqueue_style('sdia-theme', get_stylesheet_uri(), [], '1.0.0');
    wp_enqueue_style('sdia-site', get_template_directory_uri() . '/assets/css/site.css', ['sdia-theme', 'sdia-fonts'], '1.0.0');
    wp_enqueue_script('sdia-site', get_template_directory_uri() . '/assets/js/site.js', [], '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'sdia_enqueue_assets');

function sdia_menu_fallback() {
    $pages = get_pages(['sort_column' => 'menu_order,post_title', 'post_status' => 'publish']);
    echo '<ul class="site-nav__list">';
    foreach ($pages as $page) {
        printf('<li><a href="%s">%s</a></li>', esc_url(get_permalink($page)), esc_html(get_the_title($page)));
    }
    echo '<li><a href="' . esc_url(home_url('/?s=')) . '">Recherche</a></li></ul>';
}

function sdia_excerpt_length() {
    return 24;
}
add_filter('excerpt_length', 'sdia_excerpt_length');

function sdia_page_url($slug, $fallback = '/') {
    $page = get_page_by_path($slug);
    return $page ? get_permalink($page) : home_url($fallback);
}