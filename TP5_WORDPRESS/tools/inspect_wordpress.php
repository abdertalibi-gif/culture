<?php

require_once 'C:/xampp/htdocs/wordpress/wp-load.php';

echo 'WordPress ' . get_bloginfo('version') . PHP_EOL;
echo 'Theme active: ' . get_option('stylesheet') . PHP_EOL;
echo 'Themes:' . PHP_EOL;
foreach (wp_get_themes() as $slug => $theme) {
    echo $slug . ' | ' . $theme->get('Name') . ' | ' . $theme->get('Version') . PHP_EOL;
}

echo 'Roles: ' . implode(', ', array_keys(wp_roles()->roles)) . PHP_EOL;
echo 'Plugins actifs: ' . implode(', ', (array) get_option('active_plugins', [])) . PHP_EOL;
echo 'Contenus:' . PHP_EOL;
foreach (get_posts([
    'post_type' => ['page', 'post'],
    'post_status' => ['publish', 'draft', 'private'],
    'numberposts' => -1,
]) as $item) {
    echo $item->post_type . ' | ' . $item->post_status . ' | ' . $item->ID . ' | ' . $item->post_title . PHP_EOL;
}