// Creates logs/YYYY/MM/DD.md for today from templates/daily.md.
// Usage: node scripts/new-day.mjs [YYYY-MM-DD]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv[2];
const date = arg ? new Date(`${arg}T12:00:00`) : new Date();
if (Number.isNaN(date.getTime())) {
  console.error('Invalid date. Use YYYY-MM-DD.');
  process.exit(1);
}

const pad = (n) => String(n).padStart(2, '0');
const yyyy = date.getFullYear();
const mm = pad(date.getMonth() + 1);
const dd = pad(date.getDate());
const iso = `${yyyy}-${mm}-${dd}`;
const day = date.toLocaleDateString('en-US', { weekday: 'long' });

const file = join(root, 'logs', String(yyyy), mm, `${dd}.md`);
if (existsSync(file)) {
  console.log(`Already exists: logs/${yyyy}/${mm}/${dd}.md`);
  process.exit(0);
}

const template = readFileSync(join(root, 'templates', 'daily.md'), 'utf8');
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, template.replaceAll('{{DATE}}', iso).replaceAll('{{DAY}}', day));
console.log(`Created logs/${yyyy}/${mm}/${dd}.md`);
