<?php get_header(); ?>
<header class="page-hero"><div class="wrap"><div class="section-kicker">Culture Digitale SDIA</div><h1><?php echo is_search() ? 'Résultats de recherche' : 'Journal numérique'; ?></h1></div></header>
<section class="wrap archive-section">
<?php if (is_search()) : ?><p class="search-summary">Recherche pour : <strong><?php echo esc_html(get_search_query()); ?></strong></p><?php endif; ?>
<?php get_search_form(); ?>
<div class="article-grid">
<?php if (have_posts()) : while (have_posts()) : the_post(); ?>
<article class="article-card"><a class="article-card__image" href="<?php the_permalink(); ?>"><?php if (has_post_thumbnail()) { the_post_thumbnail('large', ['alt' => esc_attr(get_the_title())]); } else { echo '<span class="image-placeholder" aria-hidden="true">CD</span>'; } ?></a><div class="article-card__body"><div class="article-meta"><?php the_category(' · '); ?></div><h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2><p><?php echo esc_html(get_the_excerpt()); ?></p><a class="text-link" href="<?php the_permalink(); ?>">Lire l’article <span aria-hidden="true">→</span></a></div></article>
<?php endwhile; the_posts_pagination(); else : ?><p>Aucun contenu trouvé. Essayez une nouvelle recherche.</p><?php endif; ?>
</div></section>
<?php get_footer(); ?>