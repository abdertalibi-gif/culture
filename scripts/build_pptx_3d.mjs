import fs from 'node:fs';
import path from 'node:path';
import PptxGenJS from 'pptxgenjs';
import JSZip from 'jszip';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'RAPPORT_FINAL_TP5_TP6');
const OUT_PPTX = path.join(OUT_DIR, 'PRESENTATION_3D_TP5_TP6.pptx');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Palette (matching Culture Digitale SDIA & 3D renders)
const PAL = {
  navyDeep: '0B1626',
  navy: '13243B',
  navyCard: '162944',
  navyLine: '2A4366',
  blue: '286CF0',
  cyan: '38BDF8',
  emerald: '10B981',
  amber: 'F59E0B',
  red: 'EF4444',
  purple: '6366F1',
  ice: 'F4F7FB',
  white: 'FFFFFF',
  slate: '334155',
  muted: '64748B',
  border: 'CBD6E2',
  textLight: 'CBD5E1',
};

const ASSETS = {
  hero3d: path.join(ROOT, 'src/assets/images/hero_3d_cover_1798208811194.jpg'),
  wp3d: path.join(ROOT, 'src/assets/images/wordpress_3d_stack_1798208809712.jpg'),
  ps3d: path.join(ROOT, 'src/assets/images/prestashop_3d_commerce_1798208810855.jpg'),
  att3d: path.join(ROOT, 'src/assets/images/attention_3d_economy_1798208811854.jpg'),
  cap01: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/01_accueil.png'),
  cap02: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/02_tableau_de_bord.png'),
  cap03: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/03_pages_wordpress.png'),
  cap04: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/04_edition_page.png'),
  cap11: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/11_utilisateurs.png'),
  cap12: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/12_apparence.png'),
  cap13: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/13_accueil_mobile.png'),
  cap14: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/14_menu_mobile.png'),
};

function hasFile(p) {
  try { return fs.existsSync(p); } catch { return false; }
}

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in (16:9)
pptx.author = 'Master SDIA-S7 — Université Moulay Ismaïl, Meknès';
pptx.company = 'Faculté des Sciences de Meknès';
pptx.subject = 'Culture Digitale — TP5 WordPress, TP6 PrestaShop & Sujet 5';
pptx.title = 'Culture Digitale SDIA — Présentation 3D (TP5, TP6 & Sujet 5)';

// Per-slide 3D transition metadata (strictly valid Office 2010+ p14 transitions!)
const SLIDE_TRANSITIONS = [];

function addSlide({ transition, dur = 950, notes = '', dark = false }) {
  const s = pptx.addSlide();
  s.background = { color: dark ? PAL.navyDeep : PAL.ice };
  if (notes) s.addNotes(notes);
  SLIDE_TRANSITIONS.push({ transition, dur });
  return s;
}

function addChrome(s, kicker, title, slideNum, dark = false) {
  // Top accent bar
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.08, fill: { color: PAL.blue }, line: { type: 'none' } });
  // Kicker
  s.addText(kicker.toUpperCase(), {
    x: 0.65, y: 0.32, w: 10.5, h: 0.28,
    fontFace: 'Calibri', fontSize: 10.5, bold: true, color: dark ? PAL.cyan : PAL.blue, charSpacing: 1.5,
  });
  // Slide Title
  s.addText(title, {
    x: 0.65, y: 0.56, w: 11.8, h: 0.58,
    fontFace: 'Calibri', fontSize: 27, bold: true, color: dark ? PAL.white : PAL.navy,
  });
  // Underline bar
  s.addShape(pptx.ShapeType.rect, { x: 0.65, y: 1.18, w: 1.1, h: 0.06, fill: { color: PAL.blue }, line: { type: 'none' } });

  // Footer
  s.addShape(pptx.ShapeType.rect, {
    x: 0.65, y: 6.95, w: 12.03, h: 0.012, fill: { color: dark ? PAL.navyLine : PAL.border }, line: { type: 'none' },
  });
  s.addText('Culture Digitale SDIA  ·  Master SDIA-S7  ·  Université Moulay Ismaïl, Meknès  ·  AU 2026–2027', {
    x: 0.65, y: 7.03, w: 10.2, h: 0.28, fontFace: 'Calibri', fontSize: 9, color: dark ? '94A3B8' : PAL.muted,
  });
  s.addText(`${String(slideNum).padStart(2, '0')} / 18`, {
    x: 11.6, y: 7.03, w: 1.08, h: 0.28, fontFace: 'Calibri', fontSize: 9.5, bold: true, color: dark ? PAL.cyan : PAL.blue, align: 'right',
  });
}

function addCard3D(s, x, y, w, h, { accent = PAL.blue, dark = false } = {}) {
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.08,
    fill: { color: dark ? PAL.navyCard : PAL.white },
    line: { color: dark ? PAL.navyLine : PAL.border, width: 1 },
    shadow: { type: 'outer', color: '000000', opacity: dark ? 0.42 : 0.14, blur: 10, offset: 4, angle: 90 },
  });
  if (accent) {
    s.addShape(pptx.ShapeType.rect, { x: x + 0.06, y: y, w: w - 0.12, h: 0.07, fill: { color: accent }, line: { type: 'none' } });
  }
}

function addBadge(s, x, y, w, h, label, bg, fg = PAL.white) {
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.08, fill: { color: bg }, line: { type: 'none' },
  });
  s.addText(label, {
    x, y, w, h, fontFace: 'Calibri', fontSize: 9.5, bold: true, color: fg, align: 'center', valign: 'middle',
  });
}

// ===========================================================================
// SLIDE 1 — COUVERTURE 3D
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:prism', attrs: 'dir="r"' },
    dur: 1100,
    dark: true,
    notes: 'Bienvenue à la soutenance du module Culture Digitale (Master SDIA-S7, Faculté des Sciences de Meknès). Cette présentation synthétise TP5 WordPress, TP6 PrestaShop, le dossier Sujet 5 et le portail web migré Node.js/Express.',
  });
  if (hasFile(ASSETS.hero3d)) {
    s.addImage({ path: ASSETS.hero3d, x: 0, y: 0, w: 13.333, h: 7.5, sizing: { type: 'cover', w: 13.333, h: 7.5 } });
  }
  // Left readability veil
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 7.6, h: 7.5, fill: { color: PAL.navyDeep, transparency: 22 }, line: { type: 'none' } });
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.12, h: 7.5, fill: { color: PAL.blue }, line: { type: 'none' } });

  addBadge(s, 0.72, 1.05, 3.65, 0.36, 'MASTER SDIA-S7  ·  UMI MEKNÈS  ·  2026–2027', PAL.blue, PAL.white);

  s.addText('Culture Digitale\nTP5, TP6 & Sujet 5', {
    x: 0.72, y: 1.65, w: 6.7, h: 1.9,
    fontFace: 'Calibri', fontSize: 44, bold: true, color: PAL.white, lineSpacingMultiple: 1.05,
  });
  s.addShape(pptx.ShapeType.rect, { x: 0.72, y: 3.72, w: 1.6, h: 0.08, fill: { color: PAL.cyan }, line: { type: 'none' } });

  s.addText('Conception, audit factuel et analyse comparative\nde deux plateformes CMS open source', {
    x: 0.72, y: 4.02, w: 6.6, h: 0.95,
    fontFace: 'Calibri', fontSize: 19, color: PAL.textLight, lineSpacingMultiple: 1.25,
  });
  s.addText('WordPress (Culture Digitale SDIA)  ·  PrestaShop (SDIA Tech Store)\nÉconomie numérique, GAFAM & économie de l’attention', {
    x: 0.72, y: 5.18, w: 6.6, h: 0.75,
    fontFace: 'Calibri', fontSize: 13.5, color: PAL.cyan, lineSpacingMultiple: 1.35,
  });

  // 3 mini status pills
  addBadge(s, 0.72, 6.28, 1.95, 0.38, 'PORTAIL NODE · PASS', PAL.emerald, PAL.white);
  addBadge(s, 2.82, 6.28, 1.95, 0.38, 'TP5 WP · PARTIAL', PAL.amber, PAL.navyDeep);
  addBadge(s, 4.92, 6.28, 1.95, 0.38, 'TP6 PS · BLOCKED', PAL.red, PAL.white);
}

// ===========================================================================
// SLIDE 2 — SOMMAIRE EXÉCUTIF (4 PILIERS 3D)
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:gallery', attrs: 'dir="r"' },
    dur: 950,
    dark: false,
    notes: 'Plan structuré en 4 grands piliers : TP5 WordPress, TP6 PrestaShop, étude comparative & Sujet 5, puis portail migré Node.js et feuille de route.',
  });
  addChrome(s, 'Navigation', 'Sommaire exécutif — Quatre piliers complémentaires', 2);

  const pillars = [
    { num: '01', title: 'TP5 WordPress', sub: 'Culture Digitale SDIA', desc: 'Architecture PHP/MariaDB (tp5wp_), XAMPP, RBAC, 12 captures PNG réelles auditées.', badge: 'PARTIAL', bc: PAL.amber, bfg: PAL.navyDeep, ac: PAL.blue },
    { num: '02', title: 'TP6 PrestaShop', sub: 'SDIA Tech Store', desc: 'Architecture hybride Symfony, matrice PHP 8.3 (PS 9.0), catalogue 10 produits, calcul corrigé.', badge: 'BLOCKED', bc: PAL.red, bfg: PAL.white, ac: PAL.amber },
    { num: '03', title: 'Comparatif & Sujet 5', sub: 'Économie de l’attention', desc: 'WordPress vs WooCommerce vs PrestaShop, GAFAM, capitalisme de surveillance & débat données.', badge: 'PASS', bc: PAL.emerald, bfg: PAL.white, ac: PAL.purple },
    { num: '04', title: 'Portail & Guides', sub: 'Node.js / Express / EJS', desc: '10 pages actives, 8 articles, /contact durci, centre de téléchargement PDF/DOCX/PPTX.', badge: 'PASS', bc: PAL.emerald, bfg: PAL.white, ac: PAL.cyan },
  ];

  const cw = 2.82;
  const gap = 0.25;
  pillars.forEach((p, i) => {
    const x = 0.65 + i * (cw + gap);
    addCard3D(s, x, 1.85, cw, 4.45, { accent: p.ac });
    s.addText(p.num, { x: x + 0.25, y: 2.15, w: 1.5, h: 0.7, fontFace: 'Calibri', fontSize: 38, bold: true, color: p.ac });
    s.addText(p.title, { x: x + 0.25, y: 3.0, w: cw - 0.5, h: 0.45, fontFace: 'Calibri', fontSize: 19, bold: true, color: PAL.navy });
    s.addText(p.sub, { x: x + 0.25, y: 3.45, w: cw - 0.5, h: 0.3, fontFace: 'Calibri', fontSize: 11.5, bold: true, color: p.ac });
    s.addText(p.desc, { x: x + 0.25, y: 3.92, w: cw - 0.5, h: 1.4, fontFace: 'Calibri', fontSize: 12.5, color: PAL.slate, lineSpacingMultiple: 1.3 });
    addBadge(s, x + 0.25, 5.65, 1.35, 0.34, p.badge, p.bc, p.bfg);
  });
}

// ===========================================================================
// SLIDE 3 — PROBLÉMATIQUE & MÉTHODOLOGIE D'AUDIT
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:doors', attrs: 'orient="horz"' },
    dur: 950,
    dark: false,
    notes: 'Notre fil conducteur repose sur la rigueur scientifique : vérifier chaque artefact binaire, signaler les contradictions et éviter tout résultat fictif.',
  });
  addChrome(s, 'Cadrage scientifique', 'Problématique & Protocole d’audit factuel', 3);

  addCard3D(s, 0.65, 1.55, 12.03, 1.4, { accent: PAL.blue });
  s.addText('PROBLÉMATIQUE DIRECTRICE', { x: 0.95, y: 1.72, w: 11.4, h: 0.28, fontFace: 'Calibri', fontSize: 10, bold: true, color: PAL.blue });
  s.addText('Comment deux CMS open source complémentaires — WordPress (éditorial) et PrestaShop (e-commerce) — concilient-ils accessibilité technique, sécurité applicative, rigueur architecturale et éthique de l’attention ?', {
    x: 0.95, y: 2.02, w: 11.4, h: 0.78, fontFace: 'Calibri', fontSize: 16.5, bold: true, color: PAL.navy, lineSpacingMultiple: 1.25,
  });

  const kpis = [
    ['12 / 14', 'Captures PNG TP5', 'Vérifiées binaire', PAL.blue],
    ['0 / 19', 'Captures TP6', 'PHP absent Linux', PAL.red],
    ['40 p.', 'Rapport PDF synth.', 'Exactement 40 pages', PAL.emerald],
    ['36', 'Sources vérifiées', 'Académiques & offic.', PAL.purple],
  ];
  kpis.forEach(([val, lbl, sub, col], i) => {
    const x = 0.65 + i * 3.06;
    addCard3D(s, x, 3.25, 2.85, 1.5, { accent: col });
    s.addText(val, { x: x + 0.22, y: 3.45, w: 2.4, h: 0.62, fontFace: 'Calibri', fontSize: 30, bold: true, color: PAL.navy });
    s.addText(lbl, { x: x + 0.22, y: 4.08, w: 2.4, h: 0.28, fontFace: 'Calibri', fontSize: 12, bold: true, color: col });
    s.addText(sub, { x: x + 0.22, y: 4.36, w: 2.4, h: 0.25, fontFace: 'Calibri', fontSize: 10.5, color: PAL.muted });
  });

  const steps = [
    ['1. Inspection réelle', 'Lecture des fiches, journaux, scripts et dépendances sans hypothèse optimiste.'],
    ['2. Contrôle binaire', 'Dimensions PNG, poids, intégrité ZIP/OpenXML et calcul arithmétique des commandes.'],
    ['3. Transparence & sécurité', 'Distinction PASS / PARTIAL / BLOCKED et masquage systématique des mots de passe.'],
  ];
  steps.forEach(([t, d], i) => {
    const x = 0.65 + i * 4.11;
    addCard3D(s, x, 5.1, 3.81, 1.48, { accent: PAL.navy });
    s.addText(t, { x: x + 0.22, y: 5.32, w: 3.37, h: 0.36, fontFace: 'Calibri', fontSize: 14, bold: true, color: PAL.navy });
    s.addText(d, { x: x + 0.22, y: 5.72, w: 3.37, h: 0.68, fontFace: 'Calibri', fontSize: 11.5, color: PAL.slate, lineSpacingMultiple: 1.25 });
  });
}

// ===========================================================================
// SLIDE 4 — TP5 WORDPRESS OUVERTURE 3D
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:flip', attrs: 'dir="r"' },
    dur: 950,
    dark: true,
    notes: 'Partie II : TP5 WordPress. Nous présentons l’architecture modulaire du site Culture Digitale SDIA installé sous XAMPP.',
  });
  addChrome(s, 'Partie II  ·  Travaux Pratiques TP5', 'WordPress : Culture Digitale SDIA', 4, true);

  if (hasFile(ASSETS.wp3d)) {
    s.addImage({ path: ASSETS.wp3d, x: 5.85, y: 1.42, w: 6.95, h: 4.95, sizing: { type: 'contain', w: 6.95, h: 4.95 } });
  }
  addCard3D(s, 0.65, 1.68, 4.95, 1.25, { accent: PAL.blue, dark: true });
  s.addText('WordPress 7.2 · Stack XAMPP', { x: 0.92, y: 1.88, w: 4.4, h: 0.35, fontFace: 'Calibri', fontSize: 16, bold: true, color: PAL.white });
  s.addText('Apache 2.4.71  ·  PHP 8.3.37\nMariaDB 10.11.19  ·  Préfixe tp5wp_', { x: 0.92, y: 2.26, w: 4.4, h: 0.55, fontFace: 'Calibri', fontSize: 12.5, color: PAL.cyan, lineSpacingMultiple: 1.25 });

  addCard3D(s, 0.65, 3.16, 4.95, 1.35, { accent: PAL.cyan, dark: true });
  s.addText('Constat vérifié (18/12/2026)', { x: 0.92, y: 3.36, w: 4.4, h: 0.35, fontFace: 'Calibri', fontSize: 15, bold: true, color: PAL.white });
  s.addText('• Front & wp-admin HTTP 200\n• Indexation bloquée (blog_public=0)\n• 12 captures PNG valides présentes', { x: 0.92, y: 3.72, w: 4.4, h: 0.72, fontFace: 'Calibri', fontSize: 12, color: PAL.textLight, lineSpacingMultiple: 1.25 });

  addCard3D(s, 0.65, 4.74, 4.95, 1.45, { accent: PAL.amber, dark: true });
  s.addText('Reste à finaliser (PARTIAL)', { x: 0.92, y: 4.94, w: 4.4, h: 0.35, fontFace: 'Calibri', fontSize: 15, bold: true, color: PAL.amber });
  s.addText('• Basculer sur Twenty Twenty-Four\n• Installer WPForms Lite & Wordfence\n• Créer les rôles Éditeur & Auteur', { x: 0.92, y: 5.3, w: 4.4, h: 0.75, fontFace: 'Calibri', fontSize: 12, color: PAL.textLight, lineSpacingMultiple: 1.25 });
}

// ===========================================================================
// SLIDE 5 — TP5 ARCHITECTURE & BASE tp5wp_
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:conveyor', attrs: 'dir="l"' },
    dur: 950,
    dark: false,
    notes: 'Cycle de requête WordPress en 5 étapes et isolation des tables MariaDB grâce au préfixe tp5wp_.',
  });
  addChrome(s, 'TP5 · Architecture', 'Cycle de requête HTTP & modèle relationnel tp5wp_', 5);

  const flow = [
    ['1. Client', 'GET /articles/...', PAL.navy],
    ['2. Apache', '.htaccess rewrite', PAL.blue],
    ['3. Bootstrap', 'wp-config & $wpdb', PAL.cyan],
    ['4. Hooks', 'Actions & Filtres', PAL.purple],
    ['5. Rendu FSE', 'Blocs Gutenberg', PAL.emerald],
  ];
  flow.forEach(([t, d, c], i) => {
    const x = 0.65 + i * 2.46;
    addCard3D(s, x, 1.6, 2.2, 1.25, { accent: c });
    s.addText(t, { x: x + 0.14, y: 1.85, w: 1.92, h: 0.38, fontFace: 'Calibri', fontSize: 15, bold: true, color: PAL.navy, align: 'center' });
    s.addText(d, { x: x + 0.14, y: 2.28, w: 1.92, h: 0.35, fontFace: 'Calibri', fontSize: 11.5, color: PAL.muted, align: 'center' });
    if (i < 4) {
      s.addText('▸', { x: x + 2.2, y: 1.98, w: 0.26, h: 0.45, fontFace: 'Calibri', fontSize: 20, bold: true, color: PAL.blue, align: 'center' });
    }
  });

  // Table of key tables
  s.addTable([
    [
      { text: 'Table MariaDB', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
      { text: 'Rôle principal', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
      { text: 'Observation architecturale', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
    ],
    ['tp5wp_posts', 'Articles, pages, révisions, médias, gabarits FSE', 'Cœur éditorial unifié via post_type'],
    ['tp5wp_postmeta', 'Champs personnalisés & métadonnées SEO', 'Modèle EAV flexible mais coûteux à grande échelle'],
    ['tp5wp_users / _usermeta', 'Comptes, mots de passe hachés, capacités RBAC', 'Un seul compte admin_sdia constaté'],
    ['tp5wp_terms / _taxonomy', 'Catégories hiérarchiques & étiquettes', 'Relie 6 thématiques + Sujet 5'],
    ['tp5wp_options', 'Réglages globaux, thème actif, permaliens', 'blog_public = 0 (noindex local actif)'],
  ], {
    x: 0.65, y: 3.3, w: 12.03, h: 3.05,
    fontFace: 'Calibri', fontSize: 12, color: PAL.slate,
    border: { type: 'solid', color: PAL.border, pt: 0.6 },
    colW: [3.2, 4.7, 4.13],
    fill: { color: PAL.white },
    valign: 'middle',
    margin: 0.1,
  });
}

// ===========================================================================
// SLIDE 6 — TP5 CAPTURES RÉELLES (ADMIN)
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:ferris', attrs: 'dir="r"' },
    dur: 950,
    dark: false,
    notes: 'Trois captures d’écran authentiques extraites de WordPress 7.2 local : tableau de bord, liste des pages et éditeur Gutenberg.',
  });
  addChrome(s, 'TP5 · Preuves visuelles (1/2)', 'Interfaces réelles du Back-Office WordPress', 6);

  const shots = [
    [ASSETS.cap02, '02 · Tableau de bord wp-admin', 'Accès admin_sdia vérifié (1100 × 700 px)'],
    [ASSETS.cap03, '03 · Gestion des pages', '2 pages de démarrage observées'],
    [ASSETS.cap04, '04 · Éditeur de blocs Gutenberg', 'Structuration sémantique par blocs'],
  ];
  shots.forEach(([img, ttl, sub], i) => {
    const x = 0.65 + i * 4.11;
    addCard3D(s, x, 1.65, 3.81, 4.85, { accent: i === 1 ? PAL.cyan : PAL.blue });
    if (hasFile(img)) {
      s.addImage({ path: img, x: x + 0.18, y: 1.92, w: 3.45, h: 3.3, sizing: { type: 'contain', w: 3.45, h: 3.3 } });
    }
    s.addText(ttl, { x: x + 0.2, y: 5.45, w: 3.4, h: 0.36, fontFace: 'Calibri', fontSize: 13.5, bold: true, color: PAL.navy });
    s.addText(sub, { x: x + 0.2, y: 5.83, w: 3.4, h: 0.42, fontFace: 'Calibri', fontSize: 11, color: PAL.muted });
  });
}

// ===========================================================================
// SLIDE 7 — TP5 RBAC, APPARENCE & MOBILE
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:switch', attrs: 'dir="r"' },
    dur: 950,
    dark: false,
    notes: 'Preuves visuelles des utilisateurs, de l’apparence et du rendu responsive mobile du prototype de thème.',
  });
  addChrome(s, 'TP5 · Preuves visuelles (2/2)', 'Utilisateurs (RBAC), thème actif & rendu mobile', 7);

  // Left: Users & Appearance
  addCard3D(s, 0.65, 1.55, 6.2, 2.4, { accent: PAL.blue });
  if (hasFile(ASSETS.cap11)) {
    s.addImage({ path: ASSETS.cap11, x: 0.82, y: 1.72, w: 3.35, h: 2.08, sizing: { type: 'contain', w: 3.35, h: 2.08 } });
  }
  s.addText('11 · Utilisateurs (RBAC)', { x: 4.3, y: 1.95, w: 2.4, h: 0.35, fontFace: 'Calibri', fontSize: 13.5, bold: true, color: PAL.navy });
  s.addText('1 compte Administrateur présent.\n\nRôles cibles à ajouter :\n• Éditeur (pages & articles)\n• Auteur (ses articles)', { x: 4.3, y: 2.34, w: 2.4, h: 1.4, fontFace: 'Calibri', fontSize: 10.8, color: PAL.slate, lineSpacingMultiple: 1.2 });

  addCard3D(s, 0.65, 4.18, 6.2, 2.4, { accent: PAL.amber });
  if (hasFile(ASSETS.cap12)) {
    s.addImage({ path: ASSETS.cap12, x: 0.82, y: 4.35, w: 3.35, h: 2.08, sizing: { type: 'contain', w: 3.35, h: 2.08 } });
  }
  s.addText('12 · Apparence / Thèmes', { x: 4.3, y: 4.58, w: 2.4, h: 0.35, fontFace: 'Calibri', fontSize: 13.5, bold: true, color: PAL.navy });
  s.addText('Thème actif constaté : ipsum.\n\nBascule recommandée :\n• Twenty Twenty-Four (FSE)\n• Permaliens /%postname%/', { x: 4.3, y: 4.98, w: 2.4, h: 1.4, fontFace: 'Calibri', fontSize: 10.8, color: PAL.slate, lineSpacingMultiple: 1.2 });

  // Right: Mobile screenshots
  addCard3D(s, 7.15, 1.55, 5.53, 5.03, { accent: PAL.emerald });
  s.addText('13 & 14 · Rendu responsive mobile', { x: 7.42, y: 1.78, w: 5.0, h: 0.36, fontFace: 'Calibri', fontSize: 14, bold: true, color: PAL.navy });
  if (hasFile(ASSETS.cap13)) {
    s.addImage({ path: ASSETS.cap13, x: 7.48, y: 2.28, w: 2.35, h: 3.85, sizing: { type: 'contain', w: 2.35, h: 3.85 } });
  }
  if (hasFile(ASSETS.cap14)) {
    s.addImage({ path: ASSETS.cap14, x: 10.02, y: 2.28, w: 2.35, h: 3.85, sizing: { type: 'contain', w: 2.35, h: 3.85 } });
  }
  s.addText('Accueil mobile  ·  Menu tiroir accessible', { x: 7.42, y: 6.2, w: 5.0, h: 0.28, fontFace: 'Calibri', fontSize: 10.5, color: PAL.muted, align: 'center' });
}

// ===========================================================================
// SLIDE 8 — TP6 PRESTASHOP OUVERTURE 3D
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:vortex', attrs: '' },
    dur: 1050,
    dark: true,
    notes: 'Partie III : TP6 PrestaShop (SDIA Tech Store). Transparence totale : le statut est BLOCKED car PHP/Apache/MariaDB ne sont pas disponibles dans ce conteneur Linux.',
  });
  addChrome(s, 'Partie III  ·  Travaux Pratiques TP6', 'PrestaShop : SDIA Tech Store', 8, true);

  if (hasFile(ASSETS.ps3d)) {
    s.addImage({ path: ASSETS.ps3d, x: 5.75, y: 1.48, w: 7.05, h: 4.95, sizing: { type: 'contain', w: 7.05, h: 4.95 } });
  }

  addBadge(s, 0.65, 1.65, 2.35, 0.38, 'STATUT : BLOCKED', PAL.red, PAL.white);

  addCard3D(s, 0.65, 2.28, 4.85, 1.35, { accent: PAL.red, dark: true });
  s.addText('Constat factuel honnête', { x: 0.92, y: 2.48, w: 4.3, h: 0.34, fontFace: 'Calibri', fontSize: 15, bold: true, color: PAL.white });
  s.addText('• Non installé (0 produit, 0 client)\n• 0 / 19 captures disponibles\n• Contradictions antérieures corrigées', { x: 0.92, y: 2.86, w: 4.3, h: 0.68, fontFace: 'Calibri', fontSize: 12, color: PAL.textLight, lineSpacingMultiple: 1.25 });

  addCard3D(s, 0.65, 3.88, 4.85, 1.25, { accent: PAL.amber, dark: true });
  s.addText('Alerte PHP 8.3.37', { x: 0.92, y: 4.08, w: 4.3, h: 0.34, fontFace: 'Calibri', fontSize: 15, bold: true, color: PAL.amber });
  s.addText('PrestaShop 8.0–8.2 s’arrête à PHP 8.1.\nSolution : PrestaShop 9.0 ou Docker PHP 8.1.', { x: 0.92, y: 4.44, w: 4.3, h: 0.56, fontFace: 'Calibri', fontSize: 11.8, color: PAL.textLight, lineSpacingMultiple: 1.25 });

  addCard3D(s, 0.65, 5.36, 4.85, 1.12, { accent: PAL.emerald, dark: true });
  s.addText('Spécifications prêtes', { x: 0.92, y: 5.54, w: 4.3, h: 0.32, fontFace: 'Calibri', fontSize: 14.5, bold: true, color: PAL.emerald });
  s.addText('6 catégories · 10 produits · MAD · TVA 20 %', { x: 0.92, y: 5.9, w: 4.3, h: 0.36, fontFace: 'Calibri', fontSize: 12, color: PAL.textLight });
}

// ===========================================================================
// SLIDE 9 — TP6 ARCHITECTURE SYMFONY & MATRICE PHP
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:honeycomb', attrs: '' },
    dur: 1000,
    dark: false,
    notes: 'PrestaShop migre vers Symfony/CQRS/Doctrine. La compatibilité PHP est le point critique avant toute installation sous XAMPP Windows.',
  });
  addChrome(s, 'TP6 · Architecture & Prérequis', 'Architecture hybride Symfony & compatibilité PHP', 9);

  // Left: Architecture layers
  const layers = [
    ['Présentation', 'Smarty (FO Classic)  |  Twig (BO Symfony)', PAL.navy],
    ['Cœur moderne Symfony', 'DI Container · CQRS Bus · Doctrine ORM', PAL.blue],
    ['Noyau historique Legacy', 'ObjectModel · Hooks · Dispatcher', PAL.amber],
    ['Base MariaDB (InnoDB)', 'Transactions ACID · préfixe ps_* · utf8mb4', PAL.emerald],
  ];
  layers.forEach(([t, d, c], i) => {
    addCard3D(s, 0.65, 1.68 + i * 1.18, 5.75, 0.98, { accent: c });
    s.addText(t, { x: 0.92, y: 1.84 + i * 1.18, w: 5.2, h: 0.32, fontFace: 'Calibri', fontSize: 14.5, bold: true, color: PAL.navy });
    s.addText(d, { x: 0.92, y: 2.18 + i * 1.18, w: 5.2, h: 0.32, fontFace: 'Calibri', fontSize: 11.5, color: PAL.muted });
  });

  // Right: PHP Compatibility Matrix
  addCard3D(s, 6.75, 1.68, 5.93, 4.54, { accent: PAL.blue });
  s.addText('Matrice officielle PHP / PrestaShop', { x: 7.05, y: 1.92, w: 5.3, h: 0.38, fontFace: 'Calibri', fontSize: 16, bold: true, color: PAL.navy });
  s.addTable([
    [
      { text: 'Version PS', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
      { text: 'PHP supporté', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
      { text: 'vs PHP 8.3.37', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
    ],
    ['PS 8.0 / 8.1', '7.2.5 – 8.1', { text: 'INCOMPATIBLE', options: { bold: true, color: PAL.red } }],
    ['PS 8.2', '7.2.5 – 8.1', { text: 'INCOMPATIBLE', options: { bold: true, color: PAL.red } }],
    ['PS 9.0', '8.1 – 8.4', { text: 'COMPATIBLE ✓', options: { bold: true, color: PAL.emerald } }],
  ], {
    x: 7.05, y: 2.48, w: 5.33, h: 1.85,
    fontFace: 'Calibri', fontSize: 12, color: PAL.slate,
    border: { type: 'solid', color: PAL.border, pt: 0.6 },
    colW: [1.6, 1.75, 1.98],
    valign: 'middle',
    align: 'center',
  });

  s.addText('Directives php.ini critiques :', { x: 7.05, y: 4.55, w: 5.3, h: 0.3, fontFace: 'Calibri', fontSize: 12.5, bold: true, color: PAL.navy });
  s.addText('• memory_limit = 512M  ·  max_execution_time = 300\n• Extensions : curl, fileinfo, gd, intl, mbstring, zip, pdo_mysql\n• Post-install : supprimer /install/ & renommer /admin/', {
    x: 7.05, y: 4.88, w: 5.33, h: 1.05, fontFace: 'Calibri', fontSize: 11.5, color: PAL.slate, lineSpacingMultiple: 1.35,
  });
}

// ===========================================================================
// SLIDE 10 — TP6 CATALOGUE & COMMANDES CORRIGÉES
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:prism', attrs: 'dir="l"' },
    dur: 950,
    dark: false,
    notes: 'Spécifications du catalogue SDIA Tech Store et correction arithmétique vérifiée de la commande Fatima : 1 258,20 MAD hors frais de port.',
  });
  addChrome(s, 'TP6 · Données cibles', 'Catalogue SDIA Tech Store & correction des commandes', 10);

  s.addTable([
    [
      { text: 'Produit phare', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
      { text: 'Catégorie', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
      { text: 'Prix (MAD)', options: { bold: true, color: PAL.white, fill: { color: PAL.navy }, align: 'right' } },
    ],
    ['PC Portable Dev Pro 14"', 'Ordinateurs', '8 499,00'],
    ['PC Data Science 16"', 'Ordinateurs', '12 990,00'],
    ['Clavier Mechanic Pro (3 coul.)', 'Accessoires', '699,00'],
    ['Écran IPS 27" QHD', 'Moniteurs', '2 990,00'],
    ['Casque Studio ANC', 'Audio', '1 190,00'],
    ['SSD Externe 1 To NVMe', 'Stockage', '890,00'],
  ], {
    x: 0.65, y: 1.62, w: 6.55, h: 3.45,
    fontFace: 'Calibri', fontSize: 12, color: PAL.slate,
    border: { type: 'solid', color: PAL.border, pt: 0.6 },
    colW: [3.2, 1.85, 1.5],
    valign: 'middle',
    margin: 0.08,
  });

  // Right side: Corrected order math!
  addCard3D(s, 7.55, 1.62, 5.13, 2.22, { accent: PAL.emerald });
  s.addText('CORRECTION ARITHMÉTIQUE VÉRIFIÉE', { x: 7.82, y: 1.82, w: 4.6, h: 0.28, fontFace: 'Calibri', fontSize: 9.5, bold: true, color: PAL.emerald });
  s.addText('Commande 1 — Fatima (Étudiants −10 %)', { x: 7.82, y: 2.1, w: 4.6, h: 0.34, fontFace: 'Calibri', fontSize: 13.5, bold: true, color: PAL.navy });
  s.addText('2 × 699,00 MAD = 1 398,00 MAD\nRemise groupe (−10 %) = −139,80 MAD', { x: 7.82, y: 2.5, w: 4.6, h: 0.6, fontFace: 'Calibri', fontSize: 12, color: PAL.slate, lineSpacingMultiple: 1.25 });
  s.addText('1 258,20 MAD HT port', { x: 7.82, y: 3.16, w: 4.6, h: 0.48, fontFace: 'Calibri', fontSize: 22, bold: true, color: PAL.emerald });

  addCard3D(s, 7.55, 4.08, 5.13, 1.9, { accent: PAL.blue });
  s.addText('Paiements, TVA & Livraison', { x: 7.82, y: 4.28, w: 4.6, h: 0.34, fontFace: 'Calibri', fontSize: 14, bold: true, color: PAL.navy });
  s.addText('• Devise : Dirham marocain (MAD) · TVA 20 %\n• Modes : Paiement à la livraison (COD) + Virement fictif\n• Retrait campus gratuit + messagerie nationale\n• Commande 2 (Yassine) : jusqu’à 3 299,00 MAD', {
    x: 7.82, y: 4.68, w: 4.6, h: 1.15, fontFace: 'Calibri', fontSize: 11.2, color: PAL.slate, lineSpacingMultiple: 1.28,
  });

  addCard3D(s, 0.65, 5.3, 6.55, 1.2, { accent: PAL.amber });
  s.addText('Anomalies corrigées : fichier rapport_TP6.docx identifié comme Markdown renommé · domaine e-mail .dz signalé (Meknès = .ma) · compatibilité Apache/PHP harmonisée.', {
    x: 0.92, y: 5.54, w: 6.0, h: 0.78, fontFace: 'Calibri', fontSize: 11.2, color: PAL.slate, lineSpacingMultiple: 1.25,
  });
}

// ===========================================================================
// SLIDE 11 — GRAPHIQUE NATIF COMPARATIF MULTICRITÈRE
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:gallery', attrs: 'dir="l"' },
    dur: 950,
    dark: false,
    notes: 'Graphique PowerPoint natif modifiable comparant WordPress vitrine, WooCommerce avec HPOS et PrestaShop sur 6 critères notés sur 5.',
  });
  addChrome(s, 'Partie IV · Benchmark', 'Comparaison tripartite : graphique multicritère (/5)', 11);

  addCard3D(s, 0.65, 1.5, 12.03, 4.95, { accent: PAL.blue });

  const chartData = [
    {
      name: 'WordPress éditorial',
      labels: ['Publication', 'Catalogue', 'Simplicité', 'ACL / Taxes', 'Perf. native', 'Écosyst. gratuit'],
      values: [5.0, 1.5, 4.8, 2.5, 4.2, 4.9],
    },
    {
      name: 'WooCommerce (HPOS)',
      labels: ['Publication', 'Catalogue', 'Simplicité', 'ACL / Taxes', 'Perf. native', 'Écosyst. gratuit'],
      values: [4.6, 4.1, 3.8, 3.7, 3.2, 4.0],
    },
    {
      name: 'PrestaShop 8/9',
      labels: ['Publication', 'Catalogue', 'Simplicité', 'ACL / Taxes', 'Perf. native', 'Écosyst. gratuit'],
      values: [2.5, 4.9, 2.9, 4.8, 3.5, 3.1],
    },
  ];

  s.addChart(pptx.ChartType.bar, chartData, {
    x: 0.95, y: 1.75, w: 11.4, h: 4.35,
    barDir: 'col',
    barGrouping: 'clustered',
    chartColors: [PAL.blue, PAL.cyan, PAL.navy],
    showLegend: true,
    legendPos: 't',
    legendFontSize: 11,
    valAxisMinVal: 0,
    valAxisMaxVal: 5.5,
    valAxisMajorUnit: 1,
    catAxisLabelFontSize: 11,
    valAxisLabelFontSize: 10,
    showValue: true,
    dataLabelFontSize: 8.5,
    dataLabelColor: PAL.navy,
  });
}

// ===========================================================================
// SLIDE 12 — MATRICE DE DÉCISION ARCHITECTURALE
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:flip', attrs: 'dir="l"' },
    dur: 950,
    dark: false,
    notes: 'Recommandation claire selon la taille du projet, la complexité fiscale et les besoins éditoriaux.',
  });
  addChrome(s, 'Partie IV · Aide à la décision', 'Choisir la bonne plateforme selon le besoin métier', 12);

  s.addTable([
    [
      { text: 'Critère / Scénario', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
      { text: 'WordPress (FSE)', options: { bold: true, color: PAL.white, fill: { color: PAL.blue } } },
      { text: 'PrestaShop 9.0', options: { bold: true, color: PAL.white, fill: { color: PAL.navy } } },
    ],
    ['Vocation principale', 'Site vitrine, magazine, portail', 'E-commerce transactionnel B2C / B2B'],
    ['Licence logicielle', 'GPL v2+ (très permissive)', 'OSL v3.0 / AFL v3.0'],
    ['Modèle de données', 'Générique EAV (posts + postmeta)', 'Relationnel marchand typé (ACID)'],
    ['TVA, devis & facturation', 'Via plugins (ex. WooCommerce)', 'Natif (multi-devises, avoirs, BL)'],
    ['Droits utilisateurs', '5 rôles RBAC simples', 'ACL granulaires par module/onglet'],
    ['Coût total (TCO 3 ans)', 'Faible à modéré', 'Modéré à élevé (modules payants)'],
  ], {
    x: 0.65, y: 1.55, w: 12.03, h: 3.55,
    fontFace: 'Calibri', fontSize: 12.5, color: PAL.slate,
    border: { type: 'solid', color: PAL.border, pt: 0.6 },
    colW: [3.4, 4.3, 4.33],
    valign: 'middle',
    margin: 0.1,
  });

  const recs = [
    ['Portail académique / Blog', 'WordPress FSE ou Express+EJS', 'Rapidité, SEO, maintenance légère', PAL.blue],
    ['Contenu + petite boutique', 'WooCommerce + HPOS', 'Un seul back-office (< 200 SKU)', PAL.cyan],
    ['Catalogue structuré multi-TVA', 'PrestaShop 9.0', 'Stocks, déclinaisons & conformité', PAL.emerald],
  ];
  recs.forEach(([t, r, d, c], i) => {
    const x = 0.65 + i * 4.11;
    addCard3D(s, x, 5.4, 3.81, 1.25, { accent: c });
    s.addText(t.toUpperCase(), { x: x + 0.2, y: 5.56, w: 3.4, h: 0.24, fontFace: 'Calibri', fontSize: 9, bold: true, color: c });
    s.addText(r, { x: x + 0.2, y: 5.82, w: 3.4, h: 0.32, fontFace: 'Calibri', fontSize: 14, bold: true, color: PAL.navy });
    s.addText(d, { x: x + 0.2, y: 6.16, w: 3.4, h: 0.3, fontFace: 'Calibri', fontSize: 11, color: PAL.muted });
  });
}

// ===========================================================================
// SLIDE 13 — SUJET 5 OUVERTURE 3D
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:flythrough', attrs: 'dir="in"' },
    dur: 1100,
    dark: true,
    notes: 'Partie V : Dossier thématique Sujet 5 — Économie du numérique, GAFAM, capitalisme de surveillance et économie de l’attention.',
  });
  addChrome(s, 'Partie V  ·  Dossier Sujet 5', 'Économie numérique & économie de l’attention', 13, true);

  if (hasFile(ASSETS.att3d)) {
    s.addImage({ path: ASSETS.att3d, x: 0.55, y: 1.5, w: 6.2, h: 4.85, sizing: { type: 'contain', w: 6.2, h: 4.85 } });
  }

  addCard3D(s, 7.05, 1.75, 5.63, 2.0, { accent: PAL.cyan, dark: true });
  s.addText('HERBERT A. SIMON (1971)', { x: 7.35, y: 1.98, w: 5.0, h: 0.28, fontFace: 'Calibri', fontSize: 10, bold: true, color: PAL.cyan });
  s.addText('« Une abondance d’information crée une pauvreté d’attention. »', {
    x: 7.35, y: 2.34, w: 5.0, h: 1.15, fontFace: 'Calibri', fontSize: 22, italic: true, bold: true, color: PAL.white, lineSpacingMultiple: 1.22,
  });

  const themes = [
    ['Étude 1', 'GAFAM, effets de réseau, RTB & Zuboff', PAL.blue],
    ['Étude 2', 'Captation algorithmique & microtravail (ghost work)', PAL.purple],
    ['Étude 3', 'Débat : rémunérer nos données personnelles ?', PAL.emerald],
  ];
  themes.forEach(([k, t, c], i) => {
    addCard3D(s, 7.05, 4.02 + i * 0.86, 5.63, 0.72, { accent: c, dark: true });
    s.addText(k, { x: 7.3, y: 4.18 + i * 0.86, w: 1.0, h: 0.36, fontFace: 'Calibri', fontSize: 11, bold: true, color: c });
    s.addText(t, { x: 8.3, y: 4.18 + i * 0.86, w: 4.2, h: 0.38, fontFace: 'Calibri', fontSize: 12.5, color: PAL.white });
  });
}

// ===========================================================================
// SLIDE 14 — GAFAM & CAPITALISME DE SURVEILLANCE
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:reveal', attrs: 'dir="r"' },
    dur: 950,
    dark: false,
    notes: 'Analyse structurelle des 5 GAFAM (Rochet & Tirole, Shapiro & Varian) et du cycle du capitalisme de surveillance formalisé par Shoshana Zuboff.',
  });
  addChrome(s, 'Sujet 5 · Étude 1', 'Les 5 GAFAM & le capitalisme de surveillance', 14);

  const gafam = [
    ['Google', 'Pub d’intention\nCloud · Play Store', 'Android, Chrome,\nadtech', PAL.blue],
    ['Meta', 'Pub ciblée fils\net vidéos courtes', 'Effet de réseau\nsocial direct', PAL.purple],
    ['Amazon', 'Marketplace, Prime,\nAWS, Amazon Ads', 'Logistique & cloud\nd’entreprise', PAL.amber],
    ['Apple', 'Matériel premium,\nServices & ATT', 'Écosystème fermé\nconfiance', PAL.slate],
    ['Microsoft', 'SaaS B2B M365,\nAzure, LinkedIn', 'Ancrage SI &\nworkflows dev', PAL.cyan],
  ];
  const gw = 2.24;
  gafam.forEach(([name, rev, lock, col], i) => {
    const x = 0.65 + i * 2.45;
    addCard3D(s, x, 1.58, gw, 2.75, { accent: col });
    s.addText(name, { x: x + 0.16, y: 1.82, w: gw - 0.32, h: 0.42, fontFace: 'Calibri', fontSize: 19, bold: true, color: PAL.navy, align: 'center' });
    s.addText('REVENUS', { x: x + 0.16, y: 2.34, w: gw - 0.32, h: 0.22, fontFace: 'Calibri', fontSize: 8.5, bold: true, color: col, align: 'center' });
    s.addText(rev, { x: x + 0.14, y: 2.56, w: gw - 0.28, h: 0.62, fontFace: 'Calibri', fontSize: 11, color: PAL.slate, align: 'center', lineSpacingMultiple: 1.2 });
    s.addText('VERROUILLAGE', { x: x + 0.16, y: 3.3, w: gw - 0.32, h: 0.22, fontFace: 'Calibri', fontSize: 8.5, bold: true, color: PAL.muted, align: 'center' });
    s.addText(lock, { x: x + 0.14, y: 3.52, w: gw - 0.28, h: 0.6, fontFace: 'Calibri', fontSize: 10.5, color: PAL.muted, align: 'center' });
  });

  // Zuboff chain
  addCard3D(s, 0.65, 4.65, 12.03, 1.85, { accent: PAL.red });
  s.addText('CHAÎNE DU CAPITALISME DE SURVEILLANCE (ZUBOFF, 2019) & RÉPONSES RÉGLEMENTAIRES', { x: 0.95, y: 4.82, w: 11.4, h: 0.28, fontFace: 'Calibri', fontSize: 10, bold: true, color: PAL.red });
  const zChain = ['1. Extraction traces', '2. Surplus comportemental', '3. Modèles prédictifs', '4. Enchères RTB'];
  zChain.forEach((lbl, i) => {
    const zx = 0.95 + i * 2.86;
    addBadge(s, zx, 5.25, 2.55, 0.48, lbl, i === 3 ? PAL.red : PAL.navy, PAL.white);
    if (i < 3) s.addText('→', { x: zx + 2.55, y: 5.27, w: 0.31, h: 0.42, fontFace: 'Calibri', fontSize: 18, bold: true, color: PAL.blue, align: 'center' });
  });
  s.addText('Régulation : RGPD (minimisation, base légale, droits)  ·  DMA (interopérabilité, encadrement des gatekeepers)  ·  Publicité contextuelle.', {
    x: 0.95, y: 5.95, w: 11.4, h: 0.34, fontFace: 'Calibri', fontSize: 11.8, color: PAL.slate,
  });
}

// ===========================================================================
// SLIDE 15 — MICROTRAVAIL & DÉBAT DONNÉES
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:doors', attrs: 'orient="vert"' },
    dur: 950,
    dark: false,
    notes: 'Typologie du microtravail invisible (Gray & Suri, Casilli) et synthèse du débat sur la rémunération des données personnelles.',
  });
  addChrome(s, 'Sujet 5 · Études 2 & 3', 'Microtravail invisible & débat sur nos données', 15);

  // Left: Ghost work 2x2
  s.addText('Le travail numérique invisible (Gray & Suri ; Casilli)', { x: 0.65, y: 1.48, w: 5.8, h: 0.34, fontFace: 'Calibri', fontSize: 14.5, bold: true, color: PAL.navy });
  const gwItems = [
    ['Annotation & étiquetage', 'Jeux d’entraînement supervisé', PAL.blue],
    ['Alignement (RLHF)', 'Notation & sûreté des modèles IA', PAL.purple],
    ['Modération de contenus', 'Charge psychologique documentée', PAL.red],
    ['Travail gratuit usager', 'Avis, CAPTCHA, signalements', PAL.amber],
  ];
  gwItems.forEach(([t, d, c], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.65 + col * 2.98;
    const y = 1.98 + row * 2.1;
    addCard3D(s, x, y, 2.78, 1.85, { accent: c });
    s.addText(t, { x: x + 0.18, y: y + 0.28, w: 2.42, h: 0.55, fontFace: 'Calibri', fontSize: 14, bold: true, color: PAL.navy });
    s.addText(d, { x: x + 0.18, y: y + 0.95, w: 2.42, h: 0.65, fontFace: 'Calibri', fontSize: 11.5, color: PAL.slate });
  });

  // Right: 3 scenarios data debate
  s.addText('Faut-il rémunérer nos données personnelles ?', { x: 6.85, y: 1.48, w: 5.8, h: 0.34, fontFace: 'Calibri', fontSize: 14.5, bold: true, color: PAL.navy });
  const scenarios = [
    ['1. Gratuité publicitaire (statu quo)', 'Opacité, consent fatigue, extraction concentrée.', PAL.muted],
    ['2. Rémunération individuelle', 'Risque d’inégalité sociale et marchandisation de l’intimité.', PAL.amber],
    ['3. Troisième voie (RECOMMANDÉE)', 'Fiducies & coopératives de données, portabilité DMA, communs numériques et intérêt général.', PAL.emerald],
  ];
  scenarios.forEach(([t, d, c], i) => {
    const y = 1.98 + i * 1.46;
    addCard3D(s, 6.85, y, 5.83, 1.24, { accent: c });
    s.addText(t, { x: 7.12, y: y + 0.2, w: 5.3, h: 0.34, fontFace: 'Calibri', fontSize: 13.5, bold: true, color: i === 2 ? PAL.emerald : PAL.navy });
    s.addText(d, { x: 7.12, y: y + 0.58, w: 5.3, h: 0.52, fontFace: 'Calibri', fontSize: 11.5, color: PAL.slate, lineSpacingMultiple: 1.2 });
  });
}

// ===========================================================================
// SLIDE 16 — PORTAIL MIGRÉ NODE.JS / EXPRESS & EJS
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:switch', attrs: 'dir="l"' },
    dur: 950,
    dark: false,
    notes: 'Le portail web Culture Digitale SDIA migré sous Node.js / Express / EJS est opérationnel sur le port 3000 avec une sécurité renforcée.',
  });
  addChrome(s, 'Implémentation active', 'Portail web migré — Node.js / Express / EJS', 16);

  const cards = [
    ['10', 'Pages navigation', 'Accueil, À propos, Sujet 5, Contact…', PAL.blue],
    ['8', 'Articles publiés', '5 initiaux + 3 études Master', PAL.cyan],
    ['5 / 10m', 'Rate limit contact', 'Honeypot + regex + bornes strictes', PAL.emerald],
    ['0', 'Traceur tiers', 'Sobriété & respect vie privée', PAL.purple],
  ];
  cards.forEach(([v, l, d, c], i) => {
    const x = 0.65 + i * 3.06;
    addCard3D(s, x, 1.55, 2.85, 1.55, { accent: c });
    s.addText(v, { x: x + 0.22, y: 1.75, w: 2.4, h: 0.6, fontFace: 'Calibri', fontSize: 30, bold: true, color: PAL.navy });
    s.addText(l, { x: x + 0.22, y: 2.38, w: 2.4, h: 0.28, fontFace: 'Calibri', fontSize: 12, bold: true, color: c });
    s.addText(d, { x: x + 0.22, y: 2.66, w: 2.4, h: 0.28, fontFace: 'Calibri', fontSize: 10.2, color: PAL.muted });
  });

  addCard3D(s, 0.65, 3.45, 5.85, 3.1, { accent: PAL.navy });
  s.addText('Protections de sécurité actives', { x: 0.95, y: 3.7, w: 5.2, h: 0.36, fontFace: 'Calibri', fontSize: 15, bold: true, color: PAL.navy });
  s.addText('• x-powered-by désactivé + nosniff + Referrer-Policy\n• Permissions-Policy (caméra/micro/géoloc bloqués)\n• Échappement XSS automatique dans les 9 vues EJS\n• Allowlist stricte anti-path traversal sur /rapport\n• Stub HTTP 501 propre pour routes /wp-admin*', {
    x: 0.95, y: 4.18, w: 5.25, h: 2.1, fontFace: 'Calibri', fontSize: 12, color: PAL.slate, lineSpacingMultiple: 1.45,
  });

  addCard3D(s, 6.8, 3.45, 5.88, 3.1, { accent: PAL.blue });
  s.addText('Centre de livrables (/rapport)', { x: 7.1, y: 3.7, w: 5.2, h: 0.36, fontFace: 'Calibri', fontSize: 15, bold: true, color: PAL.navy });
  s.addText('• Rapport synthétique PDF — 40 pages A4\n• Rapport intégral PDF — 90 pages A4\n• Présentation animée 3D (.pptx — 18 slides)\n• Document Word modifiable (.docx)\n• Markdown intégral, TDM & Bibliographie', {
    x: 7.1, y: 4.18, w: 5.25, h: 2.1, fontFace: 'Calibri', fontSize: 12, color: PAL.slate, lineSpacingMultiple: 1.45,
  });
}

// ===========================================================================
// SLIDE 17 — GUIDE DE LANCEMENT RAPIDE
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:conveyor', attrs: 'dir="r"' },
    dur: 950,
    dark: false,
    notes: 'Instructions pas à pas pour lancer les trois environnements : portail Node.js, TP5 WordPress XAMPP et TP6 PrestaShop 9.0.',
  });
  addChrome(s, 'Mise en œuvre', 'Guide de lancement rapide — 3 environnements', 17);

  const guides = [
    {
      title: '1. Portail Node.js',
      sub: 'Actif immédiatement',
      col: PAL.emerald,
      code: 'npm install\nnpm start\n# http://localhost:3000/\n# /rapport  ·  /gafam',
    },
    {
      title: '2. TP5 WordPress',
      sub: 'XAMPP Windows',
      col: PAL.blue,
      code: 'Démarrer Apache + MySQL\nBase : wordpress_sdia (tp5wp_)\nhttp://localhost/wordpress/\nActiver 2024 + WPForms',
    },
    {
      title: '3. TP6 PrestaShop',
      sub: 'PS 9.0 ou Docker PHP 8.1',
      col: PAL.amber,
      code: 'memory_limit = 512M\nBase : sdia_tech_store_db\nhttp://localhost/sdia-tech-store/\nSupprimer /install/ & /admin/',
    },
  ];
  guides.forEach((g, i) => {
    const x = 0.65 + i * 4.11;
    addCard3D(s, x, 1.75, 3.81, 4.55, { accent: g.col });
    s.addText(g.title, { x: x + 0.25, y: 2.02, w: 3.3, h: 0.42, fontFace: 'Calibri', fontSize: 19, bold: true, color: PAL.navy });
    s.addText(g.sub, { x: x + 0.25, y: 2.48, w: 3.3, h: 0.3, fontFace: 'Calibri', fontSize: 11.5, bold: true, color: g.col });
    s.addShape(pptx.ShapeType.roundRect, { x: x + 0.22, y: 3.05, w: 3.37, h: 2.2, rectRadius: 0.06, fill: { color: '0F172A' }, line: { type: 'none' } });
    s.addText(g.code, { x: x + 0.38, y: 3.3, w: 3.05, h: 1.75, fontFace: 'Consolas', fontSize: 11, color: 'E2E8F0', lineSpacingMultiple: 1.45 });
    s.addText('Aucun secret exposé · Port vérifié', { x: x + 0.25, y: 5.55, w: 3.3, h: 0.3, fontFace: 'Calibri', fontSize: 10, color: PAL.muted, align: 'center' });
  });
}

// ===========================================================================
// SLIDE 18 — CONCLUSION, ROADMAP & MERCI
// ===========================================================================
{
  const s = addSlide({
    transition: { tag: 'p14:ripple', attrs: 'dir="center"' },
    dur: 1100,
    dark: true,
    notes: 'Conclusion et feuille de route en 3 phases. Merci de votre attention — place aux questions et à la discussion.',
  });
  if (hasFile(ASSETS.hero3d)) {
    s.addImage({ path: ASSETS.hero3d, x: 0, y: 0, w: 13.333, h: 7.5, sizing: { type: 'cover', w: 13.333, h: 7.5 } });
  }
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, fill: { color: PAL.navyDeep, transparency: 30 }, line: { type: 'none' } });

  addChrome(s, 'Conclusion & Perspectives', 'Feuille de route et remerciements', 18, true);

  const phases = [
    ['PHASE 1 · COURT TERME', 'Finaliser TP5', '• Thème Twenty Twenty-Four\n• WPForms Lite & Wordfence\n• Rôles Éditeur & Auteur', PAL.blue],
    ['PHASE 2 · MOYEN TERME', 'Déployer TP6', '• PrestaShop 9.0 (PHP 8.3)\n• 10 produits / 2 commandes\n• Captures 01 à 19', PAL.amber],
    ['PHASE 3 · PERSPECTIVES', 'Qualité & IA', '• HTTPS, CI/CD & analytics sobres\n• RAG documentaire éthique\n• Fiducie de données', PAL.emerald],
  ];
  phases.forEach(([k, t, d, c], i) => {
    const x = 0.65 + i * 4.11;
    addCard3D(s, x, 1.72, 3.81, 2.35, { accent: c, dark: true });
    s.addText(k, { x: x + 0.24, y: 1.94, w: 3.3, h: 0.26, fontFace: 'Calibri', fontSize: 9.5, bold: true, color: c });
    s.addText(t, { x: x + 0.24, y: 2.26, w: 3.3, h: 0.4, fontFace: 'Calibri', fontSize: 18, bold: true, color: PAL.white });
    s.addText(d, { x: x + 0.24, y: 2.78, w: 3.3, h: 1.08, fontFace: 'Calibri', fontSize: 12, color: PAL.textLight, lineSpacingMultiple: 1.35 });
  });

  s.addText('Merci de votre attention !', {
    x: 0.65, y: 4.78, w: 12.03, h: 0.85,
    fontFace: 'Calibri', fontSize: 40, bold: true, color: PAL.white, align: 'center',
  });
  s.addText('Questions & Discussion  ·  Master SDIA-S7  ·  Faculté des Sciences, Université Moulay Ismaïl, Meknès', {
    x: 0.65, y: 5.72, w: 12.03, h: 0.42,
    fontFace: 'Calibri', fontSize: 14.5, color: PAL.cyan, align: 'center',
  });
}

// ===========================================================================
// GENERATE BASE PPTX -> POST-PROCESS WITH REAL OOXML 3D TRANSITIONS,
// 3D BEVEL/PERSPECTIVE (scene3d + sp3d) & SEQUENTIAL ENTRANCE ANIMATIONS
// ===========================================================================
function build3DTransitionXml({ tag, attrs }, dur) {
  const attrStr = attrs ? ` ${attrs}` : '';
  return (
    `<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" ` +
    `xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main">` +
    `<mc:Choice Requires="p14">` +
    `<p:transition spd="med" p14:dur="${dur}"><${tag}${attrStr}/></p:transition>` +
    `</mc:Choice>` +
    `<mc:Fallback><p:transition spd="med"><p:fade/></p:transition></mc:Fallback>` +
    `</mc:AlternateContent>`
  );
}

// Subtle 3D bevel + soft studio lighting on card shapes (<p:sp> roundRect)
const BEVEL_3D_XML =
  `<a:scene3d>` +
  `<a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera>` +
  `<a:lightRig rig="threePt" dir="tl"><a:rot lat="0" lon="0" rev="0"/></a:lightRig>` +
  `</a:scene3d>` +
  `<a:sp3d z="38100" contourW="12700" prstMaterial="plastic">` +
  `<a:bevelT w="50800" h="25400" prst="softRound"/>` +
  `<a:contourClr><a:srgbClr val="FFFFFF"/></a:contourClr>` +
  `</a:sp3d>`;

// Build valid ECMA-376 <p:timing> entrance animations (auto-play on slide entry!)
function buildTimingXml(shapeIds) {
  if (!shapeIds.length) return '';
  let idCounter = 2;
  const nextId = () => idCounter++;

  const animNodes = [];
  shapeIds.slice(0, 14).forEach((spid, idx) => {
    const parId = nextId();
    const setId = nextId();
    const setInner = nextId();
    const effId = nextId();
    const delay = idx === 0 ? 0 : idx * 110;
    const filter = idx % 3 === 0 ? 'fade' : idx % 3 === 1 ? 'wipe(down)' : 'zoom';
    const dur = idx === 0 ? 450 : 520;
    const nodeType = idx === 0 ? 'withEffect' : 'afterEffect';

    animNodes.push(
      `<p:par>` +
      `<p:cTn id="${parId}" presetID="${idx % 3 === 2 ? 23 : idx % 3 === 1 ? 22 : 10}" presetClass="entr" presetSubtype="0" fill="hold" nodeType="${nodeType}">` +
      `<p:stCondLst><p:cond delay="${delay}"/></p:stCondLst>` +
      `<p:childTnLst>` +
      `<p:set>` +
      `<p:cBhvr>` +
      `<p:cTn id="${setId}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>` +
      `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>` +
      `<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst>` +
      `</p:cBhvr>` +
      `<p:to><p:strVal val="visible"/></p:to>` +
      `</p:set>` +
      `<p:animEffect transition="in" filter="${filter}">` +
      `<p:cBhvr>` +
      `<p:cTn id="${effId}" dur="${dur}"/>` +
      `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>` +
      `</p:cBhvr>` +
      `</p:animEffect>` +
      `</p:childTnLst>` +
      `</p:cTn>` +
      `</p:par>`
    );
    void setInner;
  });

  return (
    `<p:timing>` +
    `<p:tnLst>` +
    `<p:par>` +
    `<p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot">` +
    `<p:childTnLst>` +
    `<p:seq concurrent="1" nextAc="seek">` +
    `<p:cTn id="${nextId()}" dur="indefinite" nodeType="mainSeq">` +
    `<p:childTnLst>` +
    `<p:par>` +
    `<p:cTn id="${nextId()}" fill="hold">` +
    `<p:stCondLst><p:cond delay="0"/></p:stCondLst>` +
    `<p:childTnLst>${animNodes.join('')}</p:childTnLst>` +
    `</p:cTn>` +
    `</p:par>` +
    `</p:childTnLst>` +
    `</p:cTn>` +
    `<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>` +
    `<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>` +
    `</p:seq>` +
    `</p:childTnLst>` +
    `</p:cTn>` +
    `</p:par>` +
    `</p:tnLst>` +
    `</p:timing>`
  );
}

const rawBuf = await pptx.write({ outputType: 'nodebuffer' });
const zip = await JSZip.loadAsync(rawBuf);

let enhancedCount = 0;
let bevelCount = 0;
let animCount = 0;

for (let i = 1; i <= SLIDE_TRANSITIONS.length; i++) {
  const slidePath = `ppt/slides/slide${i}.xml`;
  const file = zip.file(slidePath);
  if (!file) continue;
  let xml = await file.async('string');

  // 1) Inject 3D bevel + perspective lighting on roundRect card shapes
  xml = xml.replace(/<p:sp>([\s\S]*?)<\/p:sp>/g, (match, inner) => {
    if (!inner.includes('prst="roundRect"')) return match;
    if (inner.includes('<a:scene3d>')) return match;
    const updated = inner.replace('</p:spPr>', `${BEVEL_3D_XML}</p:spPr>`);
    if (updated !== inner) bevelCount += 1;
    return `<p:sp>${updated}</p:sp>`;
  });

  // 2) Gather real shape IDs (<p:cNvPr id="N"...>) skipping root group id=1
  const spIds = [];
  const spMatches = xml.matchAll(/<p:(?:sp|pic|graphicFrame)>[\s\S]*?<p:cNvPr\s+id="(\d+)"/g);
  for (const m of spMatches) {
    const id = Number(m[1]);
    if (id > 1 && !spIds.includes(id)) spIds.push(id);
  }
  // Skip first 2 chrome rects so animations spotlight meaningful titles/cards/visuals
  const targetIds = spIds.slice(0, 12);

  // 3) Build 3D transition + sequential entrance timing
  const transXml = build3DTransitionXml(SLIDE_TRANSITIONS[i - 1].transition, SLIDE_TRANSITIONS[i - 1].dur);
  const timingXml = buildTimingXml(targetIds);
  if (timingXml) animCount += targetIds.length;

  // Remove any existing <p:transition> or <p:timing> emitted by pptxgenjs
  xml = xml.replace(/<p:transition[\s\S]*?<\/p:transition>/g, '');
  xml = xml.replace(/<p:timing[\s\S]*?<\/p:timing>/g, '');

  // Ensure mc & p14 namespaces exist? (Already declared on AlternateContent, safe on root too!)
  xml = xml.replace('</p:sld>', `${transXml}${timingXml}</p:sld>`);

  zip.file(slidePath, xml);
  enhancedCount += 1;
}

const finalBuf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
fs.writeFileSync(OUT_PPTX, finalBuf);

console.log(`Generated ${OUT_PPTX}`);
console.log(`Slides enhanced with 3D transitions: ${enhancedCount}/18`);
console.log(`3D beveled/lit cards: ${bevelCount} | Animated elements: ${animCount}`);
console.log(`Bytes: ${finalBuf.length} (${(finalBuf.length / 1024 / 1024).toFixed(2)} Mo)`);
