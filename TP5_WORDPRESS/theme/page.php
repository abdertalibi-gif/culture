<?php get_header(); ?>
<?php while (have_posts()) : the_post(); ?>
<header class="page-hero"><div class="wrap"><div class="section-kicker">Culture Digitale SDIA</div><h1><?php the_title(); ?></h1><?php if (has_excerpt()) : ?><p class="page-hero__lead"><?php echo esc_html(get_the_excerpt()); ?></p><?php endif; ?></div></header>
<article <?php post_class('content-layout wrap'); ?>>
    <div class="content-main entry-content"><?php the_content(); wp_link_pages(); ?></div>
    <aside class="content-aside"><span class="aside-mark">SDIA</span><p>Explorer les technologies numériques avec rigueur, créativité et responsabilité.</p><a class="text-link" href="<?php echo esc_url(sdia_page_url('contact')); ?>">Nous contacter <span aria-hidden="true">→</span></a></aside>
</article>
<?php endwhile; ?>
<?php get_footer(); ?>