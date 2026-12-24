import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
  Header,
  Footer,
  PageNumber,
  ImageRun,
  PageBreak,
  TableOfContents,
} from 'docx';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'report_src');
const OUT_DIR = path.join(ROOT, 'RAPPORT_FINAL_TP5_TP6');

const FONTS = {
  regular: '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf',
  bold: '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf',
  italic: '/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',
  boldItalic: '/usr/share/fonts/truetype/liberation/LiberationSerif-BoldItalic.ttf',
  mono: '/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf',
  sansBold: '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
};

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN = 70.87; // 2.5 cm in pt
const CONTENT_WIDTH = A4_WIDTH - MARGIN * 2;
const CONTENT_BOTTOM = A4_HEIGHT - MARGIN;
const CM_TO_TWIP = 567;
const DOCX_MARGIN = Math.round(2.5 * CM_TO_TWIP); // 1418 twips

const NAVY = '#13243B';
const BLUE = '#286CF0';
const MUTED = '#526071';
const LINE_GRAY = '#CBD6E2';
const LIGHT_BG = '#F4F7FB';
const QUOTE_BG = '#F0F4FA';

// Read image dimensions without external deps (PNG + JPEG)
function getImageDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { type: 'png', width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), buf };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 9) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return {
          type: 'jpg',
          height: buf.readUInt16BE(i + 5),
          width: buf.readUInt16BE(i + 7),
          buf,
        };
      }
      const len = buf.readUInt16BE(i + 2);
      i += 2 + len;
    }
  }
  return { type: 'jpg', width: 800, height: 600, buf };
}

function fitImage(origW, origH, maxW, maxH) {
  let w = maxW;
  let h = (origH / origW) * w;
  if (h > maxH) {
    h = maxH;
    w = (origW / origH) * h;
  }
  return { width: Math.round(w), height: Math.round(h) };
}

// Inline Markdown tokenizer: supports **bold**, *italic*, `code`, including nested `code` inside bold/italic
function parseInline(text) {
  const src = String(text || '');
  const tokens = [];
  let i = 0;
  let bold = false;
  let italic = false;
  let buf = '';

  const flush = (isCode = false, codeStr = null) => {
    if (isCode) {
      if (buf) { tokens.push({ text: buf, bold, italic, code: false }); buf = ''; }
      if (codeStr) tokens.push({ text: codeStr, bold, italic, code: true });
      return;
    }
    if (buf) {
      tokens.push({ text: buf, bold, italic, code: false });
      buf = '';
    }
  };

  while (i < src.length) {
    if (src[i] === '`') {
      const end = src.indexOf('`', i + 1);
      if (end !== -1) {
        flush(true, src.slice(i + 1, end));
        i = end + 1;
        continue;
      }
    }
    if (src[i] === '*' && src[i + 1] === '*') {
      flush();
      bold = !bold;
      i += 2;
      continue;
    }
    if (src[i] === '*') {
      // Only treat single * as italic toggle when not surrounded by spaces on both sides (multiplication)
      const prev = src[i - 1] || ' ';
      const next = src[i + 1] || ' ';
      if (italic && /\S/.test(prev)) {
        flush();
        italic = false;
        i += 1;
        continue;
      }
      if (!italic && /\S/.test(next) && !/[a-zA-Z0-9_]/.test(prev)) {
        flush();
        italic = true;
        i += 1;
        continue;
      }
    }
    buf += src[i];
    i += 1;
  }
  flush();
  return tokens.filter((t) => t.text.length > 0);
}

function stripInline(text) {
  return parseInline(text).map((t) => t.text).join('').trim();
}

// Block Markdown parser tailored to our structured academic source
function parseMarkdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;
  let figureIndex = 0;
  let tableIndex = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) { i++; continue; }

    // Special HTML comment markers
    if (trimmed === '<!-- COVER_PAGE -->') {
      blocks.push({ type: 'coverStart' });
      i++; continue;
    }
    if (trimmed === '<!-- PAGE_BREAK -->') {
      blocks.push({ type: 'pageBreak' });
      i++; continue;
    }
    if (trimmed === '<!-- TABLE_OF_CONTENTS -->') {
      blocks.push({ type: 'toc' });
      i++; continue;
    }
    if (trimmed === '<!-- LIST_OF_FIGURES -->') {
      blocks.push({ type: 'lof' });
      i++; continue;
    }
    if (trimmed === '<!-- LIST_OF_TABLES -->') {
      blocks.push({ type: 'lot' });
      i++; continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++; continue;
    }

    // Code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      blocks.push({ type: 'code', lang, text: codeLines.join('\n') });
      continue;
    }

    // Headings
    const hm = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (hm) {
      blocks.push({ type: 'heading', level: hm[1].length, text: hm[2].trim() });
      i++; continue;
    }

    // Image ![caption](/path)
    const im = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (im) {
      figureIndex++;
      const relPath = im[2].replace(/^\/+/, '');
      const absPath = path.join(ROOT, relPath);
      blocks.push({
        type: 'image',
        num: figureIndex,
        caption: im[1].trim(),
        path: absPath,
      });
      i++; continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'quote', text: qLines.join(' ') });
      continue;
    }

    // Table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const rows = [];
      const parseRow = (r) =>
        r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      rows.push(parseRow(lines[i]));
      i += 2; // skip header + separator
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', rows });
      continue;
    }

    // Bullet or numbered list item
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    // Paragraph (join contiguous non-blank plain lines)
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('![') &&
      !lines[i].trim().startsWith('<!--') &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    const pText = pLines.join(' ');
    // Detect table caption line **Tableau X.Y [bis|ter|quater]** — *...*
    if (/^\*\*Tableau\s+[A-Z0-9.]+(?:\s+(?:bis|ter|quater))?\*\*/i.test(pText)) {
      tableIndex++;
      blocks.push({ type: 'tableCaption', num: tableIndex, text: pText });
    } else {
      blocks.push({ type: 'paragraph', text: pText });
    }
  }

  return blocks;
}

function loadCombinedMarkdown() {
  const files = fs
    .readdirSync(SRC_DIR)
    .filter((f) => /^\d+[a-z]?_.*\.md$/.test(f))
    .sort();
  return files.map((f) => fs.readFileSync(path.join(SRC_DIR, f), 'utf8')).join('\n\n');
}

// Compute smart relative column widths for a table
function computeColumnWidths(rows, totalWidth) {
  const cols = rows[0].length;
  const maxLens = new Array(cols).fill(4);
  for (const row of rows) {
    for (let c = 0; c < cols; c++) {
      const len = stripInline(row[c] || '').length;
      if (len > maxLens[c]) maxLens[c] = Math.min(len, 65);
    }
  }
  // Dampen huge differences so narrow numeric columns stay readable
  const weights = maxLens.map((l) => Math.pow(l, 0.65));
  const sum = weights.reduce((a, b) => a + b, 0);
  const minW = Math.min(34, totalWidth / (cols * 1.4));
  let widths = weights.map((w) => Math.max(minW, (w / sum) * totalWidth));
  const wSum = widths.reduce((a, b) => a + b, 0);
  return widths.map((w) => (w / wSum) * totalWidth);
}

// Helper: pick font & size for an inline token
function tokenFontSpec(tok, baseSize) {
  let font = 'Regular';
  if (tok.code) font = 'Mono';
  else if (tok.bold && tok.italic) font = 'BoldItalic';
  else if (tok.bold) font = 'Bold';
  else if (tok.italic) font = 'Italic';
  const size = tok.code ? Math.max(7.5, baseSize - 1.7) : baseSize;
  return { font, size };
}

// Break inline tokens into atomic words/spaces for clean cross-font wrapping & justification
function tokenizeToWords(doc, text, baseSize) {
  const runs = parseInline(text);
  const atoms = [];
  for (const run of runs) {
    const { font, size } = tokenFontSpec(run, baseSize);
    doc.font(font).fontSize(size);
    const parts = run.text.split(/(\s+)/);
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        atoms.push({ isSpace: true, text: ' ', font, size, width: doc.widthOfString(' '), code: false });
      } else {
        // Attach tiny leading/trailing punctuation with the word if adjacent
        const w = doc.widthOfString(part);
        atoms.push({ isSpace: false, text: part, font, size, width: w, code: run.code });
      }
    }
  }
  return atoms;
}

// Merge adjacent non-space atoms that have no space between them (e.g. "(`", "word", "`)")
function groupUnsplittable(atoms) {
  const groups = [];
  let cur = null;
  for (const a of atoms) {
    if (a.isSpace) {
      if (cur) { groups.push(cur); cur = null; }
      groups.push({ isSpace: true, width: a.width, atoms: [a] });
    } else {
      if (!cur) cur = { isSpace: false, width: 0, atoms: [] };
      cur.atoms.push(a);
      cur.width += a.width;
    }
  }
  if (cur) groups.push(cur);
  return groups;
}

function layoutRichLines(doc, text, baseSize, maxWidth) {
  const atoms = tokenizeToWords(doc, text, baseSize);
  // Break any single atom wider than maxWidth (e.g., long URLs) at '/' boundaries
  const safeAtoms = [];
  for (const a of atoms) {
    if (!a.isSpace && a.width > maxWidth - 10) {
      doc.font(a.font).fontSize(a.size);
      let chunk = '';
      for (const ch of a.text) {
        const next = chunk + ch;
        if (chunk.length > 0 && doc.widthOfString(next) > maxWidth - 12) {
          safeAtoms.push({ ...a, text: chunk, width: doc.widthOfString(chunk) });
          safeAtoms.push({ isSpace: true, text: '', font: a.font, size: a.size, width: 0, code: false });
          chunk = ch;
        } else {
          chunk = next;
        }
      }
      if (chunk) safeAtoms.push({ ...a, text: chunk, width: doc.widthOfString(chunk) });
    } else {
      safeAtoms.push(a);
    }
  }
  const groups = groupUnsplittable(safeAtoms);
  const lines = [];
  let cur = [];
  let curW = 0;

  for (const g of groups) {
    if (g.isSpace) {
      if (cur.length === 0) continue; // drop leading spaces
      cur.push(g);
      curW += g.width;
      continue;
    }
    if (cur.length > 0 && curW + g.width > maxWidth) {
      while (cur.length > 0 && cur[cur.length - 1].isSpace) {
        curW -= cur.pop().width;
      }
      if (cur.length > 0) lines.push({ groups: cur, width: curW });
      cur = [g];
      curW = g.width;
    } else {
      cur.push(g);
      curW += g.width;
    }
  }
  while (cur.length > 0 && cur[cur.length - 1].isSpace) {
    curW -= cur.pop().width;
  }
  if (cur.length > 0) lines.push({ groups: cur, width: curW });
  return lines;
}

// Custom inline rich-text renderer: zero PDFKit continued-text bugs, true justification & pagination!
function drawRichTextPDF(doc, text, opts = {}) {
  const fontSize = opts.fontSize ?? 12;
  const lineHeight = opts.lineHeight ?? (opts.lineGap != null ? fontSize * 1.15 + opts.lineGap : fontSize * 1.48);
  const align = opts.align ?? 'justify';
  const color = opts.color ?? '#1A202C';
  const xStart = opts.x ?? MARGIN;
  const width = opts.width ?? CONTENT_WIDTH;
  const onNewPage = opts.onNewPage ?? null;
  if (opts.y != null) doc.y = opts.y;

  const lines = layoutRichLines(doc, text, fontSize, width);
  if (lines.length === 0) return;

  doc.fillColor(color);
  lines.forEach((line, lIdx) => {
    if (onNewPage && doc.y + lineHeight > CONTENT_BOTTOM) {
      onNewPage();
    }
    const y = doc.y;
    const isLast = lIdx === lines.length - 1;
    const spaceGroups = line.groups.filter((g) => g.isSpace);
    const spaceCount = spaceGroups.length;
    const slack = width - line.width;

    let extraPerSpace = 0;
    let x = xStart;
    if (align === 'justify' && !isLast && spaceCount > 0 && slack > 0 && slack < width * 0.35) {
      extraPerSpace = slack / spaceCount;
    } else if (align === 'center') {
      x = xStart + Math.max(0, slack / 2);
    } else if (align === 'right') {
      x = xStart + Math.max(0, slack);
    }

    for (const g of line.groups) {
      if (g.isSpace) {
        x += g.width + extraPerSpace;
        continue;
      }
      for (const a of g.atoms) {
        if (a.code) {
          doc
            .save()
            .rect(x - 1, y + 0.5, a.width + 2, fontSize + 1)
            .fillColor('#EFF3F8')
            .fill()
            .restore();
        }
        doc
          .font(a.font)
          .fontSize(a.size)
          .fillColor(a.code ? '#1E3A5F' : color)
          .text(a.text, x, y + (a.code ? 1.1 : 0), { lineBreak: false });
        x += a.width;
      }
    }
    doc.y = y + lineHeight;
  });
  doc.x = xStart;
}

function measureRichTextHeight(doc, text, fontSize, width, lineGap = null) {
  const lineHeight = lineGap != null ? fontSize * 1.15 + lineGap : fontSize * 1.48;
  const lines = layoutRichLines(doc, text, fontSize, width);
  return Math.max(lineHeight, lines.length * lineHeight);
}

function renderPdf(blocks, metaFromPass1 = null, outPath = null) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
      bufferPages: true,
      autoFirstPage: true,
      info: {
        Title: 'Conception, audit et analyse comparative — TP5 WordPress & TP6 PrestaShop',
        Author: 'Master SDIA-S7 — Faculté des Sciences de Meknès',
        Subject: 'Culture digitale — Sujet 5 : Économie du numérique et économie de l’attention',
      },
    });

    doc.registerFont('Regular', FONTS.regular);
    doc.registerFont('Bold', FONTS.bold);
    doc.registerFont('Italic', FONTS.italic);
    doc.registerFont('BoldItalic', FONTS.boldItalic);
    doc.registerFont('Mono', FONTS.mono);
    doc.registerFont('SansBold', FONTS.sansBold);

    const sink = outPath ? fs.createWriteStream(outPath) : null;
    if (sink) {
      doc.pipe(sink);
      sink.on('error', reject);
    } else {
      doc.on('data', () => {}); // discard pass 1 bytes
    }

    const headings = [];
    const figures = [];
    const tables = [];
    const pageMeta = []; // track section header per page (1-indexed)
    let currentSection = 'Pages préliminaires';
    let pageNum = 1;
    let inCover = false;

    const recordPageMeta = () => {
      pageMeta[pageNum] = { section: currentSection, isCover: inCover };
    };
    recordPageMeta();

    doc.on('pageAdded', () => {
      pageNum++;
      inCover = false;
      recordPageMeta();
    });

    const newPage = () => {
      doc.addPage();
    };

    const ensureSpace = (needed) => {
      if (doc.y + needed > CONTENT_BOTTOM) {
        newPage();
      }
    };

    const drawCoverPage = () => {
      inCover = true;
      recordPageMeta();
      // Decorative frame
      doc
        .save()
        .rect(36, 36, A4_WIDTH - 72, A4_HEIGHT - 72)
        .lineWidth(2)
        .strokeColor(NAVY)
        .stroke()
        .rect(42, 42, A4_WIDTH - 84, A4_HEIGHT - 84)
        .lineWidth(0.75)
        .strokeColor(BLUE)
        .stroke()
        .rect(42, 42, A4_WIDTH - 84, 18)
        .fillColor(NAVY)
        .fill()
        .restore();

      doc.y = 95;
      doc
        .font('SansBold')
        .fontSize(15)
        .fillColor(NAVY)
        .text('UNIVERSITÉ MOULAY ISMAÏL', MARGIN, doc.y, { width: CONTENT_WIDTH, align: 'center' });
      doc.moveDown(0.35);
      doc
        .font('Bold')
        .fontSize(13)
        .fillColor(BLUE)
        .text('FACULTÉ DES SCIENCES DE MEKNÈS', { width: CONTENT_WIDTH, align: 'center' });
      doc.moveDown(0.25);
      doc
        .font('Regular')
        .fontSize(12)
        .fillColor(MUTED)
        .text("Département d'Informatique — Master SDIA (Semestre 7)", { width: CONTENT_WIDTH, align: 'center' });

      doc.moveDown(1.5);
      doc
        .save()
        .moveTo(150, doc.y)
        .lineTo(A4_WIDTH - 150, doc.y)
        .lineWidth(1.5)
        .strokeColor(BLUE)
        .stroke()
        .restore();

      doc.moveDown(1.8);
      doc
        .font('Bold')
        .fontSize(11)
        .fillColor(BLUE)
        .text('MODULE : CULTURE DIGITALE', { width: CONTENT_WIDTH, align: 'center' });
      doc.moveDown(0.3);
      doc
        .font('Italic')
        .fontSize(11)
        .fillColor(MUTED)
        .text("Sujet 5 — Économie du numérique et économie de l'attention", { width: CONTENT_WIDTH, align: 'center' });

      doc.moveDown(2.2);
      // Title box
      const boxY = doc.y;
      const boxH = 166;
      doc
        .save()
        .rect(MARGIN - 8, boxY - 12, CONTENT_WIDTH + 16, boxH)
        .fillColor(LIGHT_BG)
        .fill()
        .rect(MARGIN - 8, boxY - 12, 5, boxH)
        .fillColor(NAVY)
        .fill()
        .restore();

      doc
        .font('SansBold')
        .fontSize(18.5)
        .fillColor(NAVY)
        .text('CONCEPTION, AUDIT ET ANALYSE COMPARATIVE DE DEUX PLATEFORMES CMS OPEN SOURCE', MARGIN + 8, boxY + 6, {
          width: CONTENT_WIDTH - 16,
          align: 'center',
          lineGap: 6,
        });
      doc.moveDown(0.75);
      doc
        .font('Bold')
        .fontSize(13)
        .fillColor(BLUE)
        .text('TP5 : WordPress (Culture Digitale SDIA)\nTP6 : PrestaShop (SDIA Tech Store)', MARGIN + 8, doc.y, {
          width: CONTENT_WIDTH - 16,
          align: 'center',
          lineGap: 5,
        });

      doc.y = boxY + boxH + 14;
      doc
        .font('Italic')
        .fontSize(11.5)
        .fillColor(MUTED)
        .text("Ouvrage académique de synthèse, d'audit technique factuel et d'évaluation comparative", MARGIN, doc.y, {
          width: CONTENT_WIDTH,
          align: 'center',
        });

      // Metadata block near bottom
      const metaRows = [
        ['Établissement', 'Université Moulay Ismaïl — Faculté des Sciences, Meknès'],
        ['Formation', 'Master Sciences des Données et Intelligence Artificielle (SDIA — S7)'],
        ['Module & Sujet', "Culture digitale — Sujet 5 : Économie du numérique"],
        ['Étudiant / Groupe', '[Nom Prénom / G1 ou G2 — non renseignés dans les sources]'],
        ['Encadrant', '[Nom de l’enseignant — non renseigné dans les sources]'],
        ['Dates des constats', '17 décembre 2026 (TP6) et 18 décembre 2026 (TP5)'],
      ];

      let my = 562;
      doc.font('Regular').fontSize(10);
      for (const [k, v] of metaRows) {
        doc
          .save()
          .rect(MARGIN, my, CONTENT_WIDTH, 28)
          .fillColor((my - 562) % 56 === 0 ? LIGHT_BG : '#FFFFFF')
          .fill()
          .rect(MARGIN, my, CONTENT_WIDTH, 28)
          .lineWidth(0.5)
          .strokeColor(LINE_GRAY)
          .stroke()
          .restore();
        doc.font('Bold').fontSize(9.5).fillColor(NAVY).text(k, MARGIN + 8, my + 8, { width: 130, lineBreak: false });
        doc.font('Regular').fontSize(9.5).fillColor('#1A202C').text(v, MARGIN + 145, my + 8, { width: CONTENT_WIDTH - 155, lineBreak: false });
        my += 28;
      }

      const savedBottom = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;
      doc
        .font('Bold')
        .fontSize(11)
        .fillColor(NAVY)
        .text('ANNÉE UNIVERSITAIRE 2026 – 2027', MARGIN, 760, { width: CONTENT_WIDTH, align: 'center', lineBreak: false });
      doc.page.margins.bottom = savedBottom;
    };

    const drawDotLine = (label, pageStr, indent = 0, isBold = false) => {
      ensureSpace(14);
      const y = doc.y;
      const x = MARGIN + indent;
      const cleanLabel = String(label || '').replace(/\s+/g, ' ').trim();
      const maxLabelW = CONTENT_WIDTH - indent - 42;
      doc.font(isBold ? 'Bold' : 'Regular').fontSize(isBold ? 9.4 : 8.4).fillColor(isBold ? NAVY : '#1A202C');
      let truncated = cleanLabel;
      if (doc.widthOfString(truncated) > maxLabelW) {
        while (truncated.length > 10 && doc.widthOfString(truncated + '…') > maxLabelW) {
          truncated = truncated.slice(0, -1);
        }
        truncated = truncated.trimEnd() + '…';
      }
      doc.text(truncated, x, y, { lineBreak: false });
      const lw = doc.widthOfString(truncated);
      const pw = doc.widthOfString(String(pageStr));
      const dotsStart = x + lw + 5;
      const dotsEnd = MARGIN + CONTENT_WIDTH - pw - 5;
      if (dotsEnd > dotsStart) {
        doc.font('Regular').fontSize(7.8).fillColor('#94A3B8');
        const dotCount = Math.floor((dotsEnd - dotsStart) / doc.widthOfString('.'));
        doc.text('.'.repeat(Math.max(0, dotCount)), dotsStart, y + 0.5, { lineBreak: false });
      }
      doc.font(isBold ? 'Bold' : 'Regular').fontSize(isBold ? 9.4 : 8.4).fillColor(NAVY);
      doc.text(String(pageStr), MARGIN + CONTENT_WIDTH - pw, y, { lineBreak: false });
      doc.y = y + (isBold ? 12.6 : 10.6);
    };

    const drawHeading = (text, level) => {
      const clean = stripInline(text);
      const size = level === 1 ? 16 : level === 2 ? 13 : 11.8;
      const spaceBefore = level === 1 ? 8 : level === 2 ? 10 : 7;
      const spaceAfter = level === 1 ? 6 : level === 2 ? 4 : 3;
      ensureSpace(size * 1.6 + spaceBefore + 26);
      if (doc.y > MARGIN + 4) doc.y += spaceBefore;

      if (level === 1 && !/^(Dédicace|Remerciements|Résumé|Abstract|Liste des|Table des matières)/i.test(clean)) {
        currentSection = clean.length > 52 ? clean.slice(0, 49) + '…' : clean;
        pageMeta[pageNum] = { section: currentSection, isCover: false };
      }

      headings.push({ level, title: clean, page: pageNum });

      if (level <= 2 && metaFromPass1) {
        // Record PDF outline bookmark
        try {
          if (level === 1) doc.outline.addItem(clean);
        } catch {}
      }

      const startY = doc.y;
      doc
        .font(level === 3 ? 'BoldItalic' : 'Bold')
        .fontSize(size)
        .fillColor(level === 1 ? NAVY : level === 2 ? '#1E3A5F' : '#2C4A70')
        .text(clean, MARGIN, startY, { width: CONTENT_WIDTH, align: 'left', lineGap: 2 });

      if (level === 1) {
        doc
          .save()
          .moveTo(MARGIN, doc.y + 2)
          .lineTo(MARGIN + CONTENT_WIDTH, doc.y + 2)
          .lineWidth(1.4)
          .strokeColor(BLUE)
          .stroke()
          .restore();
        doc.y += 4;
      }
      doc.y += spaceAfter;
    };

    const drawTable = (rows) => {
      if (!rows || rows.length === 0) return;
      const colWidths = computeColumnWidths(rows, CONTENT_WIDTH);
      const isLongAbbr = rows.length > 25 && rows[0].length === 2;
      const fontSize = isLongAbbr ? 7.6 : rows[0].length >= 6 ? 7.8 : rows[0].length >= 5 ? 8.1 : 8.5;
      const padX = 4;
      const padY = isLongAbbr ? 2.1 : 3.1;
      const lineGap = isLongAbbr ? 1 : 1.5;

      const drawRow = (row, isHeader, alt) => {
        // Compute row height
        let rowH = isLongAbbr ? 11.5 : 14;
        for (let c = 0; c < row.length; c++) {
          const cellText = stripInline(row[c] || '');
          doc.font(isHeader ? 'Bold' : 'Regular').fontSize(fontSize);
          const h = doc.heightOfString(cellText, { width: colWidths[c] - padX * 2, lineGap });
          if (h + padY * 2 > rowH) rowH = h + padY * 2;
        }
        if (doc.y + rowH > CONTENT_BOTTOM) {
          newPage();
          if (!isHeader) {
            drawRow(rows[0], true, false);
          }
        }
        const y = doc.y;
        let x = MARGIN;
        for (let c = 0; c < row.length; c++) {
          const w = colWidths[c];
          doc
            .save()
            .rect(x, y, w, rowH)
            .fillColor(isHeader ? NAVY : alt ? LIGHT_BG : '#FFFFFF')
            .fill()
            .rect(x, y, w, rowH)
            .lineWidth(0.5)
            .strokeColor(LINE_GRAY)
            .stroke()
            .restore();
          doc
            .font(isHeader ? 'Bold' : 'Regular')
            .fontSize(fontSize)
            .fillColor(isHeader ? '#FFFFFF' : '#1A202C')
            .text(stripInline(row[c] || ''), x + padX, y + padY, {
              width: w - padX * 2,
              lineGap,
              align: 'left',
            });
          x += w;
        }
        doc.y = y + rowH;
      };

      ensureSpace(36);
      doc.y += 4;
      rows.forEach((row, rIdx) => drawRow(row, rIdx === 0, rIdx % 2 === 0));
      doc.y += 5;
    };

    // Walk blocks
    let skippingCoverMd = false;
    for (const b of blocks) {
      if (b.type === 'coverStart') {
        drawCoverPage();
        skippingCoverMd = true;
        continue;
      }
      if (skippingCoverMd) {
        if (b.type === 'pageBreak') {
          skippingCoverMd = false;
          newPage();
        }
        continue;
      }

      if (b.type === 'pageBreak') {
        if (doc.y > MARGIN + 2) newPage();
        continue;
      }

      if (b.type === 'hr') {
        doc.y += 6;
        doc.save().moveTo(MARGIN, doc.y).lineTo(MARGIN + CONTENT_WIDTH, doc.y).lineWidth(0.6).strokeColor(LINE_GRAY).stroke().restore();
        doc.y += 10;
        continue;
      }

      if (b.type === 'toc') {
        drawHeading('Table des matières', 1);
        const list = metaFromPass1 ? metaFromPass1.headings.filter((h) => h.level <= 2 && !/^(Table des matières|Liste des)/i.test(h.title)) : [];
        if (list.length === 0) {
          doc.font('Italic').fontSize(10).fillColor(MUTED).text('(Calculée automatiquement lors de la seconde passe.)', MARGIN, doc.y);
          doc.y += 300;
        } else {
          for (const h of list) {
            drawDotLine(h.title, h.page, h.level === 2 ? 14 : 0, h.level === 1);
          }
        }
        continue;
      }

      if (b.type === 'lof') {
        drawHeading('Liste des figures', 1);
        const list = metaFromPass1 ? metaFromPass1.figures : [];
        if (list.length === 0) {
          doc.font('Italic').fontSize(10).fillColor(MUTED).text('(Calculée automatiquement.)', MARGIN, doc.y);
          doc.y += 220;
        } else {
          for (const f of list) {
            drawDotLine(`Figure ${f.num} — ${f.caption}`, f.page, 0, false);
          }
        }
        continue;
      }

      if (b.type === 'lot') {
        drawHeading('Liste des tableaux', 1);
        const list = metaFromPass1 ? metaFromPass1.tables : [];
        if (list.length === 0) {
          doc.font('Italic').fontSize(10).fillColor(MUTED).text('(Calculée automatiquement.)', MARGIN, doc.y);
          doc.y += 240;
        } else {
          for (const t of list) {
            drawDotLine(t.title, t.page, 0, false);
          }
        }
        continue;
      }

      if (b.type === 'heading') {
        drawHeading(b.text, b.level);
        continue;
      }

      if (b.type === 'paragraph') {
        const est = Math.min(measureRichTextHeight(doc, b.text, 12, CONTENT_WIDTH), 90);
        ensureSpace(Math.min(est, 36));
        drawRichTextPDF(doc, b.text, { fontSize: 12, lineHeight: 16.5, align: 'justify', x: MARGIN, y: doc.y, width: CONTENT_WIDTH, onNewPage: newPage });
        doc.y += 4.5;
        continue;
      }

      if (b.type === 'quote') {
        const qH = measureRichTextHeight(doc, b.text, 10.6, CONTENT_WIDTH - 22, 3.8) + 12;
        ensureSpace(Math.min(qH, 140));
        const qY = doc.y;
        doc
          .save()
          .rect(MARGIN, qY, CONTENT_WIDTH, qH)
          .fillColor(QUOTE_BG)
          .fill()
          .rect(MARGIN, qY, 3.5, qH)
          .fillColor(BLUE)
          .fill()
          .restore();
        drawRichTextPDF(doc, b.text, { fontSize: 10.6, lineHeight: 15.0, align: 'justify', x: MARGIN + 12, y: qY + 6, width: CONTENT_WIDTH - 22, color: '#1E293B' });
        doc.y = qY + qH + 6;
        continue;
      }

      if (b.type === 'list') {
        const isBib = currentSection.startsWith('Références bibliographiques');
        b.items.forEach((item, idx) => {
          const prefix = b.ordered ? `${idx + 1}. ` : '• ';
          ensureSpace(isBib ? 16 : 19);
          const itemY = doc.y;
          doc.font('Bold').fontSize(isBib ? 10 : 11).fillColor(BLUE).text(prefix, MARGIN + 5, itemY, { width: 20, lineBreak: false });
          drawRichTextPDF(doc, item, {
            fontSize: isBib ? 10.6 : 12,
            lineHeight: isBib ? 14.5 : 16.4,
            align: isBib ? 'left' : 'justify',
            x: MARGIN + 24,
            y: itemY,
            width: CONTENT_WIDTH - 24,
            onNewPage: newPage,
          });
          doc.y += isBib ? 2.2 : 1.5;
        });
        doc.y += 3;
        continue;
      }

      if (b.type === 'table') {
        drawTable(b.rows);
        continue;
      }

      if (b.type === 'tableCaption') {
        const clean = stripInline(b.text);
        tables.push({ num: b.num, title: clean, page: pageNum });
        ensureSpace(20);
        drawRichTextPDF(doc, b.text, { fontSize: 9.2, lineHeight: 12.2, align: 'center', x: MARGIN, y: doc.y, width: CONTENT_WIDTH, color: MUTED, onNewPage: newPage });
        doc.y += 6.5;
        continue;
      }

      if (b.type === 'code') {
        const codeLines = b.text.split('\n');
        const codeFont = 6.9;
        const codeGap = 1.6;
        const cH = codeLines.length * (codeFont * 1.15 + codeGap) + 12;
        ensureSpace(Math.min(cH, 220));
        const cY = doc.y;
        doc
          .save()
          .rect(MARGIN, cY, CONTENT_WIDTH, Math.min(cH, CONTENT_BOTTOM - cY))
          .fillColor('#F1F5F9')
          .fill()
          .rect(MARGIN, cY, CONTENT_WIDTH, Math.min(cH, CONTENT_BOTTOM - cY))
          .lineWidth(0.5)
          .strokeColor(LINE_GRAY)
          .stroke()
          .restore();
        doc
          .font('Mono')
          .fontSize(codeFont)
          .fillColor('#0F172A')
          .text(b.text, MARGIN + 8, cY + 6, { width: CONTENT_WIDTH - 16, lineGap: codeGap });
        doc.y += 7;
        continue;
      }

      if (b.type === 'image') {
        if (!fs.existsSync(b.path)) continue;
        const info = getImageDimensions(b.path);
        // For ultra-tall mobile screenshot, cap height so it fits neatly on 1 page
        const isTall = info.height / info.width > 3;
        const maxW = isTall ? 150 : CONTENT_WIDTH - 36;
        const maxH = isTall ? 350 : 215;
        const dims = fitImage(info.width, info.height, maxW, maxH);
        ensureSpace(dims.height + 32);
        const imgX = MARGIN + (CONTENT_WIDTH - dims.width) / 2;
        const imgY = doc.y + 3;
        doc.save().rect(imgX - 1, imgY - 1, dims.width + 2, dims.height + 2).lineWidth(0.6).strokeColor(LINE_GRAY).stroke().restore();
        doc.image(info.buf, imgX, imgY, { width: dims.width, height: dims.height });
        doc.y = imgY + dims.height + 4;
        figures.push({ num: b.num, caption: b.caption, page: pageNum });
        doc
          .font('Italic')
          .fontSize(9)
          .fillColor(MUTED)
          .text(`Figure ${b.num} — ${b.caption}`, MARGIN, doc.y, { width: CONTENT_WIDTH, align: 'center', lineGap: 1.5 });
        doc.y += 8;
      }
    }

    // Add running headers & footers across buffered pages (skip cover page = index 0)
    const range = doc.bufferedPageRange();
    const totalPages = range.count;
    for (let p = 0; p < totalPages; p++) {
      doc.switchToPage(p);
      if (p === 0) continue; // cover page
      const savedBottom = doc.page.margins.bottom;
      const savedTop = doc.page.margins.top;
      doc.page.margins.bottom = 0;
      doc.page.margins.top = 0;
      const meta = pageMeta[p + 1] || { section: '' };
      doc
        .font('Italic')
        .fontSize(8.5)
        .fillColor('#64748B')
        .text('Culture Digitale SDIA — TP5 WordPress & TP6 PrestaShop', MARGIN, 36, { width: CONTENT_WIDTH / 2, align: 'left', lineBreak: false });
      doc
        .font('Regular')
        .fontSize(8.5)
        .fillColor('#64748B')
        .text(meta.section, MARGIN + CONTENT_WIDTH / 2 - 20, 36, { width: CONTENT_WIDTH / 2 + 20, align: 'right', lineBreak: false });
      doc
        .save()
        .moveTo(MARGIN, 50)
        .lineTo(MARGIN + CONTENT_WIDTH, 50)
        .lineWidth(0.5)
        .strokeColor(LINE_GRAY)
        .stroke()
        .restore();

      // Footer
      const fy = A4_HEIGHT - 44;
      doc
        .save()
        .moveTo(MARGIN, fy - 6)
        .lineTo(MARGIN + CONTENT_WIDTH, fy - 6)
        .lineWidth(0.5)
        .strokeColor(LINE_GRAY)
        .stroke()
        .restore();
      doc
        .font('Regular')
        .fontSize(8.5)
        .fillColor('#64748B')
        .text('Master SDIA-S7 — Faculté des Sciences, Université Moulay Ismaïl, Meknès', MARGIN, fy, { width: CONTENT_WIDTH - 80, align: 'left', lineBreak: false });
      doc
        .font('Bold')
        .fontSize(8.5)
        .fillColor(NAVY)
        .text(`Page ${p + 1} / ${totalPages}`, MARGIN + CONTENT_WIDTH - 78, fy, { width: 78, align: 'right', lineBreak: false });
      doc.page.margins.bottom = savedBottom;
      doc.page.margins.top = savedTop;
    }

    doc.end();
    if (sink) {
      sink.on('finish', () => resolve({ totalPages, headings, figures, tables }));
    } else {
      doc.on('end', () => resolve({ totalPages, headings, figures, tables }));
    }
  });
}

// DOCX generator
function inlineToDocxRuns(text, baseOpts = {}) {
  const tokens = parseInline(text);
  const size = baseOpts.size ?? 24; // 12pt
  const color = baseOpts.color ?? '1A202C';
  return tokens.map((tok) =>
    new TextRun({
      text: tok.text,
      font: tok.code ? 'Courier New' : 'Times New Roman',
      size: tok.code ? Math.max(18, size - 3) : size,
      bold: tok.bold || baseOpts.bold || false,
      italics: tok.italic || baseOpts.italics || false,
      color,
    })
  );
}

async function renderDocx(blocks, pdfMeta, outPath) {
  const children = [];
  let skippingCoverMd = false;

  for (const b of blocks) {
    if (b.type === 'coverStart') {
      skippingCoverMd = true;
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 400, after: 120 },
          children: [new TextRun({ text: 'UNIVERSITÉ MOULAY ISMAÏL', font: 'Times New Roman', size: 30, bold: true, color: '13243B' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [new TextRun({ text: 'FACULTÉ DES SCIENCES DE MEKNÈS', font: 'Times New Roman', size: 26, bold: true, color: '286CF0' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 480 },
          children: [new TextRun({ text: "Département d'Informatique — Master SDIA (Semestre 7)", font: 'Times New Roman', size: 24, color: '526071' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 320, after: 80 },
          children: [new TextRun({ text: 'MODULE : CULTURE DIGITALE', font: 'Times New Roman', size: 22, bold: true, color: '286CF0' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 600 },
          children: [new TextRun({ text: "Sujet 5 — Économie du numérique et économie de l'attention", font: 'Times New Roman', size: 22, italics: true, color: '526071' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          shading: { type: ShadingType.CLEAR, fill: 'F4F7FB' },
          border: {
            left: { style: BorderStyle.SINGLE, size: 24, color: '13243B' },
            top: { style: BorderStyle.SINGLE, size: 6, color: 'CBD6E2' },
            bottom: { style: BorderStyle.SINGLE, size: 6, color: 'CBD6E2' },
            right: { style: BorderStyle.SINGLE, size: 6, color: 'CBD6E2' },
          },
          spacing: { before: 200, after: 180, line: 360 },
          children: [
            new TextRun({
              text: 'CONCEPTION, AUDIT ET ANALYSE COMPARATIVE DE DEUX PLATEFORMES CMS OPEN SOURCE',
              font: 'Times New Roman',
              size: 36,
              bold: true,
              color: '13243B',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120, line: 320 },
          children: [new TextRun({ text: 'TP5 : WordPress (Culture Digitale SDIA)  •  TP6 : PrestaShop (SDIA Tech Store)', font: 'Times New Roman', size: 26, bold: true, color: '286CF0' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 900 },
          children: [new TextRun({ text: "Ouvrage académique de synthèse, d'audit technique factuel et d'évaluation comparative", font: 'Times New Roman', size: 22, italics: true, color: '526071' })],
        })
      );

      // Cover metadata table
      const metaRows = [
        ['Établissement', 'Université Moulay Ismaïl — Faculté des Sciences, Meknès'],
        ['Formation', 'Master Sciences des Données et Intelligence Artificielle (SDIA — S7)'],
        ['Module & Sujet', "Culture digitale — Sujet 5 : Économie du numérique et économie de l'attention"],
        ['Étudiant / Groupe', '[Nom Prénom / G1 ou G2 — non renseignés dans les sources]'],
        ['Encadrant', '[Nom de l’enseignant — non renseigné dans les sources]'],
        ['Dates des constats', '17 décembre 2026 (TP6) et 18 décembre 2026 (TP5)'],
      ];
      children.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: metaRows.map(([k, v], idx) =>
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 30, type: WidthType.PERCENTAGE },
                  shading: { type: ShadingType.CLEAR, fill: idx % 2 === 0 ? 'F4F7FB' : 'FFFFFF' },
                  children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: k, font: 'Times New Roman', size: 20, bold: true, color: '13243B' })] })],
                }),
                new TableCell({
                  width: { size: 70, type: WidthType.PERCENTAGE },
                  shading: { type: ShadingType.CLEAR, fill: idx % 2 === 0 ? 'F4F7FB' : 'FFFFFF' },
                  children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: v, font: 'Times New Roman', size: 20, color: '1A202C' })] })],
                }),
              ],
            })
          ),
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 900 },
          children: [new TextRun({ text: 'ANNÉE UNIVERSITAIRE 2026 – 2027', font: 'Times New Roman', size: 24, bold: true, color: '13243B' })],
        })
      );
      continue;
    }

    if (skippingCoverMd) {
      if (b.type === 'pageBreak') {
        skippingCoverMd = false;
        children.push(new Paragraph({ children: [new PageBreak()] }));
      }
      continue;
    }

    if (b.type === 'pageBreak') {
      children.push(new Paragraph({ children: [new PageBreak()] }));
      continue;
    }

    if (b.type === 'hr') {
      children.push(new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'CBD6E2' } }, spacing: { before: 120, after: 120 }, children: [] }));
      continue;
    }

    if (b.type === 'toc') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 180, after: 180 },
          children: [new TextRun({ text: 'Table des matières', font: 'Times New Roman', size: 34, bold: true, color: '13243B' })],
        }),
        new TableOfContents('Table des matières', { hyperlink: true, headingStyleRange: '1-2' }),
        new Paragraph({
          spacing: { before: 160 },
          children: [new TextRun({ text: '(Dans Microsoft Word ou LibreOffice, faites un clic droit → « Mettre à jour les champs » pour actualiser les numéros de pages automatiques.)', font: 'Times New Roman', size: 18, italics: true, color: '64748B' })],
        })
      );
      continue;
    }

    if (b.type === 'lof') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 180, after: 180 },
          children: [new TextRun({ text: 'Liste des figures', font: 'Times New Roman', size: 34, bold: true, color: '13243B' })],
        })
      );
      for (const f of pdfMeta.figures) {
        children.push(
          new Paragraph({
            spacing: { after: 80, line: 280 },
            children: [
              new TextRun({ text: `Figure ${f.num} — ${f.caption}  `, font: 'Times New Roman', size: 20, color: '1A202C' }),
              new TextRun({ text: `(p. ${f.page})`, font: 'Times New Roman', size: 20, bold: true, color: '13243B' }),
            ],
          })
        );
      }
      continue;
    }

    if (b.type === 'lot') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 180, after: 180 },
          children: [new TextRun({ text: 'Liste des tableaux', font: 'Times New Roman', size: 34, bold: true, color: '13243B' })],
        })
      );
      for (const t of pdfMeta.tables) {
        children.push(
          new Paragraph({
            spacing: { after: 80, line: 280 },
            children: [
              new TextRun({ text: `${t.title}  `, font: 'Times New Roman', size: 20, color: '1A202C' }),
              new TextRun({ text: `(p. ${t.page})`, font: 'Times New Roman', size: 20, bold: true, color: '13243B' }),
            ],
          })
        );
      }
      continue;
    }

    if (b.type === 'heading') {
      const level = b.level === 1 ? HeadingLevel.HEADING_1 : b.level === 2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_3;
      const size = b.level === 1 ? 34 : b.level === 2 ? 28 : 25;
      children.push(
        new Paragraph({
          heading: level,
          spacing: { before: b.level === 1 ? 260 : 200, after: b.level === 1 ? 140 : 90, line: 300 },
          border: b.level === 1 ? { bottom: { style: BorderStyle.SINGLE, size: 12, color: '286CF0' } } : undefined,
          children: [
            new TextRun({
              text: stripInline(b.text),
              font: 'Times New Roman',
              size,
              bold: true,
              italics: b.level === 3,
              color: b.level === 1 ? '13243B' : b.level === 2 ? '1E3A5F' : '2C4A70',
            }),
          ],
        })
      );
      continue;
    }

    if (b.type === 'paragraph') {
      children.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          spacing: { after: 140, line: 360 },
          children: inlineToDocxRuns(b.text, { size: 24 }),
        })
      );
      continue;
    }

    if (b.type === 'quote') {
      children.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          shading: { type: ShadingType.CLEAR, fill: 'F0F4FA' },
          border: { left: { style: BorderStyle.SINGLE, size: 18, color: '286CF0' } },
          indent: { left: 260, right: 200 },
          spacing: { before: 120, after: 160, line: 320 },
          children: inlineToDocxRuns(b.text, { size: 22, color: '1E293B' }),
        })
      );
      continue;
    }

    if (b.type === 'list') {
      b.items.forEach((item, idx) => {
        children.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { left: 360, hanging: 220 },
            spacing: { after: 80, line: 360 },
            children: [
              new TextRun({ text: b.ordered ? `${idx + 1}. ` : '• ', font: 'Times New Roman', size: 24, bold: true, color: '286CF0' }),
              ...inlineToDocxRuns(item, { size: 24 }),
            ],
          })
        );
      });
      continue;
    }

    if (b.type === 'table') {
      const colWidthsPct = computeColumnWidths(b.rows, 100);
      children.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: b.rows.map((row, rIdx) => {
            const isHeader = rIdx === 0;
            return new TableRow({
              tableHeader: isHeader,
              children: row.map((cell, cIdx) =>
                new TableCell({
                  width: { size: Math.round(colWidthsPct[cIdx]), type: WidthType.PERCENTAGE },
                  shading: {
                    type: ShadingType.CLEAR,
                    fill: isHeader ? '13243B' : rIdx % 2 === 0 ? 'F4F7FB' : 'FFFFFF',
                  },
                  margins: { top: 80, bottom: 80, left: 100, right: 100 },
                  children: [
                    new Paragraph({
                      spacing: { after: 0, line: 260 },
                      children: [
                        new TextRun({
                          text: stripInline(cell),
                          font: 'Times New Roman',
                          size: 18,
                          bold: isHeader,
                          color: isHeader ? 'FFFFFF' : '1A202C',
                        }),
                      ],
                    }),
                  ],
                })
              ),
            });
          }),
        }),
        new Paragraph({ spacing: { after: 80 }, children: [] })
      );
      continue;
    }

    if (b.type === 'tableCaption') {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 40, after: 180 },
          children: inlineToDocxRuns(b.text, { size: 20, color: '526071' }),
        })
      );
      continue;
    }

    if (b.type === 'code') {
      const lines = b.text.split('\n');
      lines.forEach((ln, idx) => {
        children.push(
          new Paragraph({
            shading: { type: ShadingType.CLEAR, fill: 'F1F5F9' },
            indent: { left: 180, right: 180 },
            spacing: { before: idx === 0 ? 100 : 0, after: idx === lines.length - 1 ? 140 : 0, line: 240 },
            children: [new TextRun({ text: ln || ' ', font: 'Courier New', size: 17, color: '0F172A' })],
          })
        );
      });
      continue;
    }

    if (b.type === 'image') {
      if (!fs.existsSync(b.path)) continue;
      const info = getImageDimensions(b.path);
      const isTall = info.height / info.width > 3;
      const dims = fitImage(info.width, info.height, isTall ? 210 : 540, isTall ? 520 : 340);
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 140, after: 60 },
          children: [
            new ImageRun({
              type: info.type === 'png' ? 'png' : 'jpg',
              data: info.buf,
              transformation: dims,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 180 },
          children: [new TextRun({ text: `Figure ${b.num} — ${b.caption}`, font: 'Times New Roman', size: 19, italics: true, color: '526071' })],
        })
      );
    }
  }

  const doc = new Document({
    features: { updateFields: true },
    styles: {
      default: {
        document: {
          run: { font: 'Times New Roman', size: 24, color: '1A202C' },
          paragraph: { spacing: { line: 360 } },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4 twips
            margin: { top: DOCX_MARGIN, bottom: DOCX_MARGIN, left: DOCX_MARGIN, right: DOCX_MARGIN },
          },
          titlePage: true,
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD6E2' } },
                children: [new TextRun({ text: 'Culture Digitale SDIA — TP5 WordPress & TP6 PrestaShop', font: 'Times New Roman', size: 18, italics: true, color: '64748B' })],
              }),
            ],
          }),
          first: new Header({ children: [] }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                border: { top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD6E2' } },
                children: [
                  new TextRun({ text: 'Master SDIA-S7 — Faculté des Sciences, Meknès   |   Page ', font: 'Times New Roman', size: 18, color: '64748B' }),
                  new TextRun({ children: [PageNumber.CURRENT], font: 'Times New Roman', size: 18, bold: true, color: '13243B' }),
                  new TextRun({ text: ' / ', font: 'Times New Roman', size: 18, color: '64748B' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], font: 'Times New Roman', size: 18, bold: true, color: '13243B' }),
                ],
              }),
            ],
          }),
          first: new Footer({ children: [] }),
        },
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outPath, buffer);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const combinedMd = loadCombinedMarkdown();
  const blocks = parseMarkdown(combinedMd);

  // 1. Write full Markdown deliverable
  const mdPath = path.join(OUT_DIR, 'RAPPORT_FINAL_TP5_TP6.md');
  fs.writeFileSync(mdPath, combinedMd, 'utf8');

  // 2. Extract Bibliography deliverable
  const bibMarker = '# Références bibliographiques et webographiques';
  const bibIdx = combinedMd.indexOf(bibMarker);
  const bibContent = bibIdx !== -1 ? combinedMd.slice(bibIdx) : '# Bibliographie\n';
  fs.writeFileSync(path.join(OUT_DIR, 'BIBLIOGRAPHIE.md'), bibContent, 'utf8');

  // 3. Fixed-point multi-pass PDF build so TOC / LOF / LOT match final pages with zero drift
  const pdfPath = path.join(OUT_DIR, 'RAPPORT_FINAL_TP5_TP6.pdf');
  let meta = await renderPdf(blocks, null, null);
  console.log('Pass 1 pages:', meta.totalPages, 'headings:', meta.headings.length, 'figures:', meta.figures.length, 'tables:', meta.tables.length);
  const sig = (m) => JSON.stringify([m.totalPages, m.headings.map((h) => h.page), m.figures.map((f) => f.page), m.tables.map((t) => t.page)]);
  let pass2 = null;
  for (let iter = 2; iter <= 4; iter++) {
    const candidate = await renderPdf(blocks, meta, null);
    console.log(`Pass ${iter} pages:`, candidate.totalPages);
    if (sig(candidate) === sig(meta)) {
      meta = candidate;
      break;
    }
    meta = candidate;
  }
  pass2 = await renderPdf(blocks, meta, pdfPath);
  console.log('FINAL PDF pages:', pass2.totalPages, 'drift:', sig(pass2) === sig(meta) ? 0 : 'NON-ZERO');

  // 4. Write synchronized TABLE_DES_MATIERES.md
  const tocLines = [
    '# Table des matières — Rapport final TP5 WordPress & TP6 PrestaShop',
    '',
    `*Pagination synchronisée avec \`RAPPORT_FINAL_TP5_TP6.pdf\` (${pass2.totalPages} pages A4).*`,
    '',
    '| Section / Chapitre | Page |',
    '|---|---:|',
  ];
  for (const h of pass2.headings) {
    if (h.level <= 2) {
      const prefix = h.level === 2 ? '&nbsp;&nbsp;&nbsp;&nbsp;' : '**';
      const suffix = h.level === 2 ? '' : '**';
      tocLines.push(`| ${prefix}${h.title}${suffix} | ${h.page} |`);
    }
  }
  fs.writeFileSync(path.join(OUT_DIR, 'TABLE_DES_MATIERES.md'), tocLines.join('\n') + '\n', 'utf8');

  // 5. Generate real Microsoft Word OpenXML DOCX
  const docxPath = path.join(OUT_DIR, 'RAPPORT_FINAL_TP5_TP6.docx');
  await renderDocx(blocks, pass2, docxPath);
  console.log('DOCX generated:', docxPath);
  console.log('SUMMARY:', JSON.stringify({
    pages: pass2.totalPages,
    words: combinedMd.split(/\s+/).filter(Boolean).length,
    figures: pass2.figures.length,
    tables: pass2.tables.length,
    pdfBytes: fs.statSync(pdfPath).size,
    docxBytes: fs.statSync(docxPath).size,
  }));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
