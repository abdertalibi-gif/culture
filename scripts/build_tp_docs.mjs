import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType,
} from 'docx';

const ROOT = process.cwd();

function stripInline(text) {
  return String(text || '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .trim();
}

function parseBlocks(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (line === '---') {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    if (line.startsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      const rows = tableLines
        .filter((l) => !/^\|[\s:|-]+\|$/.test(l))
        .map((l) =>
          l
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => stripInline(cell.trim()))
        );
      if (rows.length > 0) {
        blocks.push({ type: 'table', rows });
      }
      continue;
    }

    const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      blocks.push({ type: `h${hMatch[1].length}`, text: stripInline(hMatch[2]) });
      i += 1;
      continue;
    }

    if (line.startsWith('> ')) {
      blocks.push({ type: 'quote', text: stripInline(line.slice(2)) });
      i += 1;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      blocks.push({ type: 'bullet', text: stripInline(line.replace(/^[-*]\s+/, '')) });
      i += 1;
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      blocks.push({ type: 'bullet', text: stripInline(line) });
      i += 1;
      continue;
    }

    blocks.push({ type: 'p', text: stripInline(line) });
    i += 1;
  }

  return blocks;
}

const FONT_REGULAR = '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf';
const FONT_BOLD = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf';
const FONT_ITALIC = '/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf';

function resolveFonts() {
  if (fs.existsSync(FONT_REGULAR) && fs.existsSync(FONT_BOLD)) {
    return { regular: FONT_REGULAR, bold: FONT_BOLD, italic: fs.existsSync(FONT_ITALIC) ? FONT_ITALIC : FONT_REGULAR };
  }
  return { regular: 'Times-Roman', bold: 'Times-Bold', italic: 'Times-Italic' };
}

async function generatePdf(mdPath, outPath, headerLabel) {
  const md = fs.readFileSync(mdPath, 'utf8');
  const blocks = parseBlocks(md);
  const fonts = resolveFonts();

  await new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: 62, bottom: 56, left: 56, right: 56 },
      bufferPages: true,
      info: {
        Title: headerLabel,
        Author: 'Master SDIA-S7 — Université Moulay Ismaïl',
      },
    });
    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);
    stream.on('finish', resolve);
    stream.on('error', reject);

    const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

    const ensureSpace = (needed) => {
      if (doc.y + needed > doc.page.height - doc.page.margins.bottom) {
        doc.addPage();
      }
    };

    for (const block of blocks) {
      if (block.type === 'hr') {
        ensureSpace(14);
        doc
          .moveTo(doc.page.margins.left, doc.y + 4)
          .lineTo(doc.page.margins.left + contentWidth, doc.y + 4)
          .strokeColor('#CBD6E2')
          .lineWidth(0.7)
          .stroke();
        doc.y += 12;
        continue;
      }

      if (block.type === 'h1') {
        ensureSpace(40);
        doc.font(fonts.bold).fontSize(18).fillColor('#0F2647').text(block.text, doc.page.margins.left, doc.y, { width: contentWidth });
        doc.moveDown(0.4);
        continue;
      }

      if (block.type === 'h2') {
        ensureSpace(28);
        doc.moveDown(0.35);
        doc.font(fonts.bold).fontSize(13.5).fillColor('#1D4ED8').text(block.text, doc.page.margins.left, doc.y, { width: contentWidth });
        doc.moveDown(0.25);
        continue;
      }

      if (block.type === 'h3') {
        ensureSpace(22);
        doc.moveDown(0.25);
        doc.font(fonts.bold).fontSize(11.5).fillColor('#1E293B').text(block.text, doc.page.margins.left, doc.y, { width: contentWidth });
        doc.moveDown(0.15);
        continue;
      }

      if (block.type === 'quote') {
        doc.font(fonts.italic).fontSize(10.2).fillColor('#334155');
        const h = doc.heightOfString(block.text, { width: contentWidth - 18 });
        ensureSpace(h + 14);
        const startY = doc.y;
        doc.rect(doc.page.margins.left, startY, 3, h + 8).fill('#286CF0');
        doc.fillColor('#334155').text(block.text, doc.page.margins.left + 12, startY + 4, { width: contentWidth - 18 });
        doc.y = startY + h + 14;
        continue;
      }

      if (block.type === 'bullet') {
        doc.font(fonts.regular).fontSize(10.2).fillColor('#111827');
        const h = doc.heightOfString(`• ${block.text}`, { width: contentWidth - 10 });
        ensureSpace(h + 4);
        doc.text(`• ${block.text}`, doc.page.margins.left + 8, doc.y, { width: contentWidth - 10 });
        doc.moveDown(0.2);
        continue;
      }

      if (block.type === 'table') {
        const colCount = Math.max(...block.rows.map((r) => r.length));
        const colW = contentWidth / colCount;
        for (let rIdx = 0; rIdx < block.rows.length; rIdx += 1) {
          const row = block.rows[rIdx];
          const isHeader = rIdx === 0;
          doc.font(isHeader ? fonts.bold : fonts.regular).fontSize(8.4);
          let rowH = 18;
          for (let c = 0; c < colCount; c += 1) {
            const cellText = row[c] || '';
            const h = doc.heightOfString(cellText, { width: colW - 8 });
            if (h + 10 > rowH) rowH = h + 10;
          }
          ensureSpace(rowH + 4);
          const startY = doc.y;
          for (let c = 0; c < colCount; c += 1) {
            const x = doc.page.margins.left + c * colW;
            doc
              .rect(x, startY, colW, rowH)
              .fillAndStroke(isHeader ? '#0F2647' : rIdx % 2 === 0 ? '#F8FAFC' : '#FFFFFF', '#CBD6E2');
            doc
              .fillColor(isHeader ? '#FFFFFF' : '#1E293B')
              .font(isHeader ? fonts.bold : fonts.regular)
              .fontSize(8.4)
              .text(row[c] || '', x + 4, startY + 5, { width: colW - 8 });
          }
          doc.y = startY + rowH;
        }
        doc.x = doc.page.margins.left;
        doc.moveDown(0.6);
        continue;
      }

      doc.font(fonts.regular).fontSize(10.4).fillColor('#111827');
      const h = doc.heightOfString(block.text, { width: contentWidth });
      ensureSpace(h + 6);
      doc.text(block.text, doc.page.margins.left, doc.y, { width: contentWidth, align: 'justify' });
      doc.x = doc.page.margins.left;
      doc.moveDown(0.35);
    }

    const range = doc.bufferedPageRange();
    for (let p = range.start; p < range.start + range.count; p += 1) {
      doc.switchToPage(p);
      const savedTop = doc.page.margins.top;
      const savedBottom = doc.page.margins.bottom;
      doc.page.margins.top = 0;
      doc.page.margins.bottom = 0;

      doc
        .font(fonts.italic)
        .fontSize(8)
        .fillColor('#64748B')
        .text(headerLabel, 56, 28, { width: contentWidth, lineBreak: false });
      doc
        .font(fonts.regular)
        .fontSize(8.5)
        .fillColor('#475569')
        .text(`Page ${p + 1} / ${range.count}`, 56, doc.page.height - 34, {
          width: contentWidth,
          align: 'right',
          lineBreak: false,
        });

      doc.page.margins.top = savedTop;
      doc.page.margins.bottom = savedBottom;
    }

    doc.end();
  });
}

async function generateDocx(mdPath, outPath, headerLabel) {
  const md = fs.readFileSync(mdPath, 'utf8');
  const blocks = parseBlocks(md);
  const children = [];

  for (const block of blocks) {
    if (block.type === 'hr') {
      continue;
    }
    if (block.type === 'h1') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 240, after: 140 },
          children: [new TextRun({ text: block.text, bold: true, font: 'Times New Roman', size: 32, color: '0F2647' })],
        })
      );
      continue;
    }
    if (block.type === 'h2') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
          children: [new TextRun({ text: block.text, bold: true, font: 'Times New Roman', size: 26, color: '1D4ED8' })],
        })
      );
      continue;
    }
    if (block.type === 'h3') {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 160, after: 80 },
          children: [new TextRun({ text: block.text, bold: true, font: 'Times New Roman', size: 24, color: '1E293B' })],
        })
      );
      continue;
    }
    if (block.type === 'bullet') {
      children.push(
        new Paragraph({
          spacing: { after: 80, line: 320 },
          bullet: { level: 0 },
          children: [new TextRun({ text: block.text, font: 'Times New Roman', size: 22 })],
        })
      );
      continue;
    }
    if (block.type === 'quote') {
      children.push(
        new Paragraph({
          spacing: { before: 100, after: 100, line: 320 },
          indent: { left: 420 },
          children: [new TextRun({ text: block.text, italics: true, font: 'Times New Roman', size: 22, color: '334155' })],
        })
      );
      continue;
    }
    if (block.type === 'table') {
      const colCount = Math.max(...block.rows.map((r) => r.length));
      const rows = block.rows.map(
        (r, rIdx) =>
          new TableRow({
            children: Array.from({ length: colCount }, (_, c) => {
              const isHeader = rIdx === 0;
              return new TableCell({
                width: { size: Math.floor(100 / colCount), type: WidthType.PERCENTAGE },
                shading: isHeader
                  ? { type: ShadingType.CLEAR, fill: '0F2647' }
                  : rIdx % 2 === 0
                  ? { type: ShadingType.CLEAR, fill: 'F8FAFC' }
                  : undefined,
                borders: {
                  top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD6E2' },
                  bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD6E2' },
                  left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD6E2' },
                  right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD6E2' },
                },
                children: [
                  new Paragraph({
                    spacing: { before: 60, after: 60 },
                    children: [
                      new TextRun({
                        text: r[c] || '',
                        bold: isHeader,
                        font: 'Times New Roman',
                        size: 18,
                        color: isHeader ? 'FFFFFF' : '1E293B',
                      }),
                    ],
                  }),
                ],
              });
            }),
          })
      );
      children.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows,
        })
      );
      children.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
      continue;
    }
    children.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { after: 120, line: 340 },
        children: [new TextRun({ text: block.text, font: 'Times New Roman', size: 22 })],
      })
    );
  }

  const doc = new Document({
    creator: 'Master SDIA-S7 — Université Moulay Ismaïl',
    title: headerLabel,
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 },
          },
        },
        children,
      },
    ],
  });

  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(outPath, buf);
}

async function main() {
  const jobs = [
    {
      md: path.join(ROOT, 'TP5_WORDPRESS/documentation/rapport_TP5.md'),
      pdf: path.join(ROOT, 'TP5_WORDPRESS/documentation/rapport_TP5.pdf'),
      docx: path.join(ROOT, 'TP5_WORDPRESS/documentation/rapport_TP5.docx'),
      label: 'Rapport TP5 — WordPress & Portail Culture Digitale SDIA (Master SDIA-S7)',
    },
    {
      md: path.join(ROOT, 'TP6_PRESTASHOP/documentation/rapport_TP6.md'),
      pdf: path.join(ROOT, 'TP6_PRESTASHOP/documentation/rapport_TP6.pdf'),
      docx: path.join(ROOT, 'TP6_PRESTASHOP/documentation/rapport_TP6.docx'),
      label: 'Rapport TP6 — PrestaShop SDIA Tech Store (Audit factuel, Master SDIA-S7)',
    },
  ];

  for (const job of jobs) {
    await generatePdf(job.md, job.pdf, job.label);
    await generateDocx(job.md, job.docx, job.label);
    const pdfSize = fs.statSync(job.pdf).size;
    const docxSize = fs.statSync(job.docx).size;
    console.log(`Generated ${path.relative(ROOT, job.pdf)} (${pdfSize} B) & ${path.relative(ROOT, job.docx)} (${docxSize} B)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
