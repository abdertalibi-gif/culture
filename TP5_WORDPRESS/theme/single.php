<?php get_header(); ?>
<?php while (have_posts()) : the_post(); ?>
<article <?php post_class('single-article'); ?>>
    <header class="single-hero"><div class="wrap single-hero__inner"><div class="article-meta"><?php the_category(' · '); ?><span><?php echo esc_html(get_the_date('j F Y')); ?></span><span><?php echo esc_html(max(1, (int) ceil(str_word_count(wp_strip_all_tags(get_the_content())) / 220))); ?> min de lecture</span></div><h1><?php the_title(); ?></h1><?php if (has_excerpt()) : ?><p class="single-hero__lead"><?php echo esc_html(get_the_excerpt()); ?></p><?php endif; ?></div></header>
    <?php if (has_post_thumbnail()) : ?><div class="single-cover wrap"><?php the_post_thumbnail('full', ['alt' => esc_attr(get_the_title())]); ?></div><?php endif; ?>
    <div class="content-layout wrap"><div class="content-main entry-content"><?php the_content(); ?><div class="article-sources"><h2>Pour aller plus loin</h2><?php $sources = get_post_meta(get_the_ID(), 'sdia_sources', true); if ($sources) { echo wp_kses_post($sources); } else { echo '<p>Les références sont intégrées dans le corps de l’article.</p>'; } ?></div></div><aside class="content-aside"><span class="aside-mark">À retenir</span><p><?php echo esc_html(get_the_excerpt()); ?></p><a class="text-link" href="<?php echo esc_url(sdia_page_url('actualites')); ?>">Tous les articles <span aria-hidden="true">→</span></a></aside></div>
</article>
<?php endwhile; ?>
<?php get_footer(); ?>