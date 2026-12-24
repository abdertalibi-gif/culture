</main>
<footer class="site-footer">
    <div class="wrap footer-grid">
        <div>
            <a class="brand brand--footer" href="<?php echo esc_url(home_url('/')); ?>">
                <span class="brand__mark" aria-hidden="true">CD</span>
                <span class="brand__text"><strong>Culture Digitale</strong><small>Master SDIA · Meknès</small></span>
            </a>
            <p class="footer-note">Explorer les technologies, comprendre leurs usages et développer un regard critique sur le numérique.</p>
        </div>
        <div><h2 class="footer-heading">Explorer</h2><a href="<?php echo esc_url(sdia_page_url('formations')); ?>">Formations</a><a href="<?php echo esc_url(sdia_page_url('actualites')); ?>">Actualités</a><a href="<?php echo esc_url(sdia_page_url('galerie')); ?>">Galerie</a></div>
        <div><h2 class="footer-heading">Le projet</h2><a href="<?php echo esc_url(sdia_page_url('a-propos')); ?>">À propos</a><a href="<?php echo esc_url(sdia_page_url('contact')); ?>">Contact</a><a href="<?php echo esc_url(get_privacy_policy_url()); ?>">Confidentialité</a></div>
    </div>
    <div class="wrap footer-bottom"><span>Culture Digitale SDIA</span><span>Université Moulay Ismaïl · Faculté des Sciences, Meknès</span><span>© <?php echo esc_html(wp_date('Y')); ?></span></div>
</footer>
<?php wp_footer(); ?>
</body>
</html>