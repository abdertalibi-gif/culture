import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'RAPPORT_FINAL_TP5_TP6');
const OUT_PDF = path.join(OUT_DIR, 'RAPPORT_40_PAGES_TP5_TP6.pdf');

fs.mkdirSync(OUT_DIR, { recursive: true });

// Fonts (Liberation suite bundled in container)
const FONTS = {
  serif: '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf',
  serifBold: '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf',
  serifItalic: '/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',
  sans: '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
  sansBold: '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
  sansItalic: '/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf',
  mono: '/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf',
};

// Palette matching Culture Digitale SDIA
const C = {
  navy: '#13243B',
  navyDeep: '#0B1626',
  blue: '#286CF0',
  blueSoft: '#EBF2FE',
  cyan: '#0EA5E9',
  emerald: '#059669',
  emeraldSoft: '#ECFDF5',
  amber: '#D97706',
  amberSoft: '#FFFBEB',
  red: '#DC2626',
  redSoft: '#FEF2F2',
  ink: '#1E293B',
  muted: '#526071',
  line: '#CBD6E2',
  bgSoft: '#F4F7FB',
  white: '#FFFFFF',
};

// A4 geometry
const W = 595.28;
const H = 841.89;
const ML = 50;
const MR = 50;
const CW = W - ML - MR; // 495.28 pt
const TOP_Y = 66;
const BOT_Y = 786;

// Assets
const ASSETS = {
  hero3d: path.join(ROOT, 'src/assets/images/hero_3d_cover_1798208811194.jpg'),
  wp3d: path.join(ROOT, 'src/assets/images/wordpress_3d_stack_1798208809712.jpg'),
  ps3d: path.join(ROOT, 'src/assets/images/prestashop_3d_commerce_1798208810855.jpg'),
  att3d: path.join(ROOT, 'src/assets/images/attention_3d_economy_1798208811854.jpg'),
  cap01: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/01_accueil.png'),
  cap02: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/02_tableau_de_bord.png'),
  cap03: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/03_pages_wordpress.png'),
  cap04: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/04_edition_page.png'),
  cap05: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/05_articles.png'),
  cap06: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/06_categories.png'),
  cap07: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/07_menus.png'),
  cap08: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/08_extensions.png'),
  cap11: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/11_utilisateurs.png'),
  cap12: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/12_apparence.png'),
  cap13: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/13_accueil_mobile.png'),
  cap14: path.join(ROOT, 'TP5_WORDPRESS/documentation/captures/14_menu_mobile.png'),
};

function hasFile(p) {
  try { return fs.existsSync(p); } catch { return false; }
}

function getImgDims(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m === 0xc0 || m === 0xc1 || m === 0xc2) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return { w: 16, h: 9 };
}

function fitImg(filePath, maxW, maxH) {
  const { w, h } = getImgDims(filePath);
  let rw = maxW;
  let rh = (h / w) * rw;
  if (rh > maxH) {
    rh = maxH;
    rw = (w / h) * rh;
  }
  return { w: rw, h: rh };
}

// Create PDF
const doc = new PDFDocument({
  size: 'A4',
  margin: 0,
  bufferPages: true,
  info: {
    Title: 'Rapport académique 40 pages — TP5 WordPress, TP6 PrestaShop & Sujet 5',
    Author: 'Master SDIA-S7 — Faculté des Sciences, Université Moulay Ismaïl, Meknès',
    Subject: 'Culture digitale — Conception, audit factuel, étude comparative et économie de l’attention',
    Keywords: 'WordPress, PrestaShop, CMS, E-commerce, Sujet 5, GAFAM, Économie de l’attention, Master SDIA',
  },
});

const stream = fs.createWriteStream(OUT_PDF);
doc.pipe(stream);

// Register fonts
for (const [alias, file] of Object.entries(FONTS)) {
  doc.registerFont(alias, file);
}

// Track TOC entries (exact page numbers!)
const TOC = [];
let currentPageNum = 0;

function beginPage({ section = '', dark = false, skipHeaderFooter = false, tocTitle = null, tocLevel = 1 } = {}) {
  if (currentPageNum > 0) doc.addPage({ size: 'A4', margin: 0 });
  currentPageNum += 1;
  if (tocTitle) TOC.push({ title: tocTitle, page: currentPageNum, level: tocLevel });

  if (dark) {
    doc.rect(0, 0, W, H).fill(C.navyDeep);
    doc.fillColor(C.white);
    return TOP_Y;
  }

  // Soft white canvas + crisp running chrome
  doc.rect(0, 0, W, H).fill(C.white);
  if (!skipHeaderFooter) {
    doc.rect(0, 0, W, 5).fill(C.blue);
    doc.font('sansBold').fontSize(7.5).fillColor(C.muted)
      .text('CULTURE DIGITALE SDIA  ·  RAPPORT SYNTHÉTIQUE 40 PAGES', ML, 24, { width: CW * 0.65, lineBreak: false });
    doc.font('sans').fontSize(7.5).fillColor(C.blue)
      .text(section.toUpperCase(), ML + CW * 0.55, 24, { width: CW * 0.45, align: 'right', lineBreak: false });
    doc.moveTo(ML, 39).lineTo(W - MR, 39).lineWidth(0.6).strokeColor(C.line).stroke();

    // Footer
    doc.moveTo(ML, 800).lineTo(W - MR, 800).lineWidth(0.6).strokeColor(C.line).stroke();
    doc.font('sans').fontSize(7.5).fillColor(C.muted)
      .text('Master SDIA-S7  ·  Faculté des Sciences, Université Moulay Ismaïl, Meknès  ·  AU 2026–2027', ML, 808, { width: CW * 0.8, lineBreak: false });
    doc.font('sansBold').fontSize(8).fillColor(C.navy)
      .text(`${currentPageNum} / 40`, W - MR - 60, 808, { width: 60, align: 'right', lineBreak: false });
  }
  return TOP_Y;
}

// Reusable typographic components
function pageHeading(y, kicker, title, subtitle = null) {
  doc.font('sansBold').fontSize(8.2).fillColor(C.blue).text(kicker.toUpperCase(), ML, y, { width: CW, characterSpacing: 0.7 });
  y += 14;
  doc.font('serifBold').fontSize(20).fillColor(C.navy).text(title, ML, y, { width: CW, lineGap: 2 });
  y = doc.y + 4;
  if (subtitle) {
    doc.font('sansItalic').fontSize(9.5).fillColor(C.muted).text(subtitle, ML, y, { width: CW, lineGap: 2 });
    y = doc.y + 6;
  }
  doc.rect(ML, y, 56, 2.5).fill(C.blue);
  return y + 14;
}

function h2(y, text) {
  doc.font('sansBold').fontSize(11.5).fillColor(C.navy).text(text, ML, y, { width: CW });
  return doc.y + 5;
}

function p(y, text, opts = {}) {
  const x = opts.x ?? ML;
  const w = opts.w ?? CW;
  const size = opts.size ?? 9.6;
  const color = opts.color ?? C.ink;
  const font = opts.font ?? 'serif';
  doc.font(font).fontSize(size).fillColor(color)
    .text(text, x, y, { width: w, align: opts.align ?? 'justify', lineGap: opts.lineGap ?? 2.8 });
  return doc.y + (opts.after ?? 7);
}

function bullets(y, items, opts = {}) {
  const x = opts.x ?? ML;
  const w = opts.w ?? CW;
  const size = opts.size ?? 9.2;
  for (const item of items) {
    doc.circle(x + 5, y + 5.5, 2.2).fill(opts.dotColor ?? C.blue);
    if (typeof item === 'string') {
      doc.font('serif').fontSize(size).fillColor(C.ink).text(item, x + 13, y, { width: w - 13, lineGap: 2.2 });
    } else {
      doc.font('sansBold').fontSize(size - 0.3).fillColor(C.navy).text(item.lead + ' ', x + 13, y, { width: w - 13, continued: true, lineGap: 2.2 });
      doc.font('serif').fontSize(size).fillColor(C.ink).text(item.body, { lineGap: 2.2 });
    }
    y = doc.y + (opts.gap ?? 4.2);
  }
  return y + 4;
}

function callout(y, title, body, opts = {}) {
  const x = opts.x ?? ML;
  const w = opts.w ?? CW;
  const bg = opts.bg ?? C.blueSoft;
  const bar = opts.bar ?? C.blue;
  const pad = 11;
  doc.font('serif').fontSize(9.0);
  const bh = doc.heightOfString(body, { width: w - pad * 2 - 4, lineGap: 2.2 });
  const totalH = Math.max(44, 16 + bh + pad * 1.4);
  doc.roundedRect(x, y, w, totalH, 4).fill(bg);
  doc.rect(x, y, 4, totalH).fill(bar);
  doc.font('sansBold').fontSize(8.8).fillColor(opts.titleColor ?? C.navy).text(title, x + pad + 4, y + pad - 2, { width: w - pad * 2 - 4 });
  doc.font('serif').fontSize(8.9).fillColor(opts.bodyColor ?? C.ink).text(body, x + pad + 4, y + pad + 11, { width: w - pad * 2 - 4, lineGap: 2.1 });
  return y + totalH + 10;
}

function badge(x, y, label, bg, fg = C.white, w = null) {
  doc.font('sansBold').fontSize(7.2);
  const bw = w ?? doc.widthOfString(label) + 14;
  doc.roundedRect(x, y, bw, 15, 3).fill(bg);
  doc.fillColor(fg).text(label, x, y + 4, { width: bw, align: 'center', lineBreak: false });
  return bw;
}

function drawTable(y, headers, rows, colWidths, opts = {}) {
  const x0 = opts.x ?? ML;
  const totalW = colWidths.reduce((a, b) => a + b, 0);
  const fontSize = opts.fontSize ?? 8.0;
  const padX = opts.padX ?? 6;
  const padY = opts.padY ?? 5;

  // Header
  let hRow = 22;
  doc.font('sansBold').fontSize(fontSize);
  for (let c = 0; c < headers.length; c++) {
    const ch = doc.heightOfString(headers[c], { width: colWidths[c] - padX * 2 }) + padY * 2;
    if (ch > hRow) hRow = ch;
  }
  doc.rect(x0, y, totalW, hRow).fill(opts.headerBg ?? C.navy);
  let cx = x0;
  for (let c = 0; c < headers.length; c++) {
    doc.font('sansBold').fontSize(fontSize).fillColor(C.white)
      .text(headers[c], cx + padX, y + padY + 1, { width: colWidths[c] - padX * 2, align: opts.aligns?.[c] ?? 'left' });
    cx += colWidths[c];
  }
  y += hRow;

  // Data rows
  rows.forEach((row, rIdx) => {
    doc.font('serif').fontSize(fontSize);
    let rH = 18;
    for (let c = 0; c < row.length; c++) {
      const ch = doc.heightOfString(String(row[c]), { width: colWidths[c] - padX * 2, lineGap: 1.4 }) + padY * 1.8;
      if (ch > rH) rH = ch;
    }
    doc.rect(x0, y, totalW, rH).fill(rIdx % 2 === 1 ? C.bgSoft : C.white);
    doc.rect(x0, y, totalW, rH).lineWidth(0.35).strokeColor(C.line).stroke();
    cx = x0;
    for (let c = 0; c < row.length; c++) {
      const isBold = c === 0 && (opts.boldFirst ?? true);
      doc.font(isBold ? 'sansBold' : 'serif').fontSize(isBold ? fontSize - 0.2 : fontSize).fillColor(isBold ? C.navy : C.ink)
        .text(String(row[c]), cx + padX, y + padY, { width: colWidths[c] - padX * 2, align: opts.aligns?.[c] ?? 'left', lineGap: 1.4 });
      cx += colWidths[c];
    }
    y += rH;
  });

  if (opts.caption) {
    y += 5;
    doc.font('sansItalic').fontSize(7.6).fillColor(C.muted).text(opts.caption, x0, y, { width: totalW });
    return doc.y + 8;
  }
  return y + 10;
}

function drawCodeBox(y, title, code, opts = {}) {
  const x = opts.x ?? ML;
  const w = opts.w ?? CW;
  const fsSize = opts.fontSize ?? 7.4;
  doc.font('mono').fontSize(fsSize);
  const ch = doc.heightOfString(code, { width: w - 20, lineGap: 1.6 });
  const totalH = 22 + ch + 12;
  doc.roundedRect(x, y, w, totalH, 4).fill('#0F172A');
  doc.roundedRect(x, y, w, 19, 4).fill('#1E293B');
  doc.rect(x, y + 14, w, 5).fill('#1E293B');
  doc.font('sansBold').fontSize(7.2).fillColor('#93C5FD').text(title, x + 10, y + 5.5, { width: w - 20, lineBreak: false });
  doc.font('mono').fontSize(fsSize).fillColor('#E2E8F0').text(code, x + 10, y + 25, { width: w - 20, lineGap: 1.6 });
  return y + totalH + 10;
}

function drawImageCard(y, filePath, maxW, maxH, caption, opts = {}) {
  const x = opts.x ?? ML;
  if (!hasFile(filePath)) return y;
  const fit = fitImg(filePath, maxW - 12, maxH - 12);
  const boxW = maxW;
  const boxH = fit.h + 12;
  doc.roundedRect(x, y, boxW, boxH, 4).fill(C.bgSoft);
  doc.roundedRect(x, y, boxW, boxH, 4).lineWidth(0.6).strokeColor(C.line).stroke();
  const ix = x + (boxW - fit.w) / 2;
  const iy = y + (boxH - fit.h) / 2;
  doc.image(filePath, ix, iy, { width: fit.w, height: fit.h });
  let nextY = y + boxH + 4;
  if (caption) {
    doc.font('sansItalic').fontSize(7.4).fillColor(C.muted).text(caption, x, nextY, { width: boxW, align: 'center' });
    nextY = doc.y + 8;
  }
  return nextY;
}

function kpiCard(x, y, w, h, value, label, sub, accent = C.blue) {
  doc.roundedRect(x, y, w, h, 5).fill(C.bgSoft);
  doc.roundedRect(x, y, w, h, 5).lineWidth(0.6).strokeColor(C.line).stroke();
  doc.rect(x, y, w, 4).fill(accent);
  doc.font('sansBold').fontSize(18).fillColor(C.navy).text(value, x + 10, y + 14, { width: w - 20, lineBreak: false });
  doc.font('sansBold').fontSize(8).fillColor(accent).text(label.toUpperCase(), x + 10, y + 38, { width: w - 20 });
  if (sub) doc.font('sans').fontSize(7.2).fillColor(C.muted).text(sub, x + 10, y + 51, { width: w - 20, lineGap: 1.4 });
}

function partDivider(kicker, title, subtitle, imgPath, highlights, tocLabel) {
  beginPage({ dark: true, skipHeaderFooter: true, tocTitle: tocLabel, tocLevel: 1 });
  // Subtle geometric accent bar
  doc.rect(0, 0, 10, H).fill(C.blue);
  if (hasFile(imgPath)) {
    const imgW = W - 10;
    const imgH = 310;
    doc.image(imgPath, 10, 0, { width: imgW, height: imgH, cover: [imgW, imgH] });
    // Dark gradient overlay fade into navyDeep
    for (let i = 0; i < 40; i++) {
      doc.save().opacity(i / 40).rect(10, imgH - 120 + i * 3, imgW, 4).fill(C.navyDeep).restore();
    }
  }
  doc.font('sansBold').fontSize(10).fillColor('#60A5FA').text(kicker.toUpperCase(), ML, 345, { width: CW, characterSpacing: 1.2 });
  doc.font('serifBold').fontSize(31).fillColor(C.white).text(title, ML, 372, { width: CW, lineGap: 4 });
  let y = doc.y + 14;
  doc.rect(ML, y, 72, 3.5).fill(C.blue);
  y += 22;
  doc.font('sans').fontSize(12).fillColor('#CBD5E1').text(subtitle, ML, y, { width: CW, lineGap: 4 });
  y = doc.y + 38;

  // Highlight cards
  const gap = 12;
  const cw = (CW - gap * 2) / 3;
  highlights.forEach((hl, idx) => {
    const cx = ML + idx * (cw + gap);
    doc.roundedRect(cx, y, cw, 118, 6).fill('#16263D');
    doc.roundedRect(cx, y, cw, 118, 6).lineWidth(0.7).strokeColor('#2B4263').stroke();
    doc.rect(cx, y, cw, 3.5).fill(hl.color || C.blue);
    doc.font('sansBold').fontSize(8).fillColor('#93C5FD').text(hl.kicker.toUpperCase(), cx + 12, y + 14, { width: cw - 24 });
    doc.font('sansBold').fontSize(17).fillColor(C.white).text(hl.stat, cx + 12, y + 32, { width: cw - 24 });
    doc.font('sans').fontSize(8.5).fillColor('#CBD5E1').text(hl.desc, cx + 12, y + 60, { width: cw - 24, lineGap: 2 });
  });

  // Footer page mark
  doc.font('sansBold').fontSize(8.5).fillColor('#94A3B8')
    .text(`Culture Digitale SDIA  ·  Master SDIA-S7 (UMI Meknès)  ·  Page ${currentPageNum} / 40`, ML, 800, { width: CW, align: 'center', lineBreak: false });
}

// ---------------------------------------------------------------------------
// PAGE 1: PRESTIGE COVER PAGE
// ---------------------------------------------------------------------------
beginPage({ dark: true, skipHeaderFooter: true });
doc.rect(0, 0, W, 8).fill(C.blue);
if (hasFile(ASSETS.hero3d)) {
  doc.image(ASSETS.hero3d, 0, 8, { width: W, height: 340, cover: [W, 340] });
  for (let i = 0; i < 48; i++) {
    doc.save().opacity(i / 48).rect(0, 210 + i * 3, W, 4).fill(C.navyDeep).restore();
  }
}
doc.font('sansBold').fontSize(9.5).fillColor('#60A5FA')
  .text('UNIVERSITÉ MOULAY ISMAÏL  ·  FACULTÉ DES SCIENCES DE MEKNÈS', ML, 360, { width: CW, characterSpacing: 0.9 });
doc.font('sans').fontSize(9).fillColor('#CBD5E1')
  .text('Département d’Informatique  ·  Master SDIA (Semestre 7)  ·  Module Culture digitale', ML, 378, { width: CW });

doc.rect(ML, 405, 80, 4).fill(C.blue);

doc.font('serifBold').fontSize(27).fillColor(C.white)
  .text('Conception, audit factuel et analyse comparative de deux plateformes CMS open source', ML, 424, { width: CW, lineGap: 4 });
let py = doc.y + 12;
doc.font('sans').fontSize(12).fillColor('#93C5FD')
  .text('TP5 WordPress (Culture Digitale SDIA)  ·  TP6 PrestaShop (SDIA Tech Store)', ML, py, { width: CW });
py = doc.y + 6;
doc.font('sansItalic').fontSize(10.5).fillColor('#CBD5E1')
  .text('Édition synthétique officielle (40 pages A4) incluant le dossier thématique Sujet 5 et le guide de lancement', ML, py, { width: CW });

// Metadata card
const metaY = 588;
doc.roundedRect(ML, metaY, CW, 162, 6).fill('#112036');
doc.roundedRect(ML, metaY, CW, 162, 6).lineWidth(0.8).strokeColor('#284162').stroke();
const metaPairs = [
  ['Établissement', 'Université Moulay Ismaïl — Faculté des Sciences de Meknès'],
  ['Formation', 'Master Sciences des Données et Intelligence Artificielle (SDIA — S7)'],
  ['Module / Thème', 'Culture digitale — Sujet 5 : Économie numérique & de l’attention'],
  ['Année universitaire', '2026 – 2027  (Édition de synthèse : Décembre 2026)'],
  ['Statuts factuels audités', 'Portail Node.js : PASS  |  TP5 WordPress : PARTIAL  |  TP6 PrestaShop : BLOCKED'],
  ['Livrable compagnon', 'Présentation animée 3D PowerPoint (PRESENTATION_3D_TP5_TP6.pptx)'],
];
let my = metaY + 14;
for (const [k, v] of metaPairs) {
  doc.font('sansBold').fontSize(8.2).fillColor('#60A5FA').text(k.toUpperCase(), ML + 16, my, { width: 145 });
  doc.font('sans').fontSize(8.8).fillColor(C.white).text(v, ML + 166, my - 0.5, { width: CW - 182 });
  my += 23;
}
doc.font('sansBold').fontSize(8.2).fillColor('#94A3B8')
  .text('Document PDF vérifié  ·  40 pages A4  ·  Reproduction académique avec citations sourcées', ML, 796, { width: CW, align: 'center', lineBreak: false });

// ---------------------------------------------------------------------------
// PAGE 2: DÉDICACE, REMERCIEMENTS & FICHE SIGNALÉTIQUE
// ---------------------------------------------------------------------------
let y = beginPage({ section: 'Pages préliminaires', tocTitle: 'Dédicace, remerciements & fiche académique' });
y = pageHeading(y, 'Pages préliminaires', 'Dédicace & Remerciements', 'Cadre institutionnel et engagement d’intégrité scientifique');
y = h2(y, 'Dédicace');
y = p(y, 'À mes proches, dont le soutien constant, la patience et la confiance m’accompagnent tout au long de ce parcours universitaire en Master Sciences des Données et Intelligence Artificielle à la Faculté des Sciences de Meknès.');
y = p(y, 'À l’ensemble des étudiantes et étudiants du Département d’Informatique de l’Université Moulay Ismaïl qui conjuguent rigueur technique, curiosité scientifique et discernement critique face aux transformations contemporaines du numérique.');
y = p(y, 'À toutes celles et ceux qui considèrent que l’ingénierie logicielle ne se résume pas au déploiement rapide d’outils, mais exige la vérification empirique, la documentation honnête et le respect des droits fondamentaux.', { after: 14 });

y = h2(y, 'Remerciements');
y = p(y, 'J’exprime ma reconnaissance envers l’équipe pédagogique du module Culture digitale (Master SDIA-S7) à la Faculté des Sciences de Meknès (Université Moulay Ismaïl), ainsi qu’envers l’enseignant encadrant, pour le cadre méthodologique apporté autour du Sujet 5 consacré à l’économie numérique et à l’économie de l’attention.');
y = p(y, 'Ces deux travaux pratiques — WordPress pour la gestion éditoriale et PrestaShop pour le commerce électronique — offrent un terrain concret pour relier architectures logicielles, gouvernance des données, effets de réseau, sécurité applicative et captation de l’attention.');
y = p(y, 'Ma gratitude s’étend aux communautés open source (WordPress, PrestaShop, Symfony, Apache, PHP, MariaDB, Node.js, Express) et aux institutions internationales (OCDE, UNESCO, NIST, CISA, Commission européenne, CNIL, OMS Europe) dont les référentiels publics soutiennent l’analyse scientifique présentée ici.', { after: 14 });

y = h2(y, 'Fiche signalétique de l’édition synthétique (40 pages)');
y = drawTable(y,
  ['Rubrique', 'Information vérifiée'],
  [
    ['Titre', 'Conception, audit factuel et analyse comparative — TP5 WordPress, TP6 PrestaShop & Sujet 5'],
    ['Format & pagination', 'PDF A4 vectoriel, exactement 40 pages numérotées, typographie Liberation Serif/Sans/Mono'],
    ['Source de référence', 'Dépôt Culture Digitale SDIA (synthèse du rapport intégral 90 pages et des journaux d’audit)'],
    ['Étudiant / Groupe / Encadrant', 'À compléter avant remise officielle ([Nom Prénom] · [G1/G2] · [Enseignant])'],
    ['Dates des audits locaux', '17 décembre 2026 (TP6 PrestaShop), 18 décembre 2026 (TP5 WordPress), 24 décembre 2026 (Portail migré)'],
    ['Règle d’intégrité', 'Aucun résultat non vérifié n’est déclaré accompli ; aucun mot de passe ou secret n’est reproduit'],
  ],
  [145, CW - 145],
  { caption: 'Tableau 1 — Fiche signalétique du livrable synthétique de 40 pages.' }
);

y = callout(y, 'Engagement d’audit factuel', 'Chaque constat consigné dans cet ouvrage distingue explicitement ce qui est déployé et prouvé par artefacts binaires (captures PNG, tests HTTP, journaux) de ce qui demeure spécifié, incomplet ou bloqué par l’environnement technique.', { bg: C.emeraldSoft, bar: C.emerald });

// ---------------------------------------------------------------------------
// PAGE 3: RÉSUMÉ / ABSTRACT
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Pages préliminaires', tocTitle: 'Résumé & Abstract' });
y = pageHeading(y, 'Synthèse bilingue', 'Résumé & Abstract', 'Vue d’ensemble factuelle des réalisations, audits et conclusions');

y = h2(y, 'Résumé (Français)');
y = p(y, 'Ce rapport synthétique de 40 pages rassemble les résultats techniques, documentaires et critiques de deux travaux pratiques du module Culture digitale (Master SDIA-S7, Faculté des Sciences de Meknès, Université Moulay Ismaïl) : le TP5 consacré à un site éditorial WordPress (Culture Digitale SDIA) et le TP6 consacré à une boutique de commerce électronique PrestaShop (SDIA Tech Store). Il intègre également le dossier thématique du Sujet 5 (économie du numérique, GAFAM, capitalisme de surveillance, économie de l’attention, microtravail et débat sur la rémunération des données personnelles) ainsi que l’architecture du portail web migré sous Node.js, Express et EJS.');
y = p(y, 'Conformément à une démarche d’audit rigoureuse, le rapport confronte systématiquement la théorie des architectures CMS à la réalité des dépôts vérifiés. Pour le TP5, WordPress 7.2 est opérationnel localement sous XAMPP (Apache 2.4.71, PHP 8.3.37, MariaDB 10.11.19) avec le préfixe isolé tp5wp_, l’indexation publique désactivée (blog_public=0) et 12 captures PNG valides ; toutefois, le thème Twenty Twenty-Four, les rôles Éditeur/Auteur, WPForms Lite et Wordfence restent à finaliser (statut PARTIAL). Pour le TP6, l’inspection établit que PrestaShop n’est pas installé (pile PHP/Apache/MariaDB absente dans le conteneur Linux et téléchargement bloqué initialement ; statut BLOCKED, 0/19 captures), tout en corrigeant la compatibilité PHP 8.3.37 (viser PrestaShop 9.0 ou PHP 8.1) et le montant de la commande de test Fatima (1 258,20 MAD hors port).');
y = p(y, 'Enfin, le portail migré Node.js / Express / EJS propose 10 pages, 8 articles, un formulaire de contact durci (honeypot, limitation 5 requêtes / 10 min) et un centre de téléchargement sécurisé. Une étude comparative multicritère oppose WordPress, WooCommerce (HPOS) et PrestaShop afin d’éclairer les décisions d’architecture web et de gouvernance des données.', { after: 6 });
y = p(y, 'Mots-clés : WordPress, PrestaShop, CMS, e-commerce, LAMP/XAMPP, MariaDB, Symfony, Node.js, RBAC, RGPD, DMA, GAFAM, économie de l’attention, microtravail, audit factuel, Master SDIA.', { font: 'sansItalic', size: 8.6, color: C.muted, after: 14 });

doc.moveTo(ML, y).lineTo(W - MR, y).lineWidth(0.7).strokeColor(C.line).stroke();
y += 14;

y = h2(y, 'Abstract (English)');
y = p(y, 'This 40-page executive academic report synthesizes the technical, documentary, and critical findings of two laboratory projects completed within the Digital Culture module (Master SDIA-S7, Faculty of Sciences of Meknès, Moulay Ismaïl University): TP5, focused on a WordPress editorial website (Culture Digitale SDIA), and TP6, focused on a PrestaShop e-commerce storefront (SDIA Tech Store). It further integrates the Subject 5 thematic dossier covering the digital economy, GAFAM platforms, surveillance capitalism, the attention economy, ghost work, and the debate on personal data monetization, alongside the active Node.js/Express/EJS web portal.');
y = p(y, 'Following a strict factual-audit methodology, theoretical CMS architectures are systematically contrasted against verifiable project artifacts. For TP5, WordPress 7.2 operates locally on XAMPP (Apache 2.4.71, PHP 8.3.37, MariaDB 10.11.19) with an isolated tp5wp_ prefix, indexing disabled (blog_public=0), and 12 valid PNG captures, while remaining incomplete regarding the target theme, secondary roles, WPForms Lite, and Wordfence (status: PARTIAL). For TP6, evidence confirms PrestaShop is not installed (status: BLOCKED, 0/19 captures), resolving prior documentary contradictions, fixing the PHP 8.3 compatibility matrix (PrestaShop 9.0 or PHP 8.1), and correcting the Fatima test order subtotal to 1,258.20 MAD before shipping.');
y = p(y, 'The migrated Express/EJS portal delivers 10 pages, 8 articles, a hardened contact form, and path-traversal-safe report downloads. A multi-criteria benchmark contrasts WordPress, WooCommerce HPOS, and PrestaShop to guide sustainable architectural and data-governance decisions.', { after: 6 });
y = p(y, 'Keywords: WordPress, PrestaShop, CMS, e-commerce, Symfony, MariaDB, Node.js, Express, RBAC, GDPR, DMA, surveillance capitalism, attention economy, factual audit, Master SDIA.', { font: 'sansItalic', size: 8.6, color: C.muted });

// ---------------------------------------------------------------------------
// PAGE 4: PLACEHOLDER FOR DYNAMIC TABLE OF CONTENTS (filled at the end!)
// ---------------------------------------------------------------------------
beginPage({ section: 'Table des matières' });
const TOC_PAGE_INDEX = currentPageNum - 1; // 0-based index for switchToPage

// ---------------------------------------------------------------------------
// PAGE 5: ABRÉVIATIONS, FIGURES & TABLEAU DE BORD KPI
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Repères & Synthèse', tocTitle: 'Abréviations & Tableau de bord exécutif' });
y = pageHeading(y, 'Repères visuels', 'Abréviations & Tableau de bord exécutif', 'Indicateurs clés vérifiés de l’ensemble du projet académique');

const kw = (CW - 30) / 4;
kpiCard(ML, y, kw, 74, '12 / 14', 'Captures TP5', 'PNG valides sur disque', C.blue);
kpiCard(ML + kw + 10, y, kw, 74, '0 / 19', 'Captures TP6', 'PrestaShop non installé', C.red);
kpiCard(ML + (kw + 10) * 2, y, kw, 74, '10 pages', 'Portail Node.js', '8 articles + /contact durci', C.emerald);
kpiCard(ML + (kw + 10) * 3, y, kw, 74, '3 études', 'Sujet 5 Master', 'GAFAM, Attention, Données', C.amber);
y += 88;

y = h2(y, 'État synthétique par composant au 25 décembre 2026');
y = drawTable(y,
  ['Composant / Livrable', 'Statut factuel', 'Preuves principales', 'Actions restantes'],
  [
    ['Portail Culture Digitale SDIA (Express / EJS)', 'PASS', 'Serveur Node.js actif (port 3000), 10 pages, 8 articles, /contact protégé, /rapport PDF/PPTX', 'Renseigner nom/groupe sur la couverture avant soutenance'],
    ['TP5 WordPress local (XAMPP Windows)', 'PARTIAL', 'WP 7.2, préfixe tp5wp_, blog_public=0, 12 PNG valides (01–08, 11–14)', 'Activer Twenty Twenty-Four, créer Éditeur/Auteur, WPForms & Wordfence'],
    ['TP6 PrestaShop (SDIA Tech Store)', 'BLOCKED', '0 installation, 0 produit, 0 client, 0 capture ; PHP 8.3.37 documenté', 'Déployer PS 9.0 (ou Docker PHP 8.1) sur poste Windows et prendre 19 PNG'],
    ['Dossier Sujet 5 & Étude comparative', 'PASS', '3 études académiques sourcées, 36 références vérifiées', 'Aucune — prêt pour la soutenance orale'],
    ['Présentation animée 3D (.pptx)', 'PASS', '18 diapositives 16:9, transitions 3D p14:, animations séquentielles, graphiques', 'Vérifier les notes de présentation sous PowerPoint'],
  ],
  [145, 62, 148, CW - 355],
  { caption: 'Tableau 2 — Synthèse factuelle de l’avancement par composant.' }
);

y = h2(y, 'Principales abréviations et acronymes');
const abbrs = [
  ['ACL / RBAC', 'Access Control List / Role-Based Access Control'],
  ['API / REST', 'Application Programming Interface / Representational State Transfer'],
  ['CMS / FSE', 'Content Management System / Full Site Editing (WordPress)'],
  ['CSRF / XSS', 'Cross-Site Request Forgery / Cross-Site Scripting'],
  ['DMA / RGPD', 'Digital Markets Act / Règlement général sur la protection des données'],
  ['GAFAM', 'Google (Alphabet), Apple, Facebook (Meta), Amazon, Microsoft'],
  ['HPOS', 'High-Performance Order Storage (WooCommerce)'],
  ['HT / TTC / TVA', 'Hors taxes / Toutes taxes comprises / Taxe sur la valeur ajoutée'],
  ['LAMP / XAMPP', 'Linux (ou Cross-Platform), Apache, MariaDB/MySQL, PHP'],
  ['MAD', 'Dirham marocain (code ISO 4217)'],
  ['MVC / ORM', 'Modèle–Vue–Contrôleur / Object-Relational Mapping'],
  ['NIST / CISA', 'Référentiels américains de cybersécurité (CSF 2.0)'],
  ['RTB', 'Real-Time Bidding (enchères publicitaires en temps réel)'],
  ['SEO / WCAG', 'Search Engine Optimization / Web Content Accessibility Guidelines'],
  ['TCO', 'Total Cost of Ownership (coût total de possession)'],
  ['UMI / SDIA', 'Université Moulay Ismaïl / Master Sciences des Données et IA'],
];
y = drawTable(y,
  ['Sigle', 'Définition', 'Sigle', 'Définition'],
  Array.from({ length: 8 }, (_, i) => [abbrs[i][0], abbrs[i][1], abbrs[i + 8][0], abbrs[i + 8][1]]),
  [78, 170, 78, CW - 326],
  { fontSize: 7.4, padY: 4, caption: 'Tableau 3 — Glossaire synthétique des principaux sigles techniques et réglementaires.' }
);

// ---------------------------------------------------------------------------
// PAGE 6: PARTIE I — INTRODUCTION GÉNÉRALE (1/2)
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie I · Introduction générale', tocTitle: 'Partie I — Introduction générale' });
y = pageHeading(y, 'Partie I · Introduction', 'Contexte numérique, CMS et problématique', 'Du web documentaire aux écosystèmes de plateformes');

y = h2(y, '1.1 L’économie numérique et la rareté de l’attention');
y = p(y, 'L’essor conjoint de l’informatique en nuage, de la mobilité permanente et de l’intelligence artificielle a profondément redéfini la circulation de l’information et la création de valeur. Comme le formulait dès 1971 Herbert A. Simon, une abondance d’information engendre mécaniquement une pauvreté d’attention. Dans ce contexte, les sites web, les portails universitaires et les boutiques marchandes ne rivalisent plus uniquement sur la qualité de leur offre technique, mais également sur leur capacité à capter, structurer et préserver l’attention humaine de manière éthique et soutenable.');

y = h2(y, '1.2 Transformation digitale des organisations et des universités');
y = p(y, 'Pour les établissements d’enseignement supérieur comme l’Université Moulay Ismaïl, disposer d’une présence numérique maîtrisée répond à un triple impératif : diffuser des connaissances fiables et accessibles (science ouverte, pédagogie active), garantir la souveraineté et la protection des données étudiantes, et former des ingénieurs capables d’auditer les systèmes qu’ils déploient. Les systèmes de gestion de contenu (CMS) open source occupent une place centrale dans cette transformation car ils abaissent le coût d’entrée tout en permettant une inspection transparente du code.');

y = h2(y, '1.3 Problématique et objectifs pédagogiques');
y = callout(y, 'Problématique directrice', 'Dans quelle mesure deux CMS open source complémentaires — WordPress pour la publication éditoriale (TP5) et PrestaShop pour le commerce électronique transactionnel (TP6) — permettent-ils de concilier accessibilité technique, sécurité applicative, rigueur architecturale et responsabilité socio-économique à l’ère de l’économie de l’attention ?', { bg: C.blueSoft, bar: C.blue });

y = bullets(y, [
  { lead: 'Maîtrise architecturale :', body: 'comprendre le fonctionnement interne LAMP/XAMPP, les modèles relationnels MariaDB, les hooks, thèmes, extensions et modules.' },
  { lead: 'Administration et gouvernance :', body: 'appliquer le principe du moindre privilège (RBAC/ACL), séparer contenus, médias, rôles et paramètres système.' },
  { lead: 'Audit factuel et probatoire :', body: 'confronter systématiquement les déclarations documentaires aux preuves matérielles (captures PNG, fiches techniques, calculs financiers, compatibilités PHP).' },
  { lead: 'Mise en perspective critique :', body: 'relier les choix techniques CMS aux dynamiques des GAFAM, du capitalisme de surveillance et de la protection des données (RGPD, DMA).' },
]);

y = h2(y, '1.4 Protocole méthodologique de vérification');
y = p(y, 'L’évaluation présentée dans cet ouvrage repose sur quatre garde-fous : (1) inspection directe des fichiers et journaux sans supposition optimiste ; (2) contrôle binaire des captures d’écran (en-têtes PNG, dimensions exactes, poids) ; (3) vérification croisée des formules tarifaires (HT, remises, TVA, frais de port) et des matrices de compatibilité logicielles officielles ; (4) anonymisation systématique de tout secret ou identifiant sensible avant archivage ou partage.');

// ---------------------------------------------------------------------------
// PAGE 7: INTRODUCTION GÉNÉRALE (2/2) — SCHÉMA VECTORIEL
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie I · Introduction générale' });
y = pageHeading(y, 'Partie I · Architecture globale', 'Panorama des trois environnements du projet', 'Complémentarité entre WordPress local, PrestaShop et le portail migré Node.js');

y = p(y, 'Le projet académique réunit trois architectures web distinctes mais complémentaires. Le schéma ci-dessous met en évidence la séparation entre les piles LAMP/XAMPP classiques (PHP/Apache/MariaDB), conçues pour l’exécution des TP5 et TP6 sous Windows, et la pile moderne Node.js / Express / EJS utilisée pour publier le portail Culture Digitale SDIA et ses livrables.');

// Vector Architecture Diagram
const diagY = y + 6;
const diagH = 225;
doc.roundedRect(ML, diagY, CW, diagH, 6).fill(C.bgSoft);
doc.roundedRect(ML, diagY, CW, diagH, 6).lineWidth(0.7).strokeColor(C.line).stroke();
doc.font('sansBold').fontSize(8.5).fillColor(C.navy).text('FIGURE 1 — ARCHITECTURE COMPARÉE DES TROIS PILES DU PROJET MASTER SDIA-S7', ML, diagY + 10, { width: CW, align: 'center' });

const cols = [
  { title: 'TP5 · WordPress 7.2', sub: 'XAMPP Windows (PARTIAL)', color: C.blue, boxes: ['Client Navigateur (HTTP)', 'Apache 2.4.71 + PHP 8.3.37', 'Core WP + Gutenberg + Thème', 'MariaDB 10.11.19 (tp5wp_*)'] },
  { title: 'TP6 · PrestaShop 8 / 9', sub: 'XAMPP / Docker (BLOCKED)', color: C.amber, boxes: ['Front-Office & Back-Office', 'Apache + PHP 8.1 ou 8.3/8.4', 'Symfony + MVC Legacy + Hooks', 'MariaDB (sdia_tech_store_db)'] },
  { title: 'Portail Migré SDIA', sub: 'Node.js v22 / Express (PASS)', color: C.emerald, boxes: ['Navigateur Responsive (CSS)', 'Express 4.21 + Sécurité HTTP', 'EJS Templates + data/*.js', 'PDF / PPTX / Mémoire session'] },
];
const colW = 145;
const gapX = (CW - 32 - colW * 3) / 2;
cols.forEach((col, i) => {
  const cx = ML + 16 + i * (colW + gapX);
  doc.roundedRect(cx, diagY + 34, colW, 174, 5).fill(C.white);
  doc.roundedRect(cx, diagY + 34, colW, 174, 5).lineWidth(0.8).strokeColor(col.color).stroke();
  doc.roundedRect(cx, diagY + 34, colW, 30, 5).fill(col.color);
  doc.rect(cx, diagY + 56, colW, 8).fill(col.color);
  doc.font('sansBold').fontSize(8.5).fillColor(C.white).text(col.title, cx + 6, diagY + 41, { width: colW - 12, align: 'center', lineBreak: false });
  doc.font('sans').fontSize(6.6).fillColor('#F1F5F9').text(col.sub, cx + 6, diagY + 53, { width: colW - 12, align: 'center', lineBreak: false });

  col.boxes.forEach((bText, bi) => {
    const by = diagY + 76 + bi * 32;
    doc.roundedRect(cx + 10, by, colW - 20, 22, 3).fill(C.bgSoft);
    doc.roundedRect(cx + 10, by, colW - 20, 22, 3).lineWidth(0.4).strokeColor(C.line).stroke();
    doc.font('sansBold').fontSize(6.8).fillColor(C.navy).text(bText, cx + 13, by + 7, { width: colW - 26, align: 'center', lineBreak: false });
    if (bi < 3) {
      doc.moveTo(cx + colW / 2, by + 22).lineTo(cx + colW / 2, by + 32).lineWidth(0.9).strokeColor(col.color).stroke();
      doc.polygon([cx + colW / 2 - 2.5, by + 29], [cx + colW / 2 + 2.5, by + 29], [cx + colW / 2, by + 32.5]).fill(col.color);
    }
  });
});
y = diagY + diagH + 18;

y = h2(y, 'Typologie des systèmes de gestion de contenu (CMS)');
y = drawTable(y,
  ['Catégorie', 'Exemples majeurs', 'Force principale', 'Limite structurelle'],
  [
    ['CMS éditorial monolithique', 'WordPress, Drupal, Joomla', 'Déploiement rapide, écosystème massif, FSE intuitif', 'Multiplication des plugins, surface d’attaque élargie'],
    ['CMS e-commerce dédié', 'PrestaShop, Magento, OpenCart', 'Catalogue, taxes, commandes, transporteurs natifs', 'Complexité technique, montée de version délicate'],
    ['CMS headless / API-first', 'Strapi, Directus, Contentful', 'Découplage front/back, performance omnicanale', 'Effort initial de développement front-end supérieur'],
    ['Portail SSR léger / statique', 'Express + EJS, Astro, Next.js', 'Rapidité, sécurité accrue, faible empreinte mémoire', 'Absence de back-office éditorial sans module dédié'],
  ],
  [115, 110, 138, CW - 363],
  { caption: 'Tableau 4 — Positionnement comparatif des grandes familles d’architectures web contemporaines.' }
);

y = h2(y, 'Organisation de l’ouvrage (40 pages)');
y = bullets(y, [
  { lead: 'Partie II (pages 8–17) :', body: 'TP5 WordPress — architecture, XAMPP, sécurité, 12 captures PNG auditées, anomalies et bilan.' },
  { lead: 'Partie III (pages 18–25) :', body: 'TP6 PrestaShop — architecture Symfony, compatibilité PHP 8.3, spécifications SDIA Tech Store et statut BLOCKED.' },
  { lead: 'Partie IV (pages 26–27) :', body: 'Étude comparative multicritère WordPress / WooCommerce HPOS / PrestaShop et TCO sur 3 ans.' },
  { lead: 'Partie V (pages 28–32) :', body: 'Dossier Sujet 5 — GAFAM, capitalisme de surveillance, économie de l’attention, microtravail et débat données.' },
  { lead: 'Partie VI & Annexes (pages 33–40) :', body: 'Portail Node.js, guides de lancement, analyse critique, conclusion, inventaires, extraits de code et bibliographie.' },
]);

// ---------------------------------------------------------------------------
// PAGE 8: PARTIE II — DIVIDER TP5 WORDPRESS
// ---------------------------------------------------------------------------
partDivider(
  'Partie II  ·  Travaux Pratiques TP5',
  'WordPress : Culture Digitale SDIA',
  'Conception, administration locale sous XAMPP, contrôle d’accès RBAC et audit visuel des 12 captures d’écran',
  ASSETS.wp3d,
  [
    { kicker: 'Environnement vérifié', stat: 'WP 7.2', desc: 'Apache 2.4.71 · PHP 8.3.37\nMariaDB 10.11.19 · tp5wp_', color: C.blue },
    { kicker: 'Preuves visuelles', stat: '12 PNG', desc: '10 captures desktop 1100×700\n+ 2 captures mobiles prototype', color: C.cyan },
    { kicker: 'Statut d’audit', stat: 'PARTIAL', desc: 'Socle sain mais extensions\net rôles secondaires restants', color: C.amber },
  ],
  'Partie II — TP5 : WordPress (Culture Digitale SDIA)'
);

// ---------------------------------------------------------------------------
// PAGE 9: TP5 — ARCHITECTURE & BASE DE DONNÉES
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 1', 'Architecture technique et modèle de données', 'Fonctionnement interne de WordPress, cycle de requête et tables tp5wp_');

y = p(y, 'WordPress repose sur une architecture PHP modulaire pilotée par événements (hooks : actions et filtres). Cette extensibilité remarquable explique son adoption mondiale, mais impose une discipline stricte dans le choix du thème et des extensions. Toute requête HTTP entrante est aiguillée vers le contrôleur frontal index.php, qui charge la configuration wp-config.php, initialise la base relationnelle via $wpdb, exécute les extensions actives puis résout le gabarit de rendu grâce à la hiérarchie de thèmes.');

// Vector WordPress Request Lifecycle
const ly = y + 2;
doc.roundedRect(ML, ly, CW, 94, 5).fill(C.bgSoft);
doc.roundedRect(ML, ly, CW, 94, 5).lineWidth(0.6).strokeColor(C.line).stroke();
doc.font('sansBold').fontSize(7.8).fillColor(C.navy).text('FIGURE 2 — CYCLE DE TRAITEMENT D’UNE REQUÊTE HTTP DANS WORDPRESS (TP5)', ML, ly + 8, { width: CW, align: 'center' });
const steps = [
  ['1. Navigateur', 'GET /articles/...'],
  ['2. Apache', '.htaccess / mod_rewrite'],
  ['3. Bootstrap', 'index.php + wp-config'],
  ['4. Hooks & BDD', 'Plugins + tp5wp_*'],
  ['5. Rendu FSE', 'Thème blocs / HTML'],
];
const sw = 82;
const sgap = (CW - 32 - sw * 5) / 4;
steps.forEach(([st, sub], idx) => {
  const sx = ML + 16 + idx * (sw + sgap);
  doc.roundedRect(sx, ly + 30, sw, 48, 4).fill(idx === 3 ? C.navy : C.white);
  doc.roundedRect(sx, ly + 30, sw, 48, 4).lineWidth(0.7).strokeColor(C.blue).stroke();
  doc.font('sansBold').fontSize(7.4).fillColor(idx === 3 ? C.white : C.navy).text(st, sx + 4, ly + 40, { width: sw - 8, align: 'center', lineBreak: false });
  doc.font('sans').fontSize(6.5).fillColor(idx === 3 ? '#CBD5E1' : C.muted).text(sub, sx + 4, ly + 56, { width: sw - 8, align: 'center' });
  if (idx < 4) {
    doc.moveTo(sx + sw, ly + 54).lineTo(sx + sw + sgap, ly + 54).lineWidth(1.1).strokeColor(C.blue).stroke();
    doc.polygon([sx + sw + sgap - 4, ly + 51], [sx + sw + sgap - 4, ly + 57], [sx + sw + sgap, ly + 54]).fill(C.blue);
  }
});
y = ly + 106;

y = h2(y, 'Schéma relationnel fondamental (préfixe isolé tp5wp_)');
y = p(y, 'Le choix d’un préfixe non standard (tp5wp_ au lieu de wp_) lors de l’installation locale limite les collisions multi-sites et décourage certains scripts d’injection SQL automatisés. Le cœur s’organise autour de 12 tables principales en interclassement utf8mb4 :', { after: 4 });
y = drawTable(y,
  ['Table MariaDB', 'Rôle fonctionnel', 'Clés / Relations notables'],
  [
    ['tp5wp_posts', 'Articles, pages, révisions, pièces jointes, menus, modèles FSE', 'post_author → tp5wp_users.ID ; post_type'],
    ['tp5wp_postmeta', 'Métadonnées extensibles clé/valeur (SEO, champs personnalisés)', 'post_id → tp5wp_posts.ID (modèle EAV)'],
    ['tp5wp_users', 'Comptes inscrits, identifiants et empreintes de mots de passe', 'ID (clé primaire), user_login, user_email'],
    ['tp5wp_usermeta', 'Rôles sérialisés (tp5wp_capabilities), préférences éditeur', 'user_id → tp5wp_users.ID'],
    ['tp5wp_terms / _taxonomy', 'Catégories, étiquettes et taxonomies personnalisées', 'term_id ↔ term_taxonomy_id'],
    ['tp5wp_term_relationships', 'Table de jonction contenu ↔ taxonomie (N:N)', '(object_id, term_taxonomy_id)'],
    ['tp5wp_options', 'Réglages globaux, thème actif, blog_public, permaliens', 'option_name (index unique)'],
    ['tp5wp_comments / _meta', 'Commentaires, statuts de modération et métadonnées', 'comment_post_ID → tp5wp_posts.ID'],
  ],
  [126, 204, CW - 330],
  { fontSize: 7.4, padY: 3.5, caption: 'Tableau 5 — Tables relationnelles clés de la base wordpress_sdia (préfixe tp5wp_).' }
);

y = h2(y, 'Éditeur de blocs Gutenberg et Full Site Editing (FSE)');
y = p(y, 'Depuis WordPress 5.0 puis les générations 6.x/7.x, l’édition repose sur des blocs structurés stockés sous forme de commentaires HTML sémantiques dans post_content. Le Full Site Editing (thèmes à blocs comme Twenty Twenty-Four) étend cette approche à l’en-tête, au pied de page et aux gabarits grâce au fichier déclaratoire theme.json, centralisant palette colorimétrique, échelle typographique et espacements responsives.');

y = callout(y, 'Observation sur le modèle EAV (postmeta)', 'La table postmeta offre une souplesse immédiate pour les extensions, mais peut pénaliser les performances lors de jointures massives. Pour un site éditorial SDIA (quelques dizaines de contenus), l’impact reste négligeable ; sur un catalogue marchand de plusieurs milliers de références, un schéma relationnel typé (comme PrestaShop) s’avère plus prévisible.', { bg: C.bgSoft, bar: C.navy });

// ---------------------------------------------------------------------------
// PAGE 10: TP5 — XAMPP, CONFIGURATION & SÉCURITÉ SYSTÈME
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 2', 'Installation XAMPP, configuration et durcissement', 'Paramètres locaux vérifiés le 18 décembre 2026 (sans exposition de secrets)');

y = p(y, 'L’environnement TP5 a été déployé localement sous Windows via la suite XAMPP, permettant d’exécuter Apache, MariaDB et PHP dans un bac à sable isolé avant toute mise en ligne. Conformément aux bonnes pratiques de sécurité académique, aucune valeur secrète (mot de passe, clé de salage) n’est consignée dans le présent rapport.');

y = drawTable(y,
  ['Paramètre technique', 'Valeur constatée lors de l’audit', 'Conformité / Remarque'],
  [
    ['Serveur HTTP', 'Apache 2.4.71 (XAMPP Windows)', 'Opérationnel sur localhost:80'],
    ['Interpréteur PHP', 'PHP 8.3.37', 'Extensions curl, gd, intl, mbstring, zip actives'],
    ['Base de données', 'MariaDB 10.11.19 — wordpress_sdia', 'Interclassement utf8mb4 ; préfixe isolé tp5wp_'],
    ['Version WordPress', 'WordPress 7.2 (branche locale installée)', 'Accès front & back-office HTTP 200'],
    ['URL locale', 'http://localhost/wordpress/', 'Permaliens incluant /index.php/ (à simplifier)'],
    ['Visibilité moteurs', 'blog_public = 0 (noindex actif)', 'Conforme : site local de TP non indexé'],
    ['Compte administrateur', 'admin_sdia (rôle unique présent)', 'Mot de passe stocké localement hors dépôt Git'],
    ['Thème actif constaté', 'ipsum (thème à blocs)', 'Écart : Twenty Twenty-Four était attendu'],
    ['Extensions actives', 'Aucune (WPForms Lite & Wordfence absents)', 'À installer pour clore les captures 09 & 10'],
  ],
  [125, 195, CW - 320],
  { caption: 'Tableau 6 — Fiche technique auditée du site local WordPress TP5 (18 décembre 2026).' }
);

y = h2(y, 'Durcissement recommandé de wp-config.php et des réglages');
y = drawCodeBox(y, 'Extrait sécurisé — wp-config.php (valeurs secrètes masquées)', `define('DB_NAME',     'wordpress_sdia');
define('DB_USER',     '<utilisateur_local_non_root>');
define('DB_PASSWORD', '<secret_stocke_hors_depot>');
define('DB_CHARSET',  'utf8mb4');
$table_prefix = 'tp5wp_';

define('DISALLOW_FILE_EDIT', true);   // Bloque l'éditeur PHP dans wp-admin
define('WP_DEBUG',           false);  // Jamais d'erreurs détaillées en production
define('WP_DEBUG_LOG',       true);   // Journalisation côté serveur si besoin
define('FORCE_SSL_ADMIN',    true);   // Recommandé dès passage en HTTPS`);

y = h2(y, 'Bonnes pratiques de sauvegarde et d’hygiène');
y = bullets(y, [
  { lead: 'Sauvegarde 3-2-1 locale :', body: 'exporter régulièrement wordpress_sdia au format SQL via phpMyAdmin et dupliquer le dossier htdocs/wordpress/ hors du dépôt Git avant chaque mise à jour majeure.' },
  { lead: 'Nettoyage des fichiers par défaut :', body: 'retirer les extensions inactives (Hello Dolly, etc.) et maintenir WordPress, le thème et les plugins à jour pour combler les vulnérabilités connues.' },
  { lead: 'Permaliens propres :', body: 'remplacer la structure /index.php/%postname%/ par /%postname%/ via Réglages → Permaliens afin d’améliorer la lisibilité des URL et le référencement.' },
]);

// ---------------------------------------------------------------------------
// PAGE 11: TP5 — CAPTURES TABLEAU DE BORD & PAGES
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 3', 'Tableau de bord et gestion des pages', 'Preuves visuelles authentiques extraites de l’instance WordPress locale');
y = p(y, 'Le tableau de bord WordPress centralise l’accès rapide aux contenus (articles, pages, médias), aux commentaires, à l’apparence, aux extensions, aux utilisateurs et aux réglages généraux. Les deux captures réelles ci-dessous témoignent d’un socle administratif fonctionnel mais encore en configuration initiale.');
y = drawImageCard(y, ASSETS.cap02, CW, 215, 'Figure 3 — Capture réelle 02_tableau_de_bord.png : interface d’administration WordPress 7.2 (1100 × 700 px).');
y = drawImageCard(y, ASSETS.cap03, CW, 215, 'Figure 4 — Capture réelle 03_pages_wordpress.png : liste des pages présentes dans l’instance locale (1100 × 700 px).');
y = callout(y, 'Constat factuel sur les pages', 'L’audit du 18 décembre 2026 relève deux pages de démarrage par défaut au lieu des cinq pages cibles (Accueil, À propos, Formations, Galerie, Contact). Ces cinq pages — enrichies de cinq dossiers thématiques Sujet 5 — ont toutefois été intégralement rédigées et déployées sur le portail migré Node.js / Express.', { bg: C.amberSoft, bar: C.amber });

// ---------------------------------------------------------------------------
// PAGE 12: TP5 — ÉDITION & ARTICLES
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 4', 'Édition de contenu et gestion des articles', 'Découverte de l’éditeur Gutenberg et structuration éditoriale');
y = p(y, 'Contrairement aux pages (contenus intemporels et hiérarchiques : Accueil, À propos, Contact), les articles (posts) obéissent à une logique chronologique et sont classés par catégories et étiquettes. L’éditeur Gutenberg découpe chaque contenu en blocs autonomes (titres, paragraphes, images, citations, colonnes), favorisant la cohérence visuelle et la réutilisation.');
y = drawImageCard(y, ASSETS.cap04, CW, 245, 'Figure 5 — Capture réelle 04_edition_page.png : édition d’une page dans l’interface Gutenberg.');
y = drawImageCard(y, ASSETS.cap05, CW, 235, 'Figure 6 — Capture réelle 05_articles.png : écran de gestion des articles (un article par défaut observé).');
y = p(y, 'Règle éditoriale appliquée sur le portail Culture Digitale SDIA : respecter strictement la hiérarchie des titres (un seul H1 par vue, puis H2/H3 ordonnés), rédiger un extrait explicite (excerpt) de 140 à 160 caractères pour les méta-descriptions, et renseigner systématiquement les attributs alt des images afin de respecter les recommandations d’accessibilité WCAG 2.1.');

// ---------------------------------------------------------------------------
// PAGE 13: TP5 — CATÉGORIES, MENUS & TAXONOMIE
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 5', 'Catégories, menus et architecture de navigation', 'Organisation taxonomique et repérage utilisateur');
y = p(y, 'Une architecture de l’information lisible limite la charge cognitive et s’oppose aux interfaces de captation désordonnées (dark patterns). WordPress distingue deux taxonomies natives : les catégories (hiérarchiques, thématiques) et les étiquettes (transversales, non hiérarchiques).');
y = drawImageCard(y, ASSETS.cap06, CW, 235, 'Figure 7 — Capture réelle 06_categories.png : interface de gestion des catégories WordPress.');
y = drawImageCard(y, ASSETS.cap07, CW, 235, 'Figure 8 — Capture réelle 07_menus.png : interface de configuration des menus de navigation.');
y = p(y, 'Sur le portail cible, six catégories initiales (Intelligence artificielle, Économie numérique, Attention et société, Data Science, Cybersécurité, Culture numérique) sont complétées par la taxonomie Sujet 5 afin de relier les articles théoriques aux cinq pages d’étude accessibles depuis la barre principale.');

// ---------------------------------------------------------------------------
// PAGE 14: TP5 — UTILISATEURS, RBAC & SÉCURITÉ
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 6', 'Gestion des utilisateurs, rôles et RBAC', 'Principe du moindre privilège et surface de sécurité applicative');
y = drawImageCard(y, ASSETS.cap11, CW, 225, 'Figure 9 — Capture réelle 11_utilisateurs.png : un seul compte Administrateur (admin_sdia) présent lors de l’audit.');

y = h2(y, 'Matrice des cinq rôles natifs WordPress (RBAC)');
y = drawTable(y,
  ['Rôle', 'Publier ses articles', 'Modifier les pages', 'Gérer extensions / thèmes', 'Gérer utilisateurs'],
  [
    ['Administrateur', 'Oui', 'Oui', 'Oui', 'Oui'],
    ['Éditeur', 'Oui (tous)', 'Oui (toutes)', 'Non', 'Non'],
    ['Auteur', 'Oui (les siens)', 'Non', 'Non', 'Non'],
    ['Contributeur', 'Soumettre (relecture)', 'Non', 'Non', 'Non'],
    ['Abonné', 'Non (lecture/profil)', 'Non', 'Non', 'Non'],
  ],
  [95, 100, 95, 115, CW - 405],
  { caption: 'Tableau 7 — Séparation des capacités RBAC recommandée pour l’équipe éditoriale SDIA.' }
);

y = h2(y, 'Risques majeurs et mesures défensives (OWASP / NIST CSF 2.0)');
y = bullets(y, [
  { lead: 'Force brute & énumération :', body: 'noms d’utilisateurs prévisibles à éviter, mots de passe longs et uniques, limitation des tentatives via Wordfence.' },
  { lead: 'Formulaires exposés au spam :', body: 'validation stricte côté serveur, champ piège invisible (honeypot), limitation de débit et jetons anti-CSRF.' },
  { lead: 'Extensions obsolètes :', body: 'chaque plugin tiers augmente la surface d’attaque PHP/JS ; limiter le parc à l’essentiel (WPForms Lite, Wordfence).' },
]);

// ---------------------------------------------------------------------------
// PAGE 15: TP5 — APPARENCE & RENDU MOBILE
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 7', 'Apparence, thème actif et ergonomie mobile', 'Comparaison entre le thème local ipsum et le prototype mobile sur mesure');
y = drawImageCard(y, ASSETS.cap12, CW, 230, 'Figure 10 — Capture réelle 12_apparence.png : thème à blocs actif dans l’administration locale.');

// Two mobile screenshots side by side
const mw = (CW - 18) / 2;
doc.font('sansBold').fontSize(9.5).fillColor(C.navy).text('Rendu mobile du prototype sur mesure (captures 13 et 14)', ML, y, { width: CW });
y += 14;
const y1 = drawImageCard(y, ASSETS.cap13, mw, 260, 'Figure 11 — 13_accueil_mobile.png : vue mobile accueil.', { x: ML });
const y2 = drawImageCard(y, ASSETS.cap14, mw, 260, 'Figure 12 — 14_menu_mobile.png : tiroir de navigation mobile.', { x: ML + mw + 18 });
y = Math.max(y1, y2) + 4;

y = callout(y, 'Analyse responsive', 'Les captures 13 et 14 confirment la pertinence d’un menu tiroir accessible (aria-expanded, navigation clavier) sur écran étroit. Avant soutenance sur l’instance WordPress XAMPP, il convient d’activer Twenty Twenty-Four et de contrôler l’absence de débordement horizontal à 375 px de largeur.', { bg: C.blueSoft, bar: C.blue });

// ---------------------------------------------------------------------------
// PAGE 16: TP5 — ACCUEIL, EXTENSIONS & INVENTAIRE CAPTURES
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 8', 'Front-office initial et état des extensions', 'Audit complet des captures 01 et 08 et synthèse binaire');
const hw = (CW - 16) / 2;
const cy1 = drawImageCard(y, ASSETS.cap01, hw, 190, 'Figure 13 — 01_accueil.png : front-office de démarrage.', { x: ML });
const cy2 = drawImageCard(y, ASSETS.cap08, hw, 190, 'Figure 14 — 08_extensions.png : écran des extensions.', { x: ML + hw + 16 });
y = Math.max(cy1, cy2) + 8;

y = h2(y, 'Bilan des 14 captures attendues pour le TP5');
y = drawTable(y,
  ['Plage de captures', 'Contenu visé', 'Présence disque', 'Commentaire d’audit'],
  [
    ['01 à 08 (8 PNG)', 'Accueil, Dashboard, Pages, Édition, Articles, Catégories, Menus, Extensions', 'PRÉSENT (8/8)', 'Images PNG valides 1100 × 700 px (instance initiale)'],
    ['09_wpforms.png', 'Formulaire de contact WPForms Lite', 'ABSENT (0/1)', 'Extension WPForms Lite non installée au 18/12/2026'],
    ['10_wordfence.png', 'Pare-feu & scan Wordfence Security', 'ABSENT (0/1)', 'Extension Wordfence non installée au 18/12/2026'],
    ['11 à 12 (2 PNG)', 'Utilisateurs & Apparence (thèmes)', 'PRÉSENT (2/2)', 'Un seul compte admin ; thème ipsum actif'],
    ['13 à 14 (2 PNG)', 'Accueil mobile & menu mobile', 'PRÉSENT (2/2)', 'Captures du prototype de thème responsive'],
  ],
  [92, 175, 86, CW - 353],
  { caption: 'Tableau 8 — Couverture réelle des captures d’écran TP5 (12 présentes sur 14 attendues).' }
);

y = callout(y, 'Qualité des médias & optimisation web', 'Les 6 photographies éditoriales du portail (public/images/*.jpg, poids total ~1,3 Mo) illustrent l’intelligence artificielle, l’économie numérique, l’attention, la data science, la cybersécurité et l’apprentissage collaboratif. Le chargement paresseux (loading="lazy") et la définition explicite des dimensions évitent le décalage de mise en page (CLS).', { bg: C.emeraldSoft, bar: C.emerald });

// ---------------------------------------------------------------------------
// PAGE 17: TP5 — TESTS, ANOMALIES & BILAN
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie II · TP5 WordPress' });
y = pageHeading(y, 'TP5 · Chapitre 9', 'Tests fonctionnels, anomalies et bilan TP5', 'Synthèse rigoureuse avant passation vers le TP6');

y = drawTable(y,
  ['ID Test', 'Vérification effectuée', 'Résultat', 'Constat observé'],
  [
    ['TP5-01', 'Accès front-office /wordpress/', 'PASS', 'HTTP 200 vérifié sur serveur local XAMPP'],
    ['TP5-02', 'Connexion wp-admin (admin_sdia)', 'PASS', 'Tableau de bord accessible et fonctionnel'],
    ['TP5-03', 'Isolation base tp5wp_ & utf8mb4', 'PASS', 'Tables isolées dans wordpress_sdia'],
    ['TP5-04', 'Désactivation indexation (blog_public=0)', 'PASS', 'Option active conforme à un environnement local'],
    ['TP5-05', 'Présence des 5 pages & 3 articles cibles', 'PARTIAL', 'Sur portail Node.js : PASS ; sur WP local : à importer'],
    ['TP5-06', 'Rôles secondaires (Éditeur / Auteur)', 'PENDING', 'Non créés dans WP local au 18/12/2026'],
    ['TP5-07', 'WPForms Lite (capture 09)', 'PENDING', 'Extension non installée dans WP local'],
    ['TP5-08', 'Wordfence Security (capture 10)', 'PENDING', 'Extension non installée dans WP local'],
    ['TP5-09', 'Rendu responsive mobile', 'PASS*', 'Validé sur prototype mobile (captures 13–14) & portail migré'],
  ],
  [54, 165, 62, CW - 281],
  { caption: 'Tableau 9 — Matrice des tests TP5 WordPress (statut global : PARTIAL).' }
);

y = h2(y, 'Anomalies documentaires identifiées et corrections apportées');
y = bullets(y, [
  { lead: 'Divergence thème actif :', body: 'le guide mentionnait Twenty Twenty-Four alors que le site local utilise ipsum. Correction : consigner explicitement l’écart et documenter la bascule propre dans le guide de lancement (page 34).' },
  { lead: 'Structure des permaliens :', body: 'la présence de /index.php/ traduit un réglage par défaut sous Apache ; il suffit de réenregistrer le format Titre de la publication.' },
  { lead: 'Nommage et intégrité DOCX :', body: 'le contrôle de l’archive initiale a permis de vérifier la validité binaire de tous les livrables PDF/DOCX finaux produits ensuite par Node.js.' },
]);

y = h2(y, 'Plan de clôture TP5 en 5 actions courtes (poste Windows)');
y = bullets(y, [
  'Exporter la sauvegarde SQL wordpress_sdia et copier htdocs/wordpress/ hors du dépôt Git.',
  'Activer Twenty Twenty-Four et passer les permaliens en /%postname%/.',
  'Installer et configurer WPForms Lite puis Wordfence Security ; prendre 09_wpforms.png et 10_wordfence.png.',
  'Créer un compte Éditeur et un compte Auteur distincts et tester leurs restrictions d’accès.',
  'Publier les 5 pages et les 3 études Sujet 5 déjà rédigées sur le portail Culture Digitale SDIA.',
], { dotColor: C.emerald });

// ---------------------------------------------------------------------------
// PAGE 18: PARTIE III — DIVIDER TP6 PRESTASHOP
// ---------------------------------------------------------------------------
partDivider(
  'Partie III  ·  Travaux Pratiques TP6',
  'PrestaShop : SDIA Tech Store',
  'Architecture Symfony hybride, matrice de compatibilité PHP 8.3, spécifications catalogue et audit factuel du blocage',
  ASSETS.ps3d,
  [
    { kicker: 'Statut constaté', stat: 'BLOCKED', desc: 'Non installé (pile PHP/Apache/\nMariaDB absente dans Linux)', color: C.red },
    { kicker: 'Compatibilité PHP', stat: 'PS 9.0', desc: 'PS 8.0–8.2 limité à PHP 8.1 ;\nPS 9.0 supporte PHP 8.1–8.4', color: C.amber },
    { kicker: 'Calcul corrigé', stat: '1 258,20', desc: 'MAD HT port (commande Fatima\navec remise étudiante −10 %)', color: C.emerald },
  ],
  'Partie III — TP6 : PrestaShop (SDIA Tech Store)'
);

// ---------------------------------------------------------------------------
// PAGE 19: TP6 — E-COMMERCE & ARCHITECTURE SYMFONY
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie III · TP6 PrestaShop' });
y = pageHeading(y, 'TP6 · Chapitre 1', 'Commerce électronique et architecture PrestaShop', 'Transition hybride Legacy MVC → Symfony, CQRS et Doctrine ORM');

y = p(y, 'Une plateforme e-commerce dépasse largement la simple publication documentaire : elle gère l’intégrité transactionnelle des paniers, la cohérence des stocks concurrents, le calcul réglementaire des taxes (TVA), les remises segmentées par groupe client, les frais de livraison multi-zones et la traçabilité comptable des commandes et factures.');
y = p(y, 'PrestaShop repose historiquement sur un noyau PHP MVC personnalisé (classes Product, Cart, Order, ObjectModel) couplé au moteur de gabarits Smarty. Depuis les versions 1.7 puis 8.x et 9.x, le projet migre progressivement son Back-Office et ses API vers le framework industriel Symfony (injection de dépendances, routage, formulaires typés, Twig, Doctrine ORM et patron architectural CQRS : séparation commandes d’écriture / requêtes de lecture).');

// Vector PrestaShop Hybrid Architecture Diagram
const pyDiag = y + 4;
doc.roundedRect(ML, pyDiag, CW, 148, 5).fill(C.bgSoft);
doc.roundedRect(ML, pyDiag, CW, 148, 5).lineWidth(0.6).strokeColor(C.line).stroke();
doc.font('sansBold').fontSize(8).fillColor(C.navy).text('FIGURE 15 — ARCHITECTURE HYBRIDE PRESTASHOP (COEUR SYMFONY + NOYAU LEGACY)', ML, pyDiag + 10, { width: CW, align: 'center' });

doc.roundedRect(ML + 20, pyDiag + 32, CW - 40, 26, 4).fill(C.navy);
doc.font('sansBold').fontSize(8.2).fillColor(C.white).text('Couche Présentation : Front-Office (Smarty · Thème Classic)   |   Back-Office (Twig · Symfony UI)', ML + 26, pyDiag + 41, { width: CW - 52, align: 'center', lineBreak: false });

const halfW = (CW - 56) / 2;
doc.roundedRect(ML + 20, pyDiag + 68, halfW, 38, 4).fill(C.white);
doc.roundedRect(ML + 20, pyDiag + 68, halfW, 38, 4).lineWidth(0.8).strokeColor(C.blue).stroke();
doc.font('sansBold').fontSize(8).fillColor(C.blue).text('Noyau Moderne Symfony (BO / API)', ML + 28, pyDiag + 76, { width: halfW - 16, align: 'center', lineBreak: false });
doc.font('sans').fontSize(6.9).fillColor(C.muted).text('Controllers · CQRS Bus · Doctrine · DI Container', ML + 28, pyDiag + 89, { width: halfW - 16, align: 'center', lineBreak: false });

doc.roundedRect(ML + 36 + halfW, pyDiag + 68, halfW, 38, 4).fill(C.white);
doc.roundedRect(ML + 36 + halfW, pyDiag + 68, halfW, 38, 4).lineWidth(0.8).strokeColor(C.amber).stroke();
doc.font('sansBold').fontSize(8).fillColor(C.amber).text('Noyau Historique Legacy (FO / Modules)', ML + 44 + halfW, pyDiag + 76, { width: halfW - 16, align: 'center', lineBreak: false });
doc.font('sans').fontSize(6.9).fillColor(C.muted).text('ObjectModel · Hooks · Overrides · Dispatcher', ML + 44 + halfW, pyDiag + 89, { width: halfW - 16, align: 'center', lineBreak: false });

doc.roundedRect(ML + 20, pyDiag + 115, CW - 40, 24, 4).fill('#0F172A');
doc.font('sansBold').fontSize(7.8).fillColor('#93C5FD').text('Persistance relationnelle MariaDB / MySQL (InnoDB · ACID · préfixe ps_*)', ML + 26, pyDiag + 123, { width: CW - 52, align: 'center', lineBreak: false });
y = pyDiag + 162;

y = h2(y, 'Système de hooks et bonnes pratiques d’extensibilité');
y = bullets(y, [
  { lead: 'Display Hooks :', body: 'injectent du contenu visuel à des emplacements précis du thème (header, footer, fiche produit, tunnel de commande).' },
  { lead: 'Action Hooks :', body: 'déclenchent des traitements métier sans modifier le cœur (mise à jour stock, envoi d’e-mail, export ERP après validation).' },
  { lead: 'Éviter les overrides :', body: 'la surcharge directe des classes du noyau crée des conflits lors des mises à jour ; privilégier les modules et la décoration de services Symfony.' },
]);

y = callout(y, 'Différence d’ADN avec WordPress', 'WordPress est un CMS éditorial auquel on greffe éventuellement WooCommerce. PrestaShop est nativement conçu comme un moteur transactionnel strict (devises, TVA, factures séquentielles, déclinaisons SKUs, entrepôts), sous licence OSL 3.0.', { bg: C.blueSoft, bar: C.blue });

// ---------------------------------------------------------------------------
// PAGE 20: TP6 — COMPATIBILITÉ PHP & ENVIRONNEMENT
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie III · TP6 PrestaShop' });
y = pageHeading(y, 'TP6 · Chapitre 2', 'Compatibilité PHP, prérequis XAMPP et base de données', 'Correction critique des prérequis techniques avant déploiement');

y = p(y, 'L’audit croisé avec la documentation officielle devdocs.prestashop-project.org met en évidence une cause classique d’échec d’installation sous XAMPP récent : la version de PHP livrée avec XAMPP (8.3.37 lors de l’audit Windows TP5) dépasse la limite supérieure supportée par PrestaShop 8.0–8.2.');

y = drawTable(y,
  ['Branche PrestaShop', 'Versions PHP officiellement supportées', 'Mémoire recommandée', 'Statut avec PHP 8.3.37'],
  [
    ['PrestaShop 8.0 / 8.1', 'PHP 7.2.5 à 8.1', '256 Mo min.', 'INCOMPATIBLE'],
    ['PrestaShop 8.2', 'PHP 7.2.5 à 8.1', '256–512 Mo', 'INCOMPATIBLE'],
    ['PrestaShop 9.0', 'PHP 8.1 à 8.4 (recommandé : 8.4)', '512 Mo min.', 'COMPATIBLE (recommandé)'],
  ],
  [118, 162, 100, CW - 380],
  { caption: 'Tableau 10 — Matrice officielle de compatibilité PHP / PrestaShop.' }
);

y = h2(y, 'Réglages php.ini obligatoires sous XAMPP');
y = drawCodeBox(y, 'Extensions et directives php.ini requises pour PrestaShop', `; Extensions à activer (retirer le ';' initial)
extension=curl
extension=fileinfo
extension=gd
extension=intl
extension=mbstring
extension=openssl
extension=pdo_mysql
extension=zip

; Directives mémoire et exécution
memory_limit        = 512M
max_execution_time  = 300
upload_max_filesize = 64M
post_max_size       = 64M`);

y = h2(y, 'Paramètres cibles de la boutique SDIA Tech Store');
y = drawTable(y,
  ['Paramètre', 'Valeur spécifiée'],
  [
    ['Nom de la boutique', 'SDIA Tech Store (dénommée TechCampus dans le guide pédagogique initial)'],
    ['Base de données', 'sdia_tech_store_db (utf8mb4_general_ci, moteur InnoDB, préfixe ps_)'],
    ['Langue / Pays / Devise', 'Français · Maroc · Dirham marocain (MAD, ISO 4217)'],
    ['Chemin local Windows', 'C:\\xampp\\htdocs\\sdia-tech-store\\'],
    ['Sécurisation post-install', 'Suppression obligatoire de /install/ + renommage du répertoire /admin/'],
  ],
  [145, CW - 145],
  { caption: 'Tableau 11 — Spécifications d’installation cibles (non encore exécutées).' }
);

// ---------------------------------------------------------------------------
// PAGE 21: TP6 — CATALOGUE PRODUITS & CATÉGORIES
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie III · TP6 PrestaShop' });
y = pageHeading(y, 'TP6 · Chapitre 3', 'Catalogue SDIA Tech Store, catégories et déclinaisons', 'Structuration marchande des 6 catégories et 10 produits de démonstration');

y = p(y, 'Dans le cadre du scénario pédagogique TechCampus / SDIA Tech Store, le catalogue est pensé pour répondre aux besoins numériques d’étudiants en informatique et science des données. Chaque fiche produit inclut référence SKU unique, prix HT/TTC, quantité initiale en stock, catégorie parente et attributs de déclinaison lorsque nécessaire.');

y = drawTable(y,
  ['#', 'Produit spécifié', 'Catégorie', 'Prix unit. MAD', 'Particularité / Déclinaison'],
  [
    ['1', 'PC Portable Dev Pro 14"', 'Ordinateurs', '8 499,00', '16 Go RAM / SSD 512 Go'],
    ['2', 'PC Portable Data Science 16"', 'Ordinateurs', '12 990,00', '32 Go RAM / GPU dédié'],
    ['3', 'Clavier Mechanic Pro', 'Accessoires', '699,00', 'Déclinaisons couleur (Noir / Blanc / Bleu)'],
    ['4', 'Souris Ergonomique Wireless', 'Accessoires', '349,00', 'Capteur optique silencieux'],
    ['5', 'Écran IPS 27" QHD', 'Moniteurs', '2 990,00', 'USB-C 65 W, calibration sRGB'],
    ['6', 'Casque Audio Studio ANC', 'Audio', '1 190,00', 'Réduction de bruit active'],
    ['7', 'Disque SSD Externe 1 To', 'Stockage', '890,00', 'NVMe USB 3.2 Gen 2'],
    ['8', 'Hub USB-C 8-en-1', 'Accessoires', '399,00', 'HDMI 4K, Ethernet, PD 100 W'],
    ['9', 'Webcam Full HD 1080p', 'Accessoires', '459,00', 'Double micro anti-bruit'],
    ['10', 'Sac à dos Tech 15,6"', 'Mobilité', '399,00', 'Étanche, port USB intégré'],
  ],
  [24, 155, 80, 76, CW - 335],
  { aligns: ['center', 'left', 'left', 'right', 'left'], caption: 'Tableau 12 — Référentiel catalogue cible de la boutique fictive SDIA Tech Store (6 catégories).' }
);

y = h2(y, 'Gestion des déclinaisons et des prix spécifiques');
y = p(y, 'Dans PrestaShop, un produit standard peut devenir un produit avec déclinaisons (ex. Clavier Mechanic Pro en Noir, Blanc ou Bleu). Chaque combinaison possède sa propre référence SKU, son propre impact tarifaire optionnel et son stock indépendant dans ps_stock_available. Les marques (fabricants) et fournisseurs facilitent la navigation à facettes et la gestion des réapprovisionnements.');
y = callout(y, 'Rappel d’intégrité factuelle', 'Aucun de ces 10 produits n’est actuellement créé dans une base PrestaShop réelle : il s’agit du jeu de données spécifié et prêt à être saisi dès l’installation sur un poste compatible (PrestaShop 9.0 ou PHP 8.1).', { bg: C.amberSoft, bar: C.amber });

// ---------------------------------------------------------------------------
// PAGE 22: TP6 — CLIENTS, GROUPES & COMMANDES CORRIGÉES
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie III · TP6 PrestaShop' });
y = pageHeading(y, 'TP6 · Chapitre 4', 'Clients, segmentation tarifaire et commandes de test', 'Audit arithmétique de la remise étudiante (−10 %) et cycle de vie');

y = p(y, 'La segmentation client dans PrestaShop repose sur les groupes (Visiteur, Invité, Client, plus tout groupe personnalisé tel que Étudiants). Chaque groupe peut bénéficier d’une remise globale automatique, d’un mode d’affichage HT ou TTC et de restrictions d’accès par catégorie ou module.');

y = drawTable(y,
  ['Client fictif', 'Groupe', 'Remise', 'Panier de test spécifié', 'Montant vérifié (hors port)'],
  [
    ['Fatima (scénario 1)', 'Étudiants', '−10 %', '2 × Clavier (699,00) = 1 398,00 MAD − 139,80', '1 258,20 MAD'],
    ['Yassine (scénario 2)', 'Client standard', '0 %', '1 × Écran QHD (2 990,00) + frais estimés', '2 990,00 à 3 299,00 MAD*'],
    ['Salma (scénario 3)', 'Client standard', '0 %', 'Compte témoin pour tests retours / adresses', '—'],
  ],
  [98, 76, 48, 165, CW - 387],
  { caption: 'Tableau 13 — Correction arithmétique auditée des paniers de test (*selon référence écran/accessoire retenue).' }
);

y = callout(y, 'Anomalie arithmétique corrigée', 'Une ancienne synthèse documentaire indiquait un montant erroné pour la commande 1 (Fatima). La vérification explicite confirme : 2 × 699,00 MAD = 1 398,00 MAD ; remise groupe Étudiants 10 % = 139,80 MAD ; sous-total net exact = 1 258,20 MAD hors frais de port.', { bg: C.emeraldSoft, bar: C.emerald });

y = h2(y, 'Cycle de vie d’une commande (machine à états PrestaShop)');
const stY = y + 6;
const orderStates = ['En attente paiement', 'Paiement accepté', 'En préparation', 'Expédiée', 'Livrée & Facturée'];
const ow = (CW - 32) / 5;
orderStates.forEach((lbl, idx) => {
  const ox = ML + idx * (ow + 8);
  const bg = idx === 4 ? C.emerald : idx === 0 ? C.amber : C.navy;
  doc.roundedRect(ox, stY, ow, 38, 4).fill(bg);
  doc.font('sansBold').fontSize(7.4).fillColor(C.white).text(lbl, ox + 5, stY + 12, { width: ow - 10, align: 'center' });
  if (idx < 4) {
    doc.polygon([ox + ow + 1, stY + 16], [ox + ow + 7, stY + 19], [ox + ow + 1, stY + 22]).fill(C.blue);
  }
});
y = stY + 54;

y = p(y, 'Chaque changement d’état est journalisé de façon immuable dans ps_order_history, peut déclencher un courriel automatique au client et génère des pièces comptables numérotées séquentiellement (facture PDF et bon de livraison). Les annulations et avoirs préservent l’intégrité comptable sans suppression destructrice.');

// ---------------------------------------------------------------------------
// PAGE 23: TP6 — STOCKS, LIVRAISON, PAIEMENTS & TAXES
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie III · TP6 PrestaShop' });
y = pageHeading(y, 'TP6 · Chapitre 5', 'Stocks, transporteurs, paiements et fiscalité', 'Paramétrage logistique et financier pour le marché marocain (MAD)');

y = h2(y, 'Gestion des stocks et disponibilité');
y = p(y, 'PrestaShop suit les mouvements de stock en temps réel par produit et par déclinaison (ps_stock_movement). Les commandes validées décrémentent automatiquement la quantité disponible ; un seuil d’alerte configurable prévient le gestionnaire avant rupture. La politique hors stock (refuser / autoriser les commandes) protège contre la survendabilité.');

y = drawTable(y,
  ['Volet', 'Configuration prévue pour SDIA Tech Store', 'Point de vigilance / sécurité'],
  [
    ['Zones & transport', 'Zone Maroc (Fès–Meknès, Rabat, Casablanca, national) ; retrait campus gratuit + messagerie', 'Vérifier les tranches de prix/poids et la TVA appliquée au port'],
    ['Paiement COD', 'Paiement à la livraison (Cash on Delivery) pour contexte local marocain', 'Risque de faux paniers ; confirmer par téléphone ou SMS'],
    ['Virement bancaire', 'Coordonnées IBAN fictives de démonstration clairement étiquetées', 'Ne jamais saisir de vrai IBAN personnel dans un dépôt public'],
    ['Devise & taxes', 'MAD (Dirham marocain) ; règle TVA standard 20 % (Maroc)', 'Vérifier l’arrondi HT/TTC ligne par ligne sur la facture PDF'],
    ['Emails transactionnels', 'Confirmation commande, expédition, facture PDF', 'En local sans serveur SMTP : journaliser au lieu d’envoyer'],
  ],
  [102, 218, CW - 320],
  { caption: 'Tableau 14 — Spécifications logistiques, fiscales et de paiement de SDIA Tech Store.' }
);

y = h2(y, 'Architecture de checkout et conformité RGPD / PCI-DSS');
y = p(y, 'L’absence de stockage local des numéros de cartes bancaires (délégation à un prestataire certifié PCI-DSS ou paiement hors ligne type COD/virement) réduit considérablement la responsabilité sécuritaire d’une boutique universitaire. Côté données personnelles, la collecte doit rester strictement proportionnée (minimisation RGPD) et accompagnée de mentions légales, conditions générales de vente (CGV) et politique de confidentialité accessibles avant validation.');

// ---------------------------------------------------------------------------
// PAGE 24: TP6 — THÈME, MODULES, EMPLOYÉS & SÉCURITÉ
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie III · TP6 PrestaShop' });
y = pageHeading(y, 'TP6 · Chapitre 6', 'Thème Classic, modules, employés et sécurité', 'Gouvernance ACL du Back-Office et surface d’attaque e-commerce');

y = p(y, 'Le thème Classic (livré en standard avec PrestaShop 8) s’appuie sur Bootstrap et Smarty. Il permet de personnaliser logo, bannière, carrousel, produits phares et pied de page tout en préservant un affichage responsive. Une boutique de production limite volontairement les modules tiers afin de réduire les temps de chargement SQL et les risques de failles.');

y = drawTable(y,
  ['Profil employé (ACL)', 'Catalogue', 'Commandes', 'Clients', 'Modules / Paramètres'],
  [
    ['SuperAdmin', 'Complet', 'Complet', 'Complet', 'Complet'],
    ['Logisticien', 'Lecture stocks', 'Lecture + statuts', 'Adresse livraison', 'Aucun'],
    ['Commercial / SAV', 'Lecture seule', 'Lecture + avoirs', 'Complet (support)', 'Aucun'],
    ['Traducteur / SEO', 'Textes & méta', 'Aucun', 'Aucun', 'Aucun'],
  ],
  [120, 92, 92, 92, CW - 396],
  { caption: 'Tableau 15 — Principe du moindre privilège appliqué aux employés du Back-Office PrestaShop.' }
);

y = h2(y, 'Checklist de sécurisation obligatoire avant soutenance ou mise en ligne');
y = bullets(y, [
  { lead: 'Suppression /install/ :', body: 'obligatoire immédiatement après l’assistant d’installation (sinon blocage volontaire du Back-Office).' },
  { lead: 'Renommage /admin/ :', body: 'remplacer le dossier d’administration prévisible par une chaîne aléatoire stockée hors du dépôt Git.' },
  { lead: 'Mode débug désactivé :', body: '_PS_MODE_DEV_ = false en production pour ne jamais exposer de traces SQL ni de chemins serveur.' },
  { lead: 'HTTPS strict & jetons CSRF :', body: 'forcer TLS sur l’ensemble des pages, cookies HttpOnly/SameSite et renouvellement de la clé cookie.' },
]);

y = h2(y, 'Modules recommandés dans le périmètre pédagogique');
y = p(y, 'Modules natifs utiles : Paiement à la livraison, Virement bancaire, Bloc Newsletter, Liens réseaux sociaux, Statistiques de tableau de bord et module de balises SEO/Sitemap XML. Les modules commerciaux payants restent exclus du TP académique.');

// ---------------------------------------------------------------------------
// PAGE 25: TP6 — CONTRADICTIONS, GRILLE TESTS & REPRISE
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie III · TP6 PrestaShop' });
y = pageHeading(y, 'TP6 · Chapitre 7', 'Contradictions documentaires et bilan TP6', 'Audit critique transparent des fichiers sources et procédure de reprise');

y = p(y, 'L’apport majeur de l’audit factuel du TP6 réside dans la détection et la documentation transparente d’une contradiction majeure entre plusieurs fichiers hérités :');
y = drawTable(y,
  ['Anomalie détectée', 'Source concernée', 'Réalité factuelle établie', 'Statut'],
  [
    ['Affirmation de boutique terminée', 'FINAL_SUMMARY.md & rapport_TP6.docx', 'fiche_configuration.md confirme : installation non réalisée (0 produit, 0 capture)', 'CORRIGÉ'],
    ['Fichier .docx invalide (faux binaire)', 'TP6_PRESTASHOP/documentation/rapport_TP6.docx', 'Contenu texte Markdown UTF-8 renommé .docx — non ouvrable comme archive OpenXML', 'DOCUMENTÉ'],
    ['Domaine e-mail incohérent', 'Anciennes fiches TP6 (.dz)', 'Établissement situé à Meknès (Maroc : .ma, pas .dz)', 'SIGNALÉ'],
    ['Erreur calcul commande Fatima', 'Ancienne synthèse TP6', 'Corrigé à 1 258,20 MAD hors port (2 × 699 − 10 %)', 'CORRIGÉ'],
    ['Version Apache divergente', 'Fiches TP5 vs TP6', 'XAMPP local TP5 : Apache 2.4.71 / PHP 8.3.37', 'HARMONISÉ'],
    ['0 / 19 captures disponibles', 'Dépôt complet TP6', 'Pile PHP/Apache/MariaDB/Docker absente dans ce conteneur Linux', 'BLOCKED'],
  ],
  [128, 128, 178, CW - 434],
  { caption: 'Tableau 16 — Registre exhaustif des écarts et contradictions identifiés sur le TP6.' }
);

y = h2(y, 'Grille de reprise opérationnelle (19 captures cibles)');
y = bullets(y, [
  'Déployer PrestaShop 9.0 sous XAMPP PHP 8.3.37 (ou PrestaShop 8.1 via conteneur Docker PHP 8.1 isolé sur port 8080).',
  'Créer sdia_tech_store_db, configurer MAD/TVA 20 %, saisir les 6 catégories, 10 produits et déclinaisons couleur du clavier.',
  'Créer les 3 clients, le groupe Étudiants (−10 %), les modes COD/virement fictif et enregistrer les 2 commandes de test.',
  'Capturer méthodiquement les 19 écrans réels (Front, Back-Office, Produit, Déclinaison, Commande, Facture PDF, Employés, Mobile).',
]);

y = callout(y, 'Valeur académique de l’honnêteté documentaire', 'Documenter un blocage technique réel (environnement dépourvu de PHP/Apache/MariaDB) avec exactitude et produire un plan de reprise vérifié constitue la marque d’une démarche scientifique rigoureuse.', { bg: C.navy, bar: '#38BDF8', titleColor: '#93C5FD', bodyColor: C.white });

// ---------------------------------------------------------------------------
// PAGE 26: PARTIE IV — ÉTUDE COMPARATIVE (1/2)
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie IV · Étude comparative', tocTitle: 'Partie IV — Étude comparative WordPress / PrestaShop' });
y = pageHeading(y, 'Partie IV · Comparatif', 'WordPress vs PrestaShop : analyse multicritère', 'Architecture, modèle de données, sécurité, performance et extensibilité');

y = p(y, 'WordPress et PrestaShop partagent un socle LAMP similaire (PHP, MariaDB, Apache) et une philosophie open source, mais répondent à des problèmes d’ingénierie fondamentalement différents. Le tableau ci-dessous synthétise leur confrontation sur douze critères structurants.');

y = drawTable(y,
  ['Critère', 'WordPress (TP5)', 'PrestaShop (TP6)'],
  [
    ['Vocation première', 'CMS éditorial, vitrine, blog, portail', 'E-commerce transactionnel dédié (B2C / B2B)'],
    ['Architecture code', 'Procédural / objet historique + hooks + REST API', 'Hybride MVC Legacy + Symfony / CQRS / Doctrine'],
    ['Licence', 'GPL v2+ (open source très permissif)', 'OSL v3.0 / AFL v3.0'],
    ['Modèle de données', 'Générique EAV (posts + postmeta)', 'Relationnel typé marchand (product, cart, order, tax)'],
    ['Moteur de thèmes', 'Gutenberg / FSE (theme.json, blocs)', 'Smarty (FO Classic) & Twig (BO Symfony)'],
    ['Catalogue & déclinaisons', 'Absent nativement (nécessite WooCommerce)', 'Natif (attributs, SKUs, stocks par combinaison)'],
    ['Fiscalité / facturation', 'Absent nativement', 'Natif (TVA multi-pays, MAD/EUR, factures PDF)'],
    ['Rôles utilisateurs', '5 rôles RBAC simples', 'Profils ACL granulaires par onglet et action'],
    ['Courbe d’apprentissage', 'Faible à modérée (prise en main rapide)', 'Modérée à élevée (métier e-commerce & Symfony)'],
    ['Surface d’attaque', 'Élevée si parc de plugins non maîtrisé', 'Concentrée autour du paiement, des modules et /admin/'],
    ['Ressources serveur', 'Modérées (cache page très efficace)', 'Élevées (PHP 512 Mo, requêtes panier/stock dynamiques)'],
    ['Écosystème extensions', 'Immense (+59 000 plugins gratuits)', 'Spécialisé (beaucoup de modules avancés payants)'],
  ],
  [112, 191, CW - 303],
  { fontSize: 7.7, padY: 4.5, caption: 'Tableau 17 — Comparaison technique et fonctionnelle WordPress vs PrestaShop.' }
);

y = callout(y, 'Enseignement architectural clé', 'L’extensibilité d’un outil ne compense jamais totalement son modèle de données initial. Choisir WordPress pour une boutique de 50 000 références alourdit massivement postmeta (sans HPOS) ; choisir PrestaShop pour un simple magazine éditorial complexifie inutilement la maintenance.', { bg: C.blueSoft, bar: C.blue });

// ---------------------------------------------------------------------------
// PAGE 27: ÉTUDE COMPARATIVE (2/2) — GRAPHIQUE VECTORIEL + TCO
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie IV · Étude comparative' });
y = pageHeading(y, 'Partie IV · Aide à la décision', 'Comparaison tripartite, graphique et TCO sur 3 ans', 'WordPress vitrine, WooCommerce (HPOS) et PrestaShop évalués sur 6 axes');

// Vector Clustered Bar Chart
const chY = y + 6;
const chH = 232;
doc.roundedRect(ML, chY, CW, chH, 5).fill(C.bgSoft);
doc.roundedRect(ML, chY, CW, chH, 5).lineWidth(0.6).strokeColor(C.line).stroke();
doc.font('sansBold').fontSize(8.2).fillColor(C.navy).text('FIGURE 16 — ÉVALUATION COMPARATIVE MULTICRITÈRE (NOTE INDICATIVE / 5)', ML, chY + 10, { width: CW, align: 'center' });

// Legend
const leg = [['WordPress éditorial', C.blue], ['WooCommerce (HPOS)', C.cyan], ['PrestaShop 8/9', C.navy]];
let lx = ML + 105;
for (const [label, color] of leg) {
  doc.rect(lx, chY + 26, 9, 9).fill(color);
  doc.font('sans').fontSize(7.4).fillColor(C.ink).text(label, lx + 13, chY + 26.5, { width: 100, lineBreak: false });
  lx += 110;
}

const criteria = [
  { name: 'Publication\néditoriale', vals: [5.0, 4.6, 2.5] },
  { name: 'Catalogue &\ncommandes', vals: [1.5, 4.1, 4.9] },
  { name: 'Simplicité\ndéploiement', vals: [4.8, 3.8, 2.9] },
  { name: 'Gouvernance\nACL / taxes', vals: [2.5, 3.7, 4.8] },
  { name: 'Performance\nsans cache', vals: [4.2, 3.2, 3.5] },
  { name: 'Écosystème\ngratuit', vals: [4.9, 4.0, 3.1] },
];

const plotX = ML + 38;
const plotY = chY + 48;
const plotW = CW - 56;
const plotH = 140;
for (let g = 0; g <= 5; g++) {
  const gy = plotY + plotH - (g / 5) * plotH;
  doc.moveTo(plotX, gy).lineTo(plotX + plotW, gy).lineWidth(g === 0 ? 0.9 : 0.35).strokeColor(g === 0 ? C.navy : C.line).stroke();
  doc.font('sans').fontSize(6.8).fillColor(C.muted).text(String(g), plotX - 18, gy - 3, { width: 12, align: 'right', lineBreak: false });
}
const groupW = plotW / criteria.length;
const barW = 14;
criteria.forEach((cr, i) => {
  const gx = plotX + i * groupW + (groupW - barW * 3 - 6) / 2;
  cr.vals.forEach((v, vi) => {
    const bh = (v / 5) * plotH;
    const by = plotY + plotH - bh;
    const bx = gx + vi * (barW + 3);
    doc.rect(bx, by, barW, bh).fill(leg[vi][1]);
    doc.font('sansBold').fontSize(5.8).fillColor(C.navy).text(v.toFixed(1), bx - 1, by - 8, { width: barW + 2, align: 'center', lineBreak: false });
  });
  doc.font('sansBold').fontSize(6.7).fillColor(C.navy).text(cr.name, plotX + i * groupW + 2, plotY + plotH + 6, { width: groupW - 4, align: 'center' });
});
y = chY + chH + 16;

y = h2(y, 'Matrice d’aide à la décision et ordre de grandeur TCO (3 ans)');
y = drawTable(y,
  ['Scénario métier', 'Solution recommandée', 'Justification clé', 'Profil de coût sur 3 ans*'],
  [
    ['Portail universitaire, blog, site vitrine', 'WordPress (FSE)', 'Productivité éditoriale maximale, SEO simple', 'Faible (hébergement mutualisé / VPS léger)'],
    ['Blog + petite boutique (< 200 SKU)', 'WooCommerce + HPOS', 'Évite un double back-office ; unifie contenus & ventes', 'Faible à modéré (quelques plugins)'],
    ['Boutique dédiée multi-TVA / B2B', 'PrestaShop 9.0', 'Schéma marchand natif, ACL fines, facturation', 'Modéré à élevé (modules + maintenance)'],
    ['Portail léger / rapport académique', 'Node.js / Express + EJS', 'Performance, sécurité renforcée, zéro BDD requise', 'Minimal (conteneur léger)'],
  ],
  [125, 108, 146, CW - 379],
  { caption: 'Tableau 18 — Grille de décision architecturale (*ordre de grandeur qualitatif hors coûts de développement sur mesure).' }
);

y = p(y, 'À noter : depuis WooCommerce 8.2+, l’activation du stockage haute performance des commandes (HPOS — tables dédiées wc_orders) réduit fortement l’écart architectural avec PrestaShop sur les boutiques de taille intermédiaire.');

// ---------------------------------------------------------------------------
// PAGE 28: PARTIE V — DIVIDER SUJET 5
// ---------------------------------------------------------------------------
partDivider(
  'Partie V  ·  Dossier Thématique Sujet 5',
  'Économie numérique & économie de l’attention',
  'Modèles des GAFAM, capitalisme de surveillance, microtravail invisible et débat sur la rémunération des données personnelles',
  ASSETS.att3d,
  [
    { kicker: 'Étude 1', stat: 'GAFAM', desc: 'Marchés multifaces, effets de\nréseau, RTB, RGPD & DMA', color: C.blue },
    { kicker: 'Étude 2', stat: 'Attention', desc: 'Herbert Simon (1971), Tim Wu,\nghost work (Gray & Suri)', color: C.cyan },
    { kicker: 'Étude 3', stat: '3e Voie', desc: 'Fiducies & communs de données\nface à la marchandisation', color: C.emerald },
  ],
  'Partie V — Dossier Sujet 5 : Économie numérique & Attention'
);

// ---------------------------------------------------------------------------
// PAGE 29: SUJET 5 · ÉTUDE 1 (GAFAM)
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie V · Sujet 5 (GAFAM)' });
y = pageHeading(y, 'Sujet 5 · Étude 1', 'Modèles économiques des GAFAM et effets de réseau', 'Comprendre les rentes de plateforme sans raccourcis ni chiffres inventés');

y = p(y, 'Les cinq groupes GAFAM (Google/Alphabet, Apple, Facebook/Meta, Amazon, Microsoft) structurent une part majeure des infrastructures numériques mondiales. Selon Rochet et Tirole (2003), ils opèrent principalement sur des marchés bifaces ou multifaces : un versant subventionné ou gratuit attire massivement les utilisateurs, tandis que l’autre versant (annonceurs, marchands tiers, développeurs, entreprises) assure le financement.');
y = p(y, 'Conformément à Shapiro et Varian (1999), l’économie de l’information combine des coûts fixes initiaux élevés à un coût marginal de reproduction quasi nul. Trois leviers renforcent durablement la concentration : les effets de réseau directs (un réseau vaut par sa base d’usagers), les effets croisés (plus d’acheteurs attirent plus de vendeurs) et la boucle de rétroaction par les données (data flywheel), qui affine les algorithmes et élève les coûts de changement (switching costs).');

y = drawTable(y,
  ['Acteur', 'Services phares', 'Sources dominantes', 'Stratégie de données', 'Levier de verrouillage (lock-in)'],
  [
    ['Google\n(Alphabet)', 'Search, YouTube, Android, Chrome, Gmail, Cloud', 'Publicité d’intention, Cloud, Play Store', 'Central : requêtes, navigation, géolocalisation', 'Comptes intégrés, Chrome, Android, adtech'],
    ['Meta', 'Facebook, Instagram, WhatsApp, Messenger', 'Publicité ciblée dans les fils et vidéos', 'Central : graphe social, signaux d’engagement', 'Effets de réseau sociaux directs'],
    ['Amazon', 'Marketplace, Prime, AWS, Amazon Ads', 'Commissions, Prime, AWS, pub sponsorisée', 'Hybride : intention d’achat & logistique', 'Logistique Prime, dépendance à AWS'],
    ['Apple', 'iPhone, Mac, iOS, App Store, iCloud', 'Matériel premium, services, commissions', 'Différenciateur confiance (cadre ATT)', 'Écosystème intégré matériel–logiciel'],
    ['Microsoft', 'Windows, M365, Azure, LinkedIn, GitHub', 'Abonnements B2B SaaS, Azure, LinkedIn', 'Productivité B2B & graphes pro', 'Ancrage SI d’entreprise & workflows dev'],
  ],
  [66, 108, 104, 108, CW - 386],
  { fontSize: 7.4, padY: 4.5, caption: 'Tableau 19 — Comparaison structurelle des modèles économiques et stratégies de données des GAFAM.' }
);

y = callout(y, 'Distinction essentielle entre les GAFAM', 'Tous ne reposent pas sur la même monétisation publicitaire : si Meta et Google tirent l’essentiel de leur dynamique du ciblage publicitaire, Apple monétise le matériel et les services sous un positionnement privacy-first, Microsoft s’ancre dans le SaaS/Cloud B2B et Amazon articule commerce, publicité sponsorisée et infrastructure AWS.', { bg: C.blueSoft, bar: C.blue });

// ---------------------------------------------------------------------------
// PAGE 30: SUJET 5 · RTB, CAPITALISME DE SURVEILLANCE & RÉGULATION
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie V · Sujet 5 (Surveillance)' });
y = pageHeading(y, 'Sujet 5 · Étude 1 (suite)', 'RTB, capitalisme de surveillance et régulation', 'De la trace comportementale à la réponse juridique (RGPD & DMA)');

y = p(y, 'Sur les plateformes publicitaires, la donnée personnelle n’est généralement pas vendue sous forme de fichier nominatif brut : elle alimente des profils prédictifs sollicités lors d’enchères en temps réel (Real-Time Bidding, RTB) exécutées en quelques dizaines de millisecondes à chaque chargement de page. Shoshana Zuboff (2019) conceptualise ce modèle sous le terme de capitalisme de surveillance.');

// Vector Surveillance Capitalism Flow
const rtY = y + 6;
doc.roundedRect(ML, rtY, CW, 88, 5).fill(C.bgSoft);
doc.roundedRect(ML, rtY, CW, 88, 5).lineWidth(0.6).strokeColor(C.line).stroke();
doc.font('sansBold').fontSize(8).fillColor(C.navy).text('FIGURE 17 — CHAÎNE DE VALEUR DU CAPITALISME DE SURVEILLANCE (D’APRÈS ZUBOFF, 2019)', ML, rtY + 10, { width: CW, align: 'center' });
const zSteps = [
  ['1. Extraction', 'Traces d’usage,\nclics, durée'],
  ['2. Surplus', 'Données au-delà\ndu service rendu'],
  ['3. Modélisation', 'Prédictions\ncomportementales'],
  ['4. Marché RTB', 'Ciblage temps réel\n& influence'],
];
const zw = (CW - 56) / 4;
zSteps.forEach(([zt, zd], idx) => {
  const zx = ML + 16 + idx * (zw + 8);
  doc.roundedRect(zx, rtY + 30, zw, 44, 4).fill(idx === 3 ? C.red : idx === 2 ? C.navy : C.white);
  doc.roundedRect(zx, rtY + 30, zw, 44, 4).lineWidth(0.7).strokeColor(C.line).stroke();
  const darkBox = idx >= 2;
  doc.font('sansBold').fontSize(7.6).fillColor(darkBox ? C.white : C.navy).text(zt, zx + 4, rtY + 38, { width: zw - 8, align: 'center', lineBreak: false });
  doc.font('sans').fontSize(6.6).fillColor(darkBox ? '#E2E8F0' : C.muted).text(zd, zx + 4, rtY + 51, { width: zw - 8, align: 'center' });
  if (idx < 3) {
    doc.polygon([zx + zw + 1, rtY + 49], [zx + zw + 7, rtY + 52], [zx + zw + 1, rtY + 55]).fill(C.blue);
  }
});
y = rtY + 104;

y = h2(y, 'Principales réponses réglementaires et techniques');
y = bullets(y, [
  { lead: 'RGPD (UE 2016/679) :', body: 'base légale explicite, minimisation des données, limitation de finalité, droits d’accès, de portabilité, d’opposition et d’effacement.' },
  { lead: 'Digital Markets Act (DMA) :', body: 'encadrement ex ante des contrôleurs d’accès (gatekeepers), interopérabilité des messageries, interdiction de l’auto-préférence abusive.' },
  { lead: 'Publicité contextuelle :', body: 'alternative respectueuse ciblant la thématique de la page consultée plutôt que l’historique personnel de l’internaute.' },
  { lead: 'Culture numérique critique :', body: 'capacité à reconnaître les dark patterns, configurer les traceurs et privilégier des logiciels open source transparents.' },
]);

y = p(y, 'Pour le futur ingénieur SDIA, cette analyse éclaire le lien direct entre conception logicielle et éthique : désactiver les traceurs superflus et éviter les requêtes tierces intrusives (ex. polices, scripts analytiques) relève autant de la qualité technique que du respect de la vie privée.');

// ---------------------------------------------------------------------------
// PAGE 31: SUJET 5 · ÉTUDE 2 (ATTENTION & MICROTRAVAIL)
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie V · Sujet 5 (Attention)' });
y = pageHeading(y, 'Sujet 5 · Étude 2', 'Économie de l’attention et microtravail invisible', 'De la captation cognitive au ghost work qui alimente l’intelligence artificielle');

y = callout(y, 'Citation fondatrice — Herbert A. Simon (1971)', '« Ce que l’information consomme est assez évident : elle consomme l’attention de ses destinataires. Par conséquent, une abondance d’information crée une pauvreté d’attention. »', { bg: C.blueSoft, bar: C.blue });

y = h2(y, 'Mécaniques de captation algorithmique (Tim Wu, 2016)');
y = p(y, 'Les plateformes sociales industrialisent la captation de l’attention via le défilement infini (suppression des signaux d’arrêt), les notifications push à récompense variable, la lecture automatique vidéo et l’optimisation algorithmique de métriques de substitution (taux de clic, durée de session). Or ces métriques ne se confondent ni avec la qualité éditoriale ni avec le bien-être cognitif des jeunes utilisateurs (OMS Europe, 2024 ; UNESCO).');

y = h2(y, 'L’utilisateur comme produit et le microtravail (Gray & Suri ; Casilli)');
y = p(y, 'Au-delà de la formule célèbre « si c’est gratuit, vous êtes le produit », la création de valeur des plateformes et des systèmes d’IA repose sur une double contribution humaine : la trace d’usage (attention convertie en inventaire publicitaire) et un vaste travail numérique invisible rémunéré à la tâche (ghost work).');

y = drawTable(y,
  ['Catégorie', 'Tâches représentatives', 'Rôle dans la chaîne IA', 'Enjeux socio-économiques'],
  [
    ['Annotation &\nétiquetage', 'Détourage d’images, transcription audio, classification', 'Constitution des jeux d’entraînement supervisé', 'Micro-rémunération, précarité contractuelle'],
    ['Alignement humain\n(RLHF)', 'Comparaison et notation de réponses générées par IA', 'Pertinence, exactitude et sûreté des modèles', 'Invisibilisation des évaluateurs sous-traités'],
    ['Modération de\ncontenus', 'Filtrage de contenus violents, haineux ou illicites', 'Viabilité légale et publicitaire des réseaux', 'Exposition psychologique documentée'],
    ['Travail gratuit\nde l’usager', 'Avis, hashtags, CAPTCHA, signalements communautaires', 'Amélioration continue des graphes & modèles', 'Absence de reconnaissance et de partage de valeur'],
  ],
  [92, 134, 130, CW - 356],
  { fontSize: 7.6, padY: 4.5, caption: 'Tableau 20 — Typologie des formes de microtravail et de travail numérique invisible.' }
);

y = p(y, 'En tant que praticiens des sciences des données, documenter la provenance des jeux de données (datasheets for datasets) et respecter la dignité des annotateurs fait désormais partie intégrante de la responsabilité professionnelle en IA.');

// ---------------------------------------------------------------------------
// PAGE 32: SUJET 5 · ÉTUDE 3 (DÉBAT DONNÉES)
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie V · Sujet 5 (Débat)' });
y = pageHeading(y, 'Sujet 5 · Étude 3', 'Débat : faut-il rémunérer nos données personnelles ?', 'Propriété marchande, droit fondamental ou gouvernance collective ?');

y = p(y, 'Une donnée personnelle présente trois propriétés économiques singulières qui compliquent toute tarification individuelle : elle est non rivale (sa copie ne détruit pas l’original), faiblement valorisable isolément (sa valeur émerge de l’agrégation statistique) et relationnelle (elle révèle souvent des caractéristiques sur des proches ou des groupes). En droit européen, le RGPD ne l’envisage pas comme une marchandise librement cessible mais comme la manifestation d’un droit fondamental.');

y = drawTable(y,
  ['Critère d’analyse', '1. Gratuité pub (statu quo)', '2. Rémunération individuelle', '3. Troisième voie (gouvernance collective)'],
  [
    ['Statut de la donnée', 'Extraite tacitement via CGU', 'Marchandise patrimoniale', 'Bien commun / droit fondamental encadré'],
    ['Avantages avancés', 'Accès gratuit apparent à large échelle', 'Reconnaissance explicite de la valeur créée', 'Pouvoir de négociation collectif, intérêt général'],
    ['Limites et risques', 'Opacité, consent fatigue, rente concentrée', 'Vie privée réservée aux plus aisés, micro-montants', 'Complexité juridique et institutionnelle'],
    ['Effet sur la surveillance', 'Entretient l’extraction continue', 'Risque de légitimer la surveillance tarifée', 'Favorise la minimisation et la finalité publique'],
    ['Compatibilité RGPD', 'Sous contrôle accru (CNIL / DMA)', 'Tension forte avec l’inaliénabilité', 'Forte (fiducies de données, portabilité)'],
  ],
  [98, 126, 134, CW - 358],
  { fontSize: 7.5, padY: 4.8, caption: 'Tableau 21 — Comparaison argumentée des trois scénarios économiques de gouvernance des données.' }
);

y = callout(y, 'Conclusion analytique du débat (Master SDIA-S7)', 'Face aux limites du consentement individuel isolé et au risque d’inégalité sociale inhérent à une marchandisation directe de l’intimité, la troisième voie — fiducies ou coopératives de données, portabilité effective (DMA), publicité contextuelle et fiscalité redistributive dédiée à la recherche et à l’éducation — offre le compromis le plus cohérent.', { bg: C.emeraldSoft, bar: C.emerald });

y = h2(y, 'Lien avec la conception du portail Culture Digitale SDIA');
y = p(y, 'Le portail web migré met concrètement en pratique cette sobriété : aucun cookie publicitaire, aucun traceur comportemental tiers, aucune revente de formulaire, désactivation de l’en-tête serveur x-powered-by et traitement purement local des messages de démonstration.');

// ---------------------------------------------------------------------------
// PAGE 33: PORTAIL MIGRÉ NODE.JS / EXPRESS & EJS
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie VI · Portail Node.js', tocTitle: 'Portail migré Node.js / Express & EJS' });
y = pageHeading(y, 'Implémentation active', 'Le portail migré Culture Digitale SDIA (Express / EJS)', 'Présentation technique du site exécutable sur port 3000 dans cet environnement');

y = p(y, 'Afin d’offrir une démonstration web immédiatement accessible indépendamment de XAMPP ou PHP, le thème WordPress TP5 a été migré vers une application légère Node.js (v22) propulsée par Express 4.21 et le moteur de gabarits EJS. Le site réunit 10 pages dans sa barre de navigation principale, 8 articles complets (dont 3 études de niveau Master sur le Sujet 5) et un espace /rapport dédié au téléchargement sécurisé des livrables PDF, DOCX, Markdown et PPTX.');

const pk = (CW - 20) / 3;
kpiCard(ML, y, pk, 66, '10 pages', 'Navigation', 'Accueil, À propos, Sujet 5…', C.blue);
kpiCard(ML + pk + 10, y, pk, 66, '8 articles', 'Contenus', '5 initiaux + 3 études Master', C.cyan);
kpiCard(ML + (pk + 10) * 2, y, pk, 66, '5 req / 10m', 'Anti-spam', 'Rate limit + honeypot', C.emerald);
y += 80;

y = drawTable(y,
  ['Route Express', 'Rôle / Contenu rendu', 'Mesure de sécurité / particularité'],
  [
    ['GET /', 'Page d’accueil vitrine (front-page.ejs)', 'En-têtes nosniff, Referrer-Policy, Permissions-Policy'],
    ['GET /actualites & /categorie/:slug', 'Archive éditoriale filtrée par catégorie', '404 propre sur catégorie inexistante'],
    ['GET /articles/:slug', 'Lecture d’un article complet (single.ejs)', 'Échappement XSS automatique EJS (<%= %>)'],
    ['GET /recherche?q=...', 'Recherche plein texte insensible à la casse', 'Remplace la route legacy /?s='],
    ['POST /contact', 'Traitement durci du formulaire de contact', 'Honeypot, rate limit 5 req/10 min, regex e-mail, tailles bornées'],
    ['GET /rapport & /rapport/download/:f', 'Visualisation PDF & téléchargements', 'Allowlist stricte anti-path traversal (Object.hasOwn)'],
    ['ALL /wp-admin*, /wp-json/*', 'Stub HTTP 501 pour anciennes routes WP', 'Réponse contrôlée sans erreur serveur'],
  ],
  [145, 165, CW - 310],
  { fontSize: 7.6, padY: 4.3, caption: 'Tableau 22 — Cartographie des routes Express et protections actives du portail migré.' }
);

y = p(y, 'Les gabarits HTML conservent une hiérarchie sémantique accessible (skip-link, navigation ARIA, contrastes élevés, design fluide mobile/desktop) et s’appuient sur une feuille CSS unique (/assets/css/site.css) sans dépendance client superflue.');

// ---------------------------------------------------------------------------
// PAGE 34: GUIDE DE LANCEMENT — NODE.JS & TP5 WORDPRESS
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Guide pratique de lancement', tocTitle: 'Guide pratique — Lancement & Dépannage' });
y = pageHeading(y, 'Guide opérationnel (1/2)', 'Lancer le portail Node.js et TP5 WordPress', 'Procédures pas à pas reproductibles sans exposition de mots de passe');

y = h2(y, '1. Portail web migré Culture Digitale SDIA (Linux / macOS / Windows)');
y = drawCodeBox(y, 'Terminal — Démarrage local sur http://localhost:3000', `cd culture
npm install            # Installe express, ejs, pdfkit, docx, pptxgenjs, jszip
npm start              # Démarre Express sur http://0.0.0.0:3000
node scripts/qa_verify.mjs   # Vérification automatisée optionnelle (routes, sécurité)`);

y = p(y, 'URLs à présenter : http://localhost:3000/ (accueil), /gafam, /economie-attention, /microtravail, /debat-donnees (Sujet 5), /contact (formulaire durci) et /rapport (PDF 90 pages, PDF 40 pages et PPTX 3D).', { size: 8.8 });

y = h2(y, '2. TP5 — WordPress local sous Windows (XAMPP)');
y = bullets(y, [
  { lead: 'Étape 1 — Services :', body: 'ouvrir C:\\xampp\\xampp-control.exe, démarrer Apache (80/443) et MySQL/MariaDB (3306) jusqu’aux voyants verts.' },
  { lead: 'Étape 2 — Base & site :', body: 'vérifier la base wordpress_sdia (préfixe tp5wp_) dans http://localhost/phpmyadmin/ puis ouvrir http://localhost/wordpress/ et /wp-admin/.' },
  { lead: 'Étape 3 — Sauvegarde :', body: 'exporter wordpress_sdia en .sql et copier C:\\xampp\\htdocs\\wordpress\\ hors du dépôt avant toute modification.' },
  { lead: 'Étape 4 — Finalisation :', body: 'activer Twenty Twenty-Four, régler les permaliens sur /%postname%/, installer WPForms Lite & Wordfence, créer les comptes Éditeur et Auteur, puis importer les 5 pages et 3 articles Sujet 5.' },
]);

y = drawTable(y,
  ['Interface locale TP5', 'URL locale', 'Objectif lors de la soutenance'],
  [
    ['Front-office WordPress', 'http://localhost/wordpress/', 'Montrer le thème, les menus, les pages et le rendu mobile'],
    ['Back-office wp-admin', 'http://localhost/wordpress/wp-admin/', 'Prouver les rôles RBAC, WPForms, Wordfence et les articles'],
    ['Administration BDD', 'http://localhost/phpmyadmin/', 'Présenter les tables isolées tp5wp_* (sans montrer de secret)'],
  ],
  [125, 175, CW - 300],
  { caption: 'Tableau 23 — Points d’accès locaux pour la démonstration du TP5 WordPress.' }
);

// ---------------------------------------------------------------------------
// PAGE 35: GUIDE DE LANCEMENT — TP6 PRESTASHOP & DÉPANNAGE
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Guide pratique de lancement' });
y = pageHeading(y, 'Guide opérationnel (2/2)', 'Lancer TP6 PrestaShop et dépannage rapide', 'Déploiement PHP 8.3 (PrestaShop 9.0) ou Docker PHP 8.1 et résolution de pannes');

y = h2(y, '3. Procédure recommandée pour TP6 PrestaShop (SDIA Tech Store)');
y = bullets(y, [
  { lead: 'Vérifier PHP :', body: 'sous XAMPP PHP 8.3.37, télécharger obligatoirement PrestaShop 9.0 (PS 8.0–8.2 est bloqué dès PHP 8.2). Alternative : isoler PrestaShop 8.1 + PHP 8.1 dans Docker Compose sur le port 8080.' },
  { lead: 'Configurer php.ini :', body: 'activer curl, fileinfo, gd, intl, mbstring, openssl, pdo_mysql, zip ; fixer memory_limit=512M, max_execution_time=300 ; redémarrer Apache.' },
  { lead: 'Créer la base :', body: 'dans phpMyAdmin, créer sdia_tech_store_db (interclassement utf8mb4_general_ci).' },
  { lead: 'Installer & sécuriser :', body: 'extraire dans C:\\xampp\\htdocs\\sdia-tech-store\\, lancer l’assistant (FR / Maroc / MAD), puis supprimer /install/ et renommer /admin/.' },
  { lead: 'Peupler le scénario :', body: '6 catégories, 10 produits, déclinaisons Clavier, 3 clients, groupe Étudiants (−10 %), COD/virement fictif, 2 commandes (Fatima 1 258,20 MAD) et 19 captures PNG.' },
]);

y = h2(y, '4. Guide de dépannage rapide');
y = drawTable(y,
  ['Symptôme observé', 'Cause probable', 'Résolution immédiate'],
  [
    ['Apache : Port 80 in use', 'IIS ou autre service occupe le port 80', 'Arrêter le service concurrent ou passer Apache sur 8080 (httpd.conf)'],
    ['MySQL : Port 3306 in use', 'Seconde instance MariaDB/MySQL active', 'Stopper l’autre service Windows via services.msc'],
    ['Blocage install PS sur PHP 8.3', 'PrestaShop 8.0–8.2 incompatible PHP 8.2+', 'Basculer vers PrestaShop 9.0 ou un conteneur PHP 8.1'],
    ['Allowed memory size exhausted', 'memory_limit insuffisant dans php.ini', 'Définir memory_limit = 512M puis redémarrer Apache'],
    ['node server.js : EADDRINUSE', 'Ancien processus sur le port 3000', 'Fermer l’ancien terminal ou lancer PORT=3001 npm start'],
    ['Téléchargement PS bloqué', 'Pare-feu ou filtrage réseau en salle TP', 'Récupérer l’archive officielle ailleurs et vérifier son SHA-256'],
  ],
  [142, 148, CW - 290],
  { caption: 'Tableau 24 — Diagnostics et solutions rapides pour les trois environnements.' }
);

// ---------------------------------------------------------------------------
// PAGE 36: ANALYSE CRITIQUE, IA & PERSPECTIVES
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Partie VI · Analyse critique', tocTitle: 'Analyse critique, IA & perspectives' });
y = pageHeading(y, 'Analyse critique & prospective', 'Compétences acquises, IA dans les CMS et analytics', 'Mise en perspective technique et socio-économique pour le Master SDIA');

y = h2(y, 'Synthèse des compétences développées');
y = bullets(y, [
  { lead: 'Ingénierie web & architectures CMS :', body: 'maîtrise des piles Apache/PHP/MariaDB et Node.js/Express, compréhension des schémas EAV vs relationnels marchands et du pattern Symfony/CQRS.' },
  { lead: 'Cybersécurité & gouvernance :', body: 'application du principe du moindre privilège (RBAC/ACL), protection anti-spam/CSRF/path-traversal, gestion propre des secrets hors Git.' },
  { lead: 'Esprit critique & audit scientifique :', body: 'capacité à détecter des contradictions documentaires, corriger une erreur arithmétique ou une matrice de compatibilité et rédiger avec transparence.' },
]);

y = h2(y, 'Lecture croisée au prisme du Sujet 5');
y = p(y, 'L’expérimentation conjointe de WordPress et PrestaShop rappelle que la souveraineté numérique dépend de choix d’architecture concrets. Déployer un CMS open source maîtrisé permet aux organisations de conserver le contrôle de leurs contenus et de leurs bases clients, là où les plateformes fermées accentuent les effets de verrouillage (lock-in) et l’exploitation publicitaire des traces d’usage.');

y = h2(y, 'Intégration responsable de l’intelligence artificielle et de la data');
y = drawTable(y,
  ['Cas d’usage IA / Data', 'Application CMS / E-commerce', 'Garde-fou éthique / SDIA'],
  [
    ['Assistance éditoriale & SEO', 'Résumés, balises alt, métadonnées structurées', 'Relecture humaine systématique (anti-hallucination)'],
    ['Recherche sémantique (RAG)', 'Interrogation documentaire ou catalogue en langage naturel', 'Citations sourcées, respect des droits d’auteur'],
    ['Recommandation produit', 'Suggestions pertinentes à partir des paniers (collaboratif)', 'Minimisation des données, zéro dark pattern'],
    ['Prévision des stocks & fraude', 'Séries temporelles de ventes, détection d’anomalies COD', 'Explicabilité, contrôle humain avant blocage'],
    ['Analytics respectueux', 'KPIs agrégés sans cookie publicitaire tiers', 'Transparence RGPD, durée de conservation bornée'],
  ],
  [125, 195, CW - 320],
  { caption: 'Tableau 25 — Pistes d’intégration maîtrisée de l’IA et de l’analyse de données dans les CMS.' }
);

// ---------------------------------------------------------------------------
// PAGE 37: CONCLUSION GÉNÉRALE & ROADMAP
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Conclusion générale', tocTitle: 'Conclusion générale & feuille de route' });
y = pageHeading(y, 'Conclusion', 'Conclusion générale et feuille de route', 'Bilan honnête du travail accompli et étapes recommandées');

y = p(y, 'Ce rapport synthétique de 40 pages démontre que la réussite d’un travail pratique en informatique ne se mesure pas seulement au nombre de modules activés, mais à la qualité de la compréhension architecturale, à la sécurité des pratiques mises en œuvre et à l’honnêteté de l’évaluation documentaire.');
y = p(y, 'Au terme de cette étude : (1) le portail web Culture Digitale SDIA migré sous Node.js / Express / EJS est pleinement opérationnel, sécurisé et enrichi de l’ensemble des contenus du Sujet 5 ; (2) le TP5 WordPress local dispose d’une base saine vérifiée (WP 7.2, tp5wp_, blog_public=0) et de 12 captures PNG valides, ne demandant plus que quelques actions courtes pour atteindre 100 % de conformité ; (3) le TP6 PrestaShop est rigoureusement spécifié, ses contradictions documentaires et calculs corrigés, et sa feuille de route PHP 8.3 / PrestaShop 9.0 est prête dès qu’une pile PHP compatible est disponible.');

// Vector 3-Phase Roadmap
const rmY = y + 10;
doc.roundedRect(ML, rmY, CW, 128, 5).fill(C.bgSoft);
doc.roundedRect(ML, rmY, CW, 128, 5).lineWidth(0.6).strokeColor(C.line).stroke();
doc.font('sansBold').fontSize(8.2).fillColor(C.navy).text('FIGURE 18 — FEUILLE DE ROUTE RECOMMANDÉE EN TROIS PHASES', ML, rmY + 10, { width: CW, align: 'center' });
const phases = [
  { p: 'PHASE 1 · COURT TERME', t: 'Clôture TP5', c: C.blue, items: '• Basculer Twenty Twenty-Four\n• Installer WPForms & Wordfence\n• Créer Éditeur / Auteur\n• Prendre captures 09 & 10' },
  { p: 'PHASE 2 · MOYEN TERME', t: 'Déploiement TP6', c: C.amber, items: '• Installer PrestaShop 9.0\n• Configurer MAD & TVA 20 %\n• Peupler 10 produits / 2 cmd\n• Réaliser les 19 captures PNG' },
  { p: 'PHASE 3 · PERSPECTIVES', t: 'Production & IA', c: C.emerald, items: '• HTTPS, CI/CD & sauvegardes\n• Analytics sans cookies tiers\n• Recherche sémantique RAG\n• Fiducie / charte éthique' },
];
const rw = (CW - 52) / 3;
phases.forEach((ph, idx) => {
  const rx = ML + 16 + idx * (rw + 10);
  doc.roundedRect(rx, rmY + 32, rw, 84, 5).fill(C.white);
  doc.rect(rx, rmY + 32, rw, 4).fill(ph.c);
  doc.roundedRect(rx, rmY + 32, rw, 84, 5).lineWidth(0.5).strokeColor(C.line).stroke();
  doc.font('sansBold').fontSize(6.6).fillColor(ph.c).text(ph.p, rx + 10, rmY + 42, { width: rw - 20 });
  doc.font('sansBold').fontSize(10.5).fillColor(C.navy).text(ph.t, rx + 10, rmY + 53, { width: rw - 20 });
  doc.font('sans').fontSize(7.6).fillColor(C.ink).text(ph.items, rx + 10, rmY + 70, { width: rw - 20, lineGap: 2.3 });
});
y = rmY + 146;

y = h2(y, 'Apport global du binôme rapport PDF (40 p.) + présentation 3D (PPTX)');
y = p(y, 'L’édition PDF synthétique de 40 pages offre un support de lecture dense, traçable et imprimable pour l’évaluation académique, tandis que le diaporama PowerPoint animé en 3D (PRESENTATION_3D_TP5_TP6.pptx, 18 diapositives 16:9) facilite une soutenance orale claire, dynamique et rythmée.');

// ---------------------------------------------------------------------------
// PAGE 38: ANNEXE A — INVENTAIRE BINAIRE DES CAPTURES TP5
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Annexes', tocTitle: 'Annexes A & B — Inventaire & Extraits techniques' });
y = pageHeading(y, 'Annexe A', 'Inventaire binaire vérifié des captures d’écran TP5', 'Mesures réelles relevées directement sur les fichiers PNG présents dans le dépôt');

const capFiles = [
  ['01_accueil.png', 'Front-office initial WordPress', ASSETS.cap01],
  ['02_tableau_de_bord.png', 'Tableau de bord wp-admin', ASSETS.cap02],
  ['03_pages_wordpress.png', 'Liste des pages locales', ASSETS.cap03],
  ['04_edition_page.png', 'Édition de page (Gutenberg)', ASSETS.cap04],
  ['05_articles.png', 'Gestion des articles', ASSETS.cap05],
  ['06_categories.png', 'Gestion des catégories', ASSETS.cap06],
  ['07_menus.png', 'Écran Apparence / Menus', ASSETS.cap07],
  ['08_extensions.png', 'Liste des extensions installées', ASSETS.cap08],
  ['11_utilisateurs.png', 'Compte Administrateur admin_sdia', ASSETS.cap11],
  ['12_apparence.png', 'Thèmes et apparence active', ASSETS.cap12],
  ['13_accueil_mobile.png', 'Vue mobile du prototype de thème', ASSETS.cap13],
  ['14_menu_mobile.png', 'Menu tiroir mobile du prototype', ASSETS.cap14],
];

const capRows = capFiles.map(([name, desc, pth]) => {
  if (!hasFile(pth)) return [name, desc, 'ABSENT', '—', '—'];
  const stat = fs.statSync(pth);
  const d = getImgDims(pth);
  return [name, desc, `${d.w} × ${d.h} px`, `${(stat.size / 1024).toFixed(1)} Ko`, 'PNG VALIDE'];
});

y = drawTable(y,
  ['Fichier', 'Description', 'Dimensions', 'Poids', 'Statut'],
  capRows,
  [124, 156, 82, 62, CW - 424],
  { fontSize: 7.4, padY: 4, caption: 'Tableau 26 — Audit binaire des 12 fichiers PNG présents dans TP5_WORDPRESS/documentation/captures/.' }
);

y = h2(y, 'État des autres ressources graphiques du projet');
y = drawTable(y,
  ['Dossier / Asset', 'Usage', 'Format', 'Observation'],
  [
    ['public/images/*.jpg (6 fichiers)', 'Illustrations éditoriales du portail & articles', 'JPEG', 'Total ~1,3 Mo ; optimisées pour le web'],
    ['src/assets/images/*_3d_*.jpg (4 fichiers)', 'Visuels 3D originaux (PDF 40 p. & PPTX 3D)', 'JPEG 16:9', 'Palette cohérente Navy / Blue / Cyan'],
    ['TP6_PRESTASHOP/documentation/captures/', '19 captures PrestaShop attendues', '—', '0 fichier présent (TP6 BLOCKED)'],
  ],
  [158, 165, 62, CW - 385],
  { fontSize: 7.5, padY: 4, caption: 'Tableau 27 — Inventaire des ressources visuelles embarquées.' }
);

// ---------------------------------------------------------------------------
// PAGE 39: ANNEXE B — ARBORESCENCE & EXTRAITS DE CODE
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Annexes' });
y = pageHeading(y, 'Annexe B', 'Arborescence du projet et extraits de code clés', 'Structure vérifiée du dépôt et protections implémentées dans Express');

y = drawCodeBox(y, 'Arborescence principale du dépôt Culture Digitale SDIA', `culture/
├── server.js                      # Serveur Express 4.21 (port 3000, host 0.0.0.0)
├── data/
│   ├── siteData.js                # 10 pages, catégories, galerie & articles de base
│   └── sujet5Data.js              # 3 études Master Sujet 5 & 5 pages dédiées
├── views/                         # 9 gabarits EJS (header, footer, front-page, rapport...)
├── public/                        # CSS, JS, 6 images éditoriales, ressources statiques
├── report_src/                    # Sources Markdown du rapport intégral (90 pages)
├── RAPPORT_FINAL_TP5_TP6/         # Livrables : PDF 90 p., PDF 40 p., DOCX, PPTX 3D, MD
├── TP5_WORDPRESS/                 # Audit TP5, fiches & 12 captures PNG valides
├── TP6_PRESTASHOP/                # Spécifications TP6 & journal d'audit factuel
└── scripts/                       # build_report_40.mjs, build_pptx_3d.mjs, qa_verify.mjs`, { fontSize: 7.1 });

y = drawCodeBox(y, 'Protection anti-path traversal (extrait de server.js)', `app.get('/rapport/download/:filename', (req, res) => {
  const filename = String(req.params.filename || '');
  if (!Object.prototype.hasOwnProperty.call(REPORT_FILES, filename)) {
    return res.status(404).render('404', { ... });
  }
  const meta = REPORT_FILES[filename];
  const filePath = path.join(REPORT_DIR, filename);
  res.setHeader('Content-Type', meta.mime);
  return res.download(filePath, filename);
});`, { fontSize: 7.1 });

y = drawCodeBox(y, 'Validation stricte du formulaire /contact (honeypot + débit)', `if (honeypot) {
  return res.render('page', { contactStatus: { type: 'success', text: 'Traité.' } });
}
if (recentHits.length >= CONTACT_RATE_MAX) {   // 5 requêtes / 10 min par IP
  return res.status(429).render('page', { ... });
}`, { fontSize: 7.1 });

// ---------------------------------------------------------------------------
// PAGE 40: BIBLIOGRAPHIE & COLOPHON
// ---------------------------------------------------------------------------
y = beginPage({ section: 'Bibliographie & Colophon', tocTitle: 'Bibliographie & sources vérifiées' });
y = pageHeading(y, 'Sources vérifiées', 'Bibliographie sélective et webographie', 'Références académiques, institutionnelles, cybersécurité et documentations officielles');

const bibGroups = [
  {
    title: 'Ouvrages et articles académiques fondamentaux',
    refs: [
      'Simon, H. A. (1971). Designing Organizations for an Information-Rich World. Johns Hopkins University Press.',
      'Shapiro, C., & Varian, H. R. (1999). Information Rules: A Strategic Guide to the Network Economy. Harvard Business School Press.',
      'Rochet, J.-C., & Tirole, J. (2003). Platform Competition in Two-Sided Markets. JEEA, 1(4), 990–1029.',
      'Wu, T. (2016). The Attention Merchants. New York : Knopf.',
      'Zuboff, S. (2019). The Age of Surveillance Capitalism. PublicAffairs (éd. fr. Zulma, 2020).',
      'Gray, M. L., & Suri, S. (2019). Ghost Work. Boston : Houghton Mifflin Harcourt.',
      'Casilli, A. A. (2019). En attendant les robots : enquête sur le travail du clic. Paris : Seuil.',
    ],
  },
  {
    title: 'Institutions, éthique, réglementation & cybersécurité',
    refs: [
      'OCDE — OECD AI Principles & Digital Economy Resources (oecd.ai / oecd.org).',
      'UNESCO (2021) — Recommandation sur l’éthique de l’IA & Media and Information Literacy.',
      'Union européenne (2016) — Règlement général sur la protection des données (RGPD 2016/679).',
      'Commission européenne — Digital Markets Act (DMA, digital-markets-act.ec.europa.eu).',
      'CNIL — Ressources sur la protection des données personnelles et le consentement (cnil.fr).',
      'OMS Europe (2024) — A focus on adolescent social media use and gaming.',
      'NIST (2024) — Cybersecurity Framework (CSF) 2.0 & Privacy Framework ; CISA Secure Our World.',
    ],
  },
  {
    title: 'Documentations techniques officielles & sources internes',
    refs: [
      'WordPress.org — Developer Resources, Block Editor Handbook, Roles and Capabilities.',
      'PrestaShop Project — DevDocs 8/9, System Requirements & PHP Compatibility Charts.',
      'Symfony, PHP 8.3 Manual, MariaDB 10.11 Documentation, Apache Friends (XAMPP), W3C WCAG 2.1.',
      'Sources primaires du dépôt : TP5-Guide-WordPress.md, TP6-Guide-PrestaShop.md, AUDIT_INITIAL.md, fiche_configuration.md (TP5 & TP6), RAPPORT_VALIDATION.md.',
    ],
  },
];

for (const g of bibGroups) {
  y = h2(y, g.title);
  g.refs.forEach((r, idx) => {
    doc.font('sansBold').fontSize(7.6).fillColor(C.blue).text('•', ML + 2, y, { width: 10, lineBreak: false });
    doc.font('serif').fontSize(8.2).fillColor(C.ink).text(r, ML + 12, y, { width: CW - 12, lineGap: 1.8 });
    y = doc.y + 3.2;
  });
  y += 6;
}

// Closing colophon banner
const colY = 678;
doc.roundedRect(ML, colY, CW, 92, 6).fill(C.navy);
doc.rect(ML, colY, CW, 4).fill(C.blue);
doc.font('sansBold').fontSize(8.2).fillColor('#93C5FD').text('COLOPHON — LIVRABLES OFFICIELS DU PROJET', ML + 16, colY + 14, { width: CW - 32 });
doc.font('serif').fontSize(8.8).fillColor(C.white).text(
  'Université Moulay Ismaïl — Faculté des Sciences de Meknès · Master SDIA (Semestre 7) · AU 2026–2027.\n' +
  'Ce PDF de 40 pages a été généré par programme avec PDFKit. Il accompagne le rapport intégral de 90 pages ' +
  '(RAPPORT_FINAL_TP5_TP6.pdf) et la présentation PowerPoint animée en 3D (PRESENTATION_3D_TP5_TP6.pptx).',
  ML + 16, colY + 30, { width: CW - 32, lineGap: 3 }
);
doc.font('sansItalic').fontSize(7.6).fillColor('#94A3B8')
  .text('Édition vérifiée : 25 décembre 2026  ·  Aucun secret, mot de passe ou donnée personnelle réelle n’est exposé.', ML + 16, colY + 72, { width: CW - 32 });

// ---------------------------------------------------------------------------
// FILL DYNAMIC TABLE OF CONTENTS ON PAGE 4
// ---------------------------------------------------------------------------
doc.switchToPage(TOC_PAGE_INDEX);
let ty = pageHeading(TOP_Y, 'Navigation', 'Table des matières', 'Pagination synchronisée automatiquement avec les 40 pages A4');

const tocFixed = [
  { title: 'Couverture officielle', page: 1, level: 1 },
  ...TOC,
];

// Clean list layout with dot leaders
tocFixed.forEach((entry, idx) => {
  const isMain = entry.level === 1;
  doc.font(isMain ? 'sansBold' : 'serif').fontSize(isMain ? 10 : 9.2).fillColor(isMain ? C.navy : C.ink);
  const label = entry.title;
  const pgStr = String(entry.page);
  const rowBg = idx % 2 === 0 ? C.bgSoft : C.white;
  doc.roundedRect(ML, ty - 2, CW, 22, 3).fill(rowBg);
  doc.text(label, ML + 10, ty + 3, { width: CW - 55, lineBreak: false });
  doc.font('sansBold').fontSize(9.5).fillColor(C.blue).text(pgStr, W - MR - 40, ty + 3, { width: 30, align: 'right', lineBreak: false });
  ty += 25;
});

// Add compact summary guide underneath TOC
ty += 18;
ty = callout(ty, 'Repères de lecture rapide',
  '• Pages 1–7 : Cadrage institutionnel, synthèse bilingue, KPIs factuels et architecture globale.\n' +
  '• Pages 8–17 : TP5 WordPress (Culture Digitale SDIA) avec 12 captures PNG réelles auditées.\n' +
  '• Pages 18–25 : TP6 PrestaShop (SDIA Tech Store) — architecture Symfony, PHP 8.3 et blocage documenté.\n' +
  '• Pages 26–32 : Étude comparative multicritère + Dossier académique Sujet 5 (GAFAM, Attention, Données).\n' +
  '• Pages 33–40 : Portail migré Node.js, guides de lancement, analyse critique, annexes et bibliographie.',
  { bg: C.blueSoft, bar: C.blue }
);

// Visual breakdown bar of page allocation
const allocY = ty + 8;
doc.font('sansBold').fontSize(8.2).fillColor(C.navy).text('RÉPARTITION DES 40 PAGES DU RAPPORT', ML, allocY, { width: CW });
const segs = [
  { label: 'Intro', pages: 7, color: C.navy },
  { label: 'TP5 WP', pages: 10, color: C.blue },
  { label: 'TP6 PS', pages: 8, color: C.amber },
  { label: 'Comp.', pages: 2, color: C.cyan },
  { label: 'Sujet 5', pages: 5, color: '#6366F1' },
  { label: 'Guides & Ann.', pages: 8, color: C.emerald },
];
let sx = ML;
const barY = allocY + 15;
segs.forEach((s) => {
  const sw = (s.pages / 40) * CW;
  doc.rect(sx, barY, sw - 1.5, 22).fill(s.color);
  doc.font('sansBold').fontSize(7.2).fillColor(C.white).text(`${s.label} (${s.pages})`, sx, barY + 7, { width: sw - 1.5, align: 'center', lineBreak: false });
  sx += sw;
});

const totalPages = doc.bufferedPageRange().count;
doc.end();

stream.on('finish', () => {
  const size = fs.statSync(OUT_PDF).size;
  console.log(`Generated ${OUT_PDF}`);
  console.log(`Pages: ${totalPages} | Bytes: ${size} (${(size / 1024 / 1024).toFixed(2)} Mo)`);
  if (totalPages !== 40) {
    console.error(`ERROR: Expected exactly 40 pages, got ${totalPages}`);
    process.exit(1);
  }
});
