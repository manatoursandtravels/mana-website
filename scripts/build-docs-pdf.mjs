import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT_DIR, 'docs');
const PDF_DIR = path.join(DOCS_DIR, 'pdf');

const DOCS_TO_BUILD = [
  { src: '01-PARTNER-VEHICLE-ATTACHMENT-AGREEMENT.md', out: '01-Partner-Vehicle-Attachment-Agreement.pdf', title: 'Partner Vehicle Attachment Agreement' },
  { src: '02-PARTNER-VEHICLE-INSPECTION-CHECKLIST.md', out: '02-Partner-Vehicle-Inspection-Checklist.pdf', title: '25-Point Partner Vehicle Intake Checklist' },
  { src: '03-SELF-DRIVE-CUSTOMER-RENTAL-AGREEMENT.md', out: '03-Self-Drive-Customer-Rental-Agreement.pdf', title: 'Self-Drive Customer Rental Agreement' },
  { src: '04-SELF-DRIVE-HANDOVER-RETURN-CHECKLIST.md', out: '04-Self-Drive-Handover-Return-Checklist.pdf', title: 'Self-Drive Handover & Return Checklist' },
  { src: '05-OLDER-CAR-PARTNER-NEGOTIATION-PLAYBOOK.md', out: '05-Older-Car-Partner-Negotiation-Playbook.pdf', title: 'Older Car Partner Negotiation Playbook' },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function inlineFormat(text) {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/\[ \]/g, '<span class="chk"></span>');
  out = out.replace(/\[x\]/gi, '<span class="chk chk-on">&#10003;</span>');
  return out;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let html = '';
  let inList = false;
  let inTable = false;
  let tableHeaderDone = false;
  let inCode = false;

  const closeList = () => {
    if (inList) {
      html += '</ul>';
      inList = false;
    }
  };
  const closeTable = () => {
    if (inTable) {
      html += '</tbody></table>';
      inTable = false;
      tableHeaderDone = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trimEnd();

    if (line.startsWith('```')) {
      closeList();
      closeTable();
      if (!inCode) {
        inCode = true;
        html += '<pre class="script-box"><code>';
      } else {
        inCode = false;
        html += '</code></pre>';
      }
      continue;
    }

    if (inCode) {
      html += `${escapeHtml(raw)}\n`;
      continue;
    }

    if (!line.trim()) {
      closeList();
      closeTable();
      continue;
    }

    if (line.trim() === '---') {
      closeList();
      closeTable();
      html += '<hr />';
      continue;
    }

    // Markdown table
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      closeList();
      const cells = line.trim().slice(1, -1).split('|').map((c) => c.trim());
      const isSeparator = cells.every((c) => /^:?-+:?$/.test(c));
      if (isSeparator) continue;

      if (!inTable) {
        inTable = true;
        tableHeaderDone = false;
        html += '<table><thead><tr>';
        cells.forEach((c) => {
          html += `<th>${inlineFormat(c)}</th>`;
        });
        html += '</tr></thead><tbody>';
        tableHeaderDone = true;
      } else {
        html += '<tr>';
        cells.forEach((c) => {
          html += `<td>${inlineFormat(c)}</td>`;
        });
        html += '</tr>';
      }
      continue;
    } else {
      closeTable();
    }

    if (line.startsWith('# ')) {
      closeList();
      html += `<h1>${inlineFormat(line.slice(2))}</h1>`;
    } else if (line.startsWith('## ')) {
      closeList();
      html += `<h2>${inlineFormat(line.slice(3))}</h2>`;
    } else if (line.startsWith('### ')) {
      closeList();
      html += `<h3>${inlineFormat(line.slice(4))}</h3>`;
    } else if (/^[-*] /.test(line.trim())) {
      if (!inList) {
        inList = true;
        html += '<ul>';
      }
      html += `<li>${inlineFormat(line.trim().slice(2))}</li>`;
    } else if (/^\d+\.\s/.test(line.trim())) {
      closeList();
      html += `<p class="num-item">${inlineFormat(line.trim())}</p>`;
    } else {
      closeList();
      html += `<p>${inlineFormat(line)}</p>`;
    }
  }

  closeList();
  closeTable();
  if (inCode) html += '</code></pre>';
  return html;
}

function wrapDocument(bodyHtml, docTitle) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(docTitle)} — MANA Tours & Travels</title>
<style>
  @page { size: A4; margin: 14mm 14mm 16mm 14mm; }
  * { box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    color: #111827;
    font-size: 9.8pt;
    line-height: 1.48;
    margin: 0;
  }
  .letterhead {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 2px solid #0b1b3d;
    padding-bottom: 10px;
    margin-bottom: 14px;
  }
  .brand { font-size: 14pt; font-weight: 800; color: #0b1b3d; letter-spacing: -0.02em; }
  .sub { font-size: 8pt; color: #b48a28; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 2px; }
  .contact { text-align: right; font-size: 8pt; color: #475569; line-height: 1.4; }
  h1 {
    font-size: 13pt;
    color: #0b1b3d;
    background: #f8fafc;
    border-left: 4px solid #c9a84c;
    padding: 7px 11px;
    margin: 0 0 12px;
  }
  h2 {
    font-size: 10.4pt;
    color: #0b1b3d;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 3px;
    margin: 14px 0 7px;
    page-break-after: avoid;
  }
  h3 {
    font-size: 9.8pt;
    color: #1e293b;
    margin: 10px 0 5px;
    page-break-after: avoid;
  }
  p { margin: 4px 0 6px; }
  .num-item { margin: 4px 0 6px 4px; }
  ul { margin: 4px 0 8px; padding-left: 18px; }
  li { margin-bottom: 3px; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; font-size: 9pt; page-break-inside: avoid; }
  th { background: #0b1b3d; color: #fff; text-align: left; padding: 6px 8px; font-size: 8.5pt; border: 1px solid #0b1b3d; }
  td { padding: 5.5px 8px; border: 1px solid #cbd5e1; vertical-align: top; }
  hr { border: none; border-top: 1px dashed #cbd5e1; margin: 12px 0; }
  code { font-family: Consolas, monospace; font-size: 8.8pt; background: #f1f5f9; padding: 1px 4px; border-radius: 3px; }
  .script-box { background: #f8fafc; border: 1px solid #cbd5e1; border-left: 3px solid #0b1b3d; padding: 9px 11px; white-space: pre-wrap; font-family: 'Segoe UI', Arial, sans-serif; font-size: 9pt; line-height: 1.45; }
  .script-box code { background: none; padding: 0; font-family: inherit; }
  .chk { display: inline-block; width: 11px; height: 11px; border: 1.2px solid #0b1b3d; vertical-align: middle; margin-right: 3px; border-radius: 2px; text-align: center; line-height: 10px; font-size: 8pt; }
  .chk-on { background: #0b1b3d; color: #fff; }
  .doc-footer {
    margin-top: 16px;
    padding-top: 6px;
    border-top: 1px solid #e2e8f0;
    font-size: 7.5pt;
    color: #64748b;
    text-align: center;
  }
</style>
</head>
<body>
  <div class="letterhead">
    <div>
      <div class="brand">MANA TOURS AND TRAVELS</div>
      <div class="sub">Kadapa Fleet Operations &amp; Self-Drive Rentals</div>
    </div>
    <div class="contact">
      Main Road, Near Seven Roads Junction, Kadapa - 516001<br/>
      +91 99083 00718 | www.manatoursandtravels.com
    </div>
  </div>
  ${bodyHtml}
  <div class="doc-footer">
    MANA Tours &amp; Travels Kadapa &middot; Official Operations &amp; Legal Documentation &middot; Jurisdiction: Kadapa, YSR District, A.P.
  </div>
</body>
</html>`;
}

async function run() {
  fs.mkdirSync(PDF_DIR, { recursive: true });
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    for (const item of DOCS_TO_BUILD) {
      const mdPath = path.join(DOCS_DIR, item.src);
      const pdfPath = path.join(PDF_DIR, item.out);
      const md = fs.readFileSync(mdPath, 'utf8');
      const bodyHtml = markdownToHtml(md);
      const fullHtml = wrapDocument(bodyHtml, item.title);
      await page.setContent(fullHtml, { waitUntil: 'load' });
      await page.pdf({
        path: pdfPath,
        format: 'A4',
        printBackground: true,
        margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' },
      });
      console.log(`Generated: ${path.relative(ROOT_DIR, pdfPath)}`);
    }
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('PDF build failed:', err);
  process.exit(1);
});
