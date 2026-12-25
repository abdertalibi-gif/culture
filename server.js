import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  siteMeta,
  navigationItems,
  categories,
  categoriesBySlug,
  pagesBySlug,
  enrichedArticles,
  articlesBySlug,
  galleryItems,
  stripHtml,
} from './data/siteData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable('x-powered-by');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

// In-memory store for contact submissions and simple per-IP rate limiting
const contactMessages = [];
const contactRateBuckets = new Map();
const CONTACT_RATE_WINDOW_MS = 10 * 60 * 1000;
const CONTACT_RATE_MAX = 5;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.locals.siteMeta = siteMeta;
  res.locals.navigationItems = navigationItems;
  res.locals.categories = categories;
  res.locals.currentPath = req.path;
  next();
});

// Home page (replaces front-page.php) — also handles legacy /?s= query searches
app.get('/', (req, res) => {
  if (typeof req.query.s === 'string') {
    return renderSearch(req, res, req.query.s);
  }
  const homePage = pagesBySlug.get('accueil');
  res.render('front-page', {
    pageTitle: siteMeta.title,
    metaDescription: homePage.metaDescription,
    activeSlug: 'accueil',
    homePage,
    latestArticles: enrichedArticles.slice(0, 3),
  });
});

// News archive page (replaces page_for_posts -> archive.php)
app.get('/actualites', (req, res) => {
  const newsPage = pagesBySlug.get('actualites');
  res.render('archive', {
    pageTitle: `${newsPage.title} — ${siteMeta.title}`,
    metaDescription: newsPage.metaDescription,
    activeSlug: 'actualites',
    kicker: 'Le journal SDIA',
    heading: newsPage.title,
    lead: newsPage.excerpt,
    activeCategory: null,
    articles: enrichedArticles,
  });
});

// Category archive route (replaces archive.php)
app.get('/categorie/:slug', (req, res) => {
  const category = categoriesBySlug.get(req.params.slug);
  if (!category) {
    return res.status(404).render('404', {
      pageTitle: `Page introuvable — ${siteMeta.title}`,
      metaDescription: siteMeta.tagline,
      activeSlug: null,
    });
  }
  const filtered = enrichedArticles.filter((article) => article.categorySlug === category.slug);
  res.render('archive', {
    pageTitle: `${category.name} — ${siteMeta.title}`,
    metaDescription: category.description,
    activeSlug: 'actualites',
    kicker: 'Le journal SDIA',
    heading: category.name,
    lead: category.description,
    activeCategory: category,
    articles: filtered,
  });
});

// Single article route (replaces single.php)
app.get('/articles/:slug', (req, res) => {
  const article = articlesBySlug.get(req.params.slug);
  if (!article) {
    return res.status(404).render('404', {
      pageTitle: `Article introuvable — ${siteMeta.title}`,
      metaDescription: siteMeta.tagline,
      activeSlug: 'actualites',
    });
  }
  res.render('single', {
    pageTitle: `${article.title} — ${siteMeta.title}`,
    metaDescription: article.metaDescription,
    activeSlug: 'actualites',
    article,
  });
});

// Search route (replaces index.php search mode)
function renderSearch(req, res, rawQuery) {
  const query = String(rawQuery || '').trim();
  const needle = query.toLowerCase();
  const results = needle
    ? enrichedArticles.filter((article) => {
        const haystack = `${article.title} ${article.excerpt} ${article.category.name} ${stripHtml(article.contentHtml)}`.toLowerCase();
        return haystack.includes(needle);
      })
    : enrichedArticles;

  res.render('index', {
    pageTitle: `${query ? 'Résultats de recherche' : 'Journal numérique'} — ${siteMeta.title}`,
    metaDescription: siteMeta.tagline,
    activeSlug: null,
    query,
    articles: results,
  });
}

app.get('/recherche', (req, res) => {
  renderSearch(req, res, req.query.q ?? req.query.s ?? '');
});

// Contact form submission (hardened replacement for WPForms Lite)
app.post('/contact', (req, res) => {
  const page = pagesBySlug.get('contact');
  const now = Date.now();
  const clientKey = String(req.headers['x-forwarded-for'] || req.ip || 'local').split(',')[0].trim();
  const recentHits = (contactRateBuckets.get(clientKey) || []).filter((ts) => now - ts < CONTACT_RATE_WINDOW_MS);

  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim();
  const subject = String(req.body.subject || '').trim();
  const message = String(req.body.message || '').trim();
  const honeypot = String(req.body.website || '').trim();

  // Silent drop for automated bots filling the hidden honeypot field
  if (honeypot) {
    return res.render('page', {
      pageTitle: `${page.title} — ${siteMeta.title}`,
      metaDescription: page.metaDescription,
      activeSlug: 'contact',
      page,
      galleryItems: [],
      contactStatus: {
        type: 'success',
        text: 'Merci, votre demande a bien été traitée.',
      },
      formValues: { name: '', email: '', subject: '', message: '' },
    });
  }

  if (recentHits.length >= CONTACT_RATE_MAX) {
    return res.status(429).render('page', {
      pageTitle: `${page.title} — ${siteMeta.title}`,
      metaDescription: page.metaDescription,
      activeSlug: 'contact',
      page,
      galleryItems: [],
      contactStatus: {
        type: 'error',
        text: 'Trop de messages envoyés depuis cette connexion. Veuillez patienter quelques minutes avant de réessayer.',
      },
      formValues: { name, email, subject, message },
    });
  }

  const invalid =
    name.length < 2 ||
    name.length > 100 ||
    email.length > 150 ||
    !EMAIL_REGEX.test(email) ||
    subject.length < 3 ||
    subject.length > 150 ||
    message.length < 10 ||
    message.length > 2000;

  if (invalid) {
    return res.status(400).render('page', {
      pageTitle: `${page.title} — ${siteMeta.title}`,
      metaDescription: page.metaDescription,
      activeSlug: 'contact',
      page,
      galleryItems: [],
      contactStatus: {
        type: 'error',
        text: 'Veuillez renseigner les quatre champs obligatoires : nom complet (2–100 caractères), adresse e-mail valide, objet (3–150 caractères) et message (10–2 000 caractères).',
      },
      formValues: { name, email, subject, message },
    });
  }

  recentHits.push(now);
  contactRateBuckets.set(clientKey, recentHits);

  contactMessages.push({
    id: contactMessages.length + 1,
    name,
    email,
    subject,
    message,
    createdAt: new Date(now).toISOString(),
  });

  return res.render('page', {
    pageTitle: `${page.title} — ${siteMeta.title}`,
    metaDescription: page.metaDescription,
    activeSlug: 'contact',
    page,
    galleryItems: [],
    contactStatus: {
      type: 'success',
      text: 'Votre message a bien été enregistré localement pour cette session de démonstration (aucun e-mail SMTP n’est envoyé depuis cet environnement).',
    },
    formValues: { name: '', email: '', subject: '', message: '' },
  });
});

// Strict allowlist for academic report deliverables (prevents path traversal)
const REPORT_DIR = path.join(__dirname, 'RAPPORT_FINAL_TP5_TP6');
const REPORT_FILES = {
  'RAPPORT_40_PAGES_TP5_TP6.pdf': {
    mime: 'application/pdf',
    label: 'Rapport synthétique PDF (40 pages A4, TP5, TP6, Sujet 5, captures & guide)',
    format: 'PDF · 40 PAGES',
  },
  'PRESENTATION_3D_TP5_TP6.pptx': {
    mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    label: 'Présentation animée 3D (18 diapositives 16:9, transitions 3D, graphiques & notes)',
    format: 'PPTX · 3D',
  },
  'RAPPORT_FINAL_TP5_TP6.pdf': {
    mime: 'application/pdf',
    label: 'Rapport complet PDF (90 pages A4, Sujet 5 + guide de lancement TP5/TP6)',
    format: 'PDF · 90 PAGES',
  },
  'RAPPORT_FINAL_TP5_TP6.docx': {
    mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    label: 'Document Word modifiable (Times New Roman 12 pt, 90 pages)',
    format: 'DOCX',
  },
  'RAPPORT_FINAL_TP5_TP6.md': {
    mime: 'text/markdown; charset=utf-8',
    label: 'Version Markdown intégrale (~29 870 mots)',
    format: 'MD',
  },
  'TABLE_DES_MATIERES.md': {
    mime: 'text/markdown; charset=utf-8',
    label: 'Table des matières synchronisée (90 pages)',
    format: 'MD',
  },
  'BIBLIOGRAPHIE.md': {
    mime: 'text/markdown; charset=utf-8',
    label: 'Bibliographie et sources vérifiées (36 entrées)',
    format: 'MD',
  },
  'RAPPORT_VALIDATION.md': {
    mime: 'text/markdown; charset=utf-8',
    label: 'Rapport de contrôle qualité final (mis à jour 24/12/2026)',
    format: 'MD',
  },
};

app.get('/rapport', (_req, res) => {
  const deliverables = Object.entries(REPORT_FILES).map(([filename, meta]) => ({
    filename,
    ...meta,
    href: `/rapport/download/${encodeURIComponent(filename)}`,
  }));
  res.render('rapport', {
    pageTitle: `Rapports PDF (40 p. & 90 p.) & PPTX 3D — ${siteMeta.title}`,
    metaDescription: 'Téléchargement et lecture du rapport synthétique 40 pages PDF, de la présentation animée 3D PowerPoint (.pptx) et du rapport intégral 90 pages.',
    activeSlug: null,
    deliverables,
  });
});

app.get('/rapport/pdf-40', (req, res) => {
  const pdfPath = path.join(REPORT_DIR, 'RAPPORT_40_PAGES_TP5_TP6.pdf');
  const disposition = req.query.download === '1' ? 'attachment' : 'inline';
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `${disposition}; filename="RAPPORT_40_PAGES_TP5_TP6.pdf"`);
  return res.sendFile(pdfPath);
});

app.get('/rapport/pdf', (req, res) => {
  const pdfPath = path.join(REPORT_DIR, 'RAPPORT_FINAL_TP5_TP6.pdf');
  const disposition = req.query.download === '1' ? 'attachment' : 'inline';
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `${disposition}; filename="RAPPORT_FINAL_TP5_TP6.pdf"`);
  return res.sendFile(pdfPath);
});

app.get('/rapport/download/:filename', (req, res) => {
  const filename = String(req.params.filename || '');
  if (!Object.prototype.hasOwnProperty.call(REPORT_FILES, filename)) {
    return res.status(404).render('404', {
      pageTitle: `Fichier introuvable — ${siteMeta.title}`,
      metaDescription: siteMeta.tagline,
      activeSlug: null,
    });
  }
  const meta = REPORT_FILES[filename];
  const filePath = path.join(REPORT_DIR, filename);
  res.setHeader('Content-Type', meta.mime);
  return res.download(filePath, filename);
});

// Stub endpoint for unmigrated WordPress admin/API routes
app.all(['/wp-admin*', '/wp-login.php', '/wp-json/*'], (_req, res) => {
  res.status(501).json({ error: 'Not yet migrated' });
});

// Static editorial pages (replaces page.php)
app.get('/:slug', (req, res) => {
  if (req.params.slug === 'accueil') {
    return res.redirect(301, '/');
  }
  const page = pagesBySlug.get(req.params.slug);
  if (!page) {
    return res.status(404).render('404', {
      pageTitle: `Page introuvable — ${siteMeta.title}`,
      metaDescription: siteMeta.tagline,
      activeSlug: null,
    });
  }
  res.render('page', {
    pageTitle: `${page.title} — ${siteMeta.title}`,
    metaDescription: page.metaDescription,
    activeSlug: page.slug,
    page,
    galleryItems: page.hasGallery ? galleryItems : [],
    contactStatus: null,
    formValues: { name: '', email: '', subject: '', message: '' },
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Culture Digitale SDIA running at http://${HOST}:${PORT}`);
});
