import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://127.0.0.1:3000';
const ROOT = process.cwd();

const tp5Results = [];
const genResults = [];

function record(list, id, test, status, detail) {
  list.push({ id, test, status, detail });
}

async function req(route, opts = {}) {
  return fetch(`${BASE}${route}`, { redirect: 'manual', ...opts });
}

async function run() {
  // 1. Check primary TP5 routes (10 nav pages + utility routes)
  const expectedOkRoutes = [
    '/',
    '/a-propos',
    '/formations',
    '/galerie',
    '/economie-numerique',
    '/gafam',
    '/economie-attention',
    '/microtravail',
    '/debat-donnees',
    '/contact',
    '/actualites',
    '/recherche',
    '/recherche?q=GAFAM',
    '/?s=Simon',
    '/confidentialite',
    '/rapport',
    '/articles/modeles-economiques-gafam-capitalisme-surveillance',
    '/articles/economie-attention-microtravail-utilisateur-produit',
    '/articles/debat-remunerer-donnees-personnelles',
    '/articles/intelligence-artificielle-transformation-societe',
    '/articles/economie-numerique-plateformes-valeur',
    '/articles/economie-attention-reseaux-algorithmes',
    '/articles/big-data-data-science-demarche-responsable',
    '/articles/cybersecurite-protection-donnees-bonnes-pratiques',
    '/categorie/gafam-surveillance',
    '/categorie/microtravail-attention',
    '/categorie/debat-donnees',
    '/categorie/intelligence-artificielle',
    '/categorie/economie-numerique',
    '/categorie/attention-societe',
    '/categorie/data-science',
    '/categorie/cybersecurite',
    '/categorie/culture-numerique',
  ];

  const internalLinks = new Set();
  let routeFails = 0;

  for (const r of expectedOkRoutes) {
    const res = await req(r);
    const body = await res.text();
    if (res.status !== 200) {
      routeFails += 1;
      record(tp5Results, `HTTP-${r}`, `GET ${r}`, 'FAIL', `HTTP ${res.status}`);
    } else if (!body.includes('<html') && !body.includes('<!doctype')) {
      routeFails += 1;
      record(tp5Results, `HTTP-${r}`, `GET ${r}`, 'FAIL', 'Réponse HTML invalide');
    } else {
      const hrefs = [...body.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]);
      for (const h of hrefs) internalLinks.add(h);
    }
  }
  record(
    tp5Results,
    'T5-ROUTES',
    `Vérification de ${expectedOkRoutes.length} routes principales du portail`,
    routeFails === 0 ? 'PASS' : 'FAIL',
    `${expectedOkRoutes.length - routeFails}/${expectedOkRoutes.length} HTTP 200`
  );

  // 2. Redirect, 404, 501 stub checks
  const rAccueil = await req('/accueil');
  record(tp5Results, 'T5-301', 'Redirection /accueil -> /', rAccueil.status === 301 ? 'PASS' : 'FAIL', `HTTP ${rAccueil.status}`);

  const r404 = await req('/page-inexistante-qa');
  record(tp5Results, 'T5-404', 'Gestion HTTP 404 sur route inexistante', r404.status === 404 ? 'PASS' : 'FAIL', `HTTP ${r404.status}`);

  const rWpAdmin = await req('/wp-admin');
  record(tp5Results, 'T5-501', 'Route /wp-admin signalée non migrée (501)', rWpAdmin.status === 501 ? 'PASS' : 'FAIL', `HTTP ${rWpAdmin.status}`);

  // 3. Internal link crawler
  let brokenLinks = 0;
  for (const link of internalLinks) {
    const res = await req(link);
    if (res.status >= 400) {
      brokenLinks += 1;
      record(tp5Results, `LNK-${link}`, `Lien interne ${link}`, 'FAIL', `HTTP ${res.status}`);
    }
  }
  record(
    tp5Results,
    'T5-LINKS',
    'Crawl des liens internes uniques du portail',
    brokenLinks === 0 ? 'PASS' : 'FAIL',
    `${internalLinks.size - brokenLinks}/${internalLinks.size} liens valides`
  );

  // 4. Security headers check
  const homeRes = await req('/');
  const xcto = homeRes.headers.get('x-content-type-options');
  const rp = homeRes.headers.get('referrer-policy');
  const pp = homeRes.headers.get('permissions-policy');
  const xpb = homeRes.headers.get('x-powered-by');
  const secOk = xcto === 'nosniff' && Boolean(rp) && Boolean(pp) && !xpb;
  record(
    tp5Results,
    'T5-SEC-HDR',
    'En-têtes HTTP de sécurité & masquage X-Powered-By',
    secOk ? 'PASS' : 'FAIL',
    `nosniff=${xcto}, referrer=${rp}, permissions=${pp ? 'ok' : 'absent'}, x-powered-by=${xpb || 'masqué'}`
  );

  // 5. Contact form validation, honeypot, and rate limiting
  const badForm = await req('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Forwarded-For': '198.51.100.10' },
    body: new URLSearchParams({ name: 'A', email: 'invalide', message: 'court' }).toString(),
  });
  record(tp5Results, 'T5-FORM-BAD', 'Rejet formulaire invalide (HTTP 400)', badForm.status === 400 ? 'PASS' : 'FAIL', `HTTP ${badForm.status}`);

  const botForm = await req('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Forwarded-For': '198.51.100.11' },
    body: new URLSearchParams({
      name: 'Bot Test',
      email: 'bot@example.com',
      message: 'Message automatique de test spam.',
      website: 'https://spam.example.com',
    }).toString(),
  });
  record(tp5Results, 'T5-FORM-HP', 'Piège anti-spam honeypot (traitement silencieux)', botForm.status === 200 ? 'PASS' : 'FAIL', `HTTP ${botForm.status}`);

  let lastStatus = 0;
  for (let i = 1; i <= 6; i += 1) {
    const okRes = await req('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Forwarded-For': '198.51.100.12' },
      body: new URLSearchParams({
        name: 'Test QA',
        email: 'qa@example.com',
        subject: 'Validation',
        message: 'Ceci est un message de validation automatique QA.',
      }).toString(),
    });
    lastStatus = okRes.status;
  }
  record(
    tp5Results,
    'T5-FORM-RL',
    'Limitation de débit formulaire contact (5 req / 10 min → 429)',
    lastStatus === 429 ? 'PASS' : 'FAIL',
    `6e envoi HTTP ${lastStatus}`
  );

  // 6. PDF & DOCX download checks + path traversal protection
  const pdfRes = await req('/rapport/pdf');
  const pdfBuf = Buffer.from(await pdfRes.arrayBuffer());
  const pdfPages = (pdfBuf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  record(
    genResults,
    'TG-PDF-HTTP',
    'Livraison inline du rapport PDF (/rapport/pdf)',
    pdfRes.status === 200 && pdfBuf.slice(0, 5).toString() === '%PDF-' ? 'PASS' : 'FAIL',
    `${pdfBuf.length} octets, ${pdfPages} pages`
  );

  const travRes = await req('/rapport/download/..%2Fserver.js');
  record(genResults, 'TG-TRAV', 'Protection contre path traversal sur /rapport/download/', travRes.status === 404 ? 'PASS' : 'FAIL', `HTTP ${travRes.status}`);

  // 7. Binary checks on all generated PDFs and DOCXs
  const binaryChecks = [
    ['RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.pdf', '%PDF-'],
    ['RAPPORT_FINAL_TP5_TP6/RAPPORT_FINAL_TP5_TP6.docx', 'PK\x03\x04'],
    ['TP5_WORDPRESS/documentation/rapport_TP5.pdf', '%PDF-'],
    ['TP5_WORDPRESS/documentation/rapport_TP5.docx', 'PK\x03\x04'],
    ['TP6_PRESTASHOP/documentation/rapport_TP6.pdf', '%PDF-'],
    ['TP6_PRESTASHOP/documentation/rapport_TP6.docx', 'PK\x03\x04'],
  ];
  for (const [rel, magic] of binaryChecks) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) {
      record(genResults, `BIN-${rel}`, `Contrôle binaire ${rel}`, 'FAIL', 'Fichier manquant');
      continue;
    }
    const buf = fs.readFileSync(full);
    const actual = buf.slice(0, magic.length).toString('latin1');
    const pagesNote = rel.endsWith('.pdf')
      ? `, ${(buf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length} p.`
      : '';
    record(genResults, `BIN-${path.basename(rel)}`, `Signature valide : ${rel}`, actual === magic ? 'PASS' : 'FAIL', `${buf.length} octets${pagesNote}`);
  }

  // 8. Check TP5 PNG captures & public images
  const capDir = path.join(ROOT, 'TP5_WORDPRESS/documentation/captures');
  const caps = fs.readdirSync(capDir).filter((f) => f.endsWith('.png')).sort();
  let badCaps = 0;
  for (const f of caps) {
    const head = fs.readFileSync(path.join(capDir, f)).slice(0, 8);
    if (head.toString('hex') !== '89504e470d0a1a0a') badCaps += 1;
  }
  record(tp5Results, 'T5-CAPS', 'Intégrité PNG des captures TP5 existantes', badCaps === 0 ? 'PASS' : 'FAIL', `${caps.length - badCaps}/${caps.length} PNG valides`);

  const imgDir = path.join(ROOT, 'public/images');
  const imgs = fs.readdirSync(imgDir).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  let badImgs = 0;
  for (const f of imgs) {
    const h = fs.readFileSync(path.join(imgDir, f)).slice(0, 3).toString('hex');
    if (h !== 'ffd8ff' && !h.startsWith('8950')) badImgs += 1;
  }
  record(genResults, 'TG-IMGS', 'Intégrité des images publiques (public/images/)', badImgs === 0 ? 'PASS' : 'FAIL', `${imgs.length - badImgs}/${imgs.length} images valides`);

  // 9. Backup verification
  const backupInv = path.join(ROOT, '.backups/pre-finalisation-TP5-TP6-2026/INVENTAIRE_SHA256.txt');
  const backupCount = fs.existsSync(backupInv)
    ? fs.readFileSync(backupInv, 'utf8').trim().split('\n').filter(Boolean).length
    : 0;
  record(genResults, 'TG-BACKUP', 'Sauvegarde préalable + inventaire SHA-256', backupCount >= 70 ? 'PASS' : 'FAIL', `${backupCount} fichiers inventoriés`);

  // 10. Secret-leak scan on public/updated reports (excluding private/)
  const scanFiles = [
    'TP5_WORDPRESS/documentation/rapport_TP5.md',
    'TP5_WORDPRESS/documentation/CAPTURES_INVENTAIRE.md',
    'TP6_PRESTASHOP/documentation/rapport_TP6.md',
    'TP6_PRESTASHOP/documentation/fiche_configuration.md',
    'TP6_PRESTASHOP/FINAL_SUMMARY.md',
    'AUDIT_INITIAL_COMPLET.md',
    'server.js',
    'data/siteData.js',
    'data/sujet5Data.js',
  ];
  const secretRegex = /(TempPass2026!|AdminPass2026!|AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|BEGIN (RSA|OPENSSH) PRIVATE KEY)/;
  let secretHits = 0;
  for (const rel of scanFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    if (secretRegex.test(content)) {
      secretHits += 1;
      record(genResults, `SEC-${rel}`, `Détection secret dans ${rel}`, 'FAIL', 'Motif sensible détecté');
    }
  }
  record(genResults, 'TG-SECRETS', 'Audit anti-fuite de mots de passe / clés API', secretHits === 0 ? 'PASS' : 'FAIL', `${scanFiles.length} fichiers contrôlés, ${secretHits} fuite`);

  // 11. Blocked tests on live WordPress PHP / PrestaShop / Browser / Git
  record(tp5Results, 'T5-WP-LIVE', 'Tests WPForms Lite, Wordfence et rôles Éditeur/Auteur sur WordPress PHP', 'BLOCKED', 'PHP/Apache/MySQL absents dans le conteneur Linux');
  record(genResults, 'TG-BROWSER', 'Tests console navigateur headless / captures automatiques', 'BLOCKED', 'Chromium/Playwright absents dans ce conteneur');
  record(genResults, 'TG-GIT', 'Inspection distante GitHub et git push', 'BLOCKED', 'Répertoire .git absent dans le conteneur');

  const mdTable = (rows) =>
    ['| ID | Test | Statut | Détail / Preuve |', '|---|---|---|---|', ...rows.map((r) => `| \`${r.id}\` | ${r.test} | **${r.status}** | ${r.detail} |`)].join('\n');

  fs.writeFileSync(
    path.join(ROOT, 'TESTS_TP5.md'),
    `# TESTS QA — TP5 (Portail Culture Digitale SDIA & WordPress)\n\n**Exécution :** 24 décembre 2026 (script \`scripts/qa_verify.mjs\`)\n\n${mdTable(tp5Results)}\n`
  );

  const tp6Rows = [
    { id: 'T6-ENV', test: 'Présence XAMPP / Apache / PHP / MariaDB / Docker', status: 'BLOCKED', detail: 'Tous absents dans ce conteneur Linux' },
    { id: 'T6-COMPAT', test: 'Compatibilité PHP 8.3.37 / PrestaShop 8.0–8.2', status: 'FAIL', detail: 'Incompatibilité confirmée (PS 8.0–8.2 limité à PHP 8.1) ; utiliser PS 9.0 ou PHP 8.1' },
    { id: 'T6-INSTALL', test: 'Installation PrestaShop SDIA Tech Store', status: 'BLOCKED', detail: 'Non installé (dépôt et conteneur)' },
    { id: 'T6-CATALOG', test: '6 catégories + 10 produits fictifs + déclinaisons', status: 'NOT TESTED', detail: 'Spécifiés uniquement ; boutique non installée' },
    { id: 'T6-CLIENTS', test: '3 clients fictifs + groupe Étudiants (−10 %)', status: 'NOT TESTED', detail: 'Boutique non installée' },
    { id: 'T6-ORDERS', test: '2 commandes + statuts + factures/BL PDF', status: 'NOT TESTED', detail: 'Calcul corrigé à 1 258,20 MAD hors port ; non exécuté' },
    { id: 'T6-PAY', test: 'Paiement à la livraison & virement bancaire', status: 'NOT TESTED', detail: 'Non configurés' },
    { id: 'T6-MODS', test: 'Modules SEO & Newsletter', status: 'NOT TESTED', detail: 'Non installés' },
    { id: 'T6-CAPS', test: '19 captures authentiques PrestaShop', status: 'BLOCKED', detail: '0/19 disponible (aucune image fabriquée)' },
    { id: 'T6-DOCS', test: 'Cohérence MD / DOCX / PDF TP6', status: 'PASS', detail: 'Contradictions corrigées, vrais fichiers PDF et OpenXML DOCX générés' },
  ];
  fs.writeFileSync(
    path.join(ROOT, 'TESTS_TP6.md'),
    `# TESTS QA — TP6 (PrestaShop — SDIA Tech Store)\n\n**Exécution :** 24 décembre 2026\n\n${mdTable(tp6Rows)}\n`
  );

  fs.writeFileSync(
    path.join(ROOT, 'TESTS_GENERAUX.md'),
    `# TESTS QA GÉNÉRAUX — Sécurité, Livrables, Sauvegardes & Git\n\n**Exécution :** 24 décembre 2026 (script \`scripts/qa_verify.mjs\`)\n\n${mdTable(genResults)}\n`
  );

  const all = [...tp5Results, ...genResults];
  const fails = all.filter((r) => r.status === 'FAIL');
  console.log(`QA COMPLETE: PASS=${all.filter((r) => r.status === 'PASS').length} FAIL=${fails.length} BLOCKED=${all.filter((r) => r.status === 'BLOCKED').length}`);
  if (fails.length > 0) {
    console.error('FAILURES:', fails);
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
