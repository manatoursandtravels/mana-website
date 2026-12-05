import fs from 'fs';
import path from 'path';

const PRIMARY_FILE = path.join(process.cwd(), 'data', 'website_leads.json');
const TMP_FILE = path.join('/tmp', 'mana_website_leads.json');

let memoryLeads = [];

function ensureDir(filePath) {
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  } catch {}
}

export function loadWebsiteLeads() {
  try {
    if (fs.existsSync(PRIMARY_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(PRIMARY_FILE, 'utf8'));
      if (Array.isArray(parsed)) {
        memoryLeads = parsed;
        return memoryLeads;
      }
    }
  } catch {}

  try {
    if (fs.existsSync(TMP_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(TMP_FILE, 'utf8'));
      if (Array.isArray(parsed)) {
        memoryLeads = parsed;
        return memoryLeads;
      }
    }
  } catch {}

  return memoryLeads;
}

export function saveWebsiteLead(leadPayload) {
  const existing = loadWebsiteLeads();
  const record = {
    id: `web-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    ...leadPayload,
    createdAt: new Date().toISOString(),
  };

  const updated = [record, ...existing].slice(0, 250);
  memoryLeads = updated;
  const serialized = JSON.stringify(updated, null, 2);

  try {
    ensureDir(PRIMARY_FILE);
    fs.writeFileSync(PRIMARY_FILE, serialized, 'utf8');
    return record;
  } catch {}

  try {
    ensureDir(TMP_FILE);
    fs.writeFileSync(TMP_FILE, serialized, 'utf8');
  } catch {}

  return record;
}
