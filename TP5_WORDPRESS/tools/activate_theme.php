<?php

require_once 'C:/xampp/htdocs/wordpress/wp-load.php';

$theme = wp_get_theme('culture-digitale-sdia');
if (!$theme->exists()) {
    throw new RuntimeException('WordPress ne reconnaît pas le thème culture-digitale-sdia.');
}

$errors = $theme->errors();
if (is_wp_error($errors)) {
    throw new RuntimeException($errors->get_error_message());
}

switch_theme($theme->get_stylesheet());
flush_rewrite_rules(false);

if (get_option('stylesheet') !== 'culture-digitale-sdia') {
    throw new RuntimeException('Le changement de thème n’a pas été confirmé par WordPress.');
}

echo 'Thème actif : ' . $theme->get('Name') . ' (' . $theme->get('Version') . ')' . PHP_EOL;
