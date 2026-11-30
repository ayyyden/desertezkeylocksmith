import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../data/site.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/assets/img/manifest.json'), 'utf8'));

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Responsive <img>. Lazy unless eager. Width/height set to stop layout shift.
export function img(name, alt, { sizes = '(min-width: 1000px) 50vw, 100vw', eager = false, cls = '' } = {}) {
  const m = manifest[name];
  if (!m) throw new Error(`No image "${name}" in manifest. Run py tools/images.py`);
  const srcset = m.widths.map((w) => `/assets/img/${name}-${w}.webp ${w}w`).join(', ');
  const w = m.widths.at(-1);
  const h = Math.round(w / m.ratio);
  return `<img${cls ? ` class="${cls}"` : ''} src="/assets/img/${name}-${m.widths[1] ?? w}.webp" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
}
export const ogImage = (name) => `${site.url}/assets/img/${name}.jpg`;

// Phone helpers. Build still works without a phone, with a visible placeholder.
const digits = site.phone.replace(/\D/g, '');
export const hasPhone = digits.length >= 10;
export const phoneText = hasPhone ? site.phone : '(760) ___-____';
export const tel = hasPhone ? `tel:+1${digits.slice(-10)}` : '/contact/';
export const sms = hasPhone ? `sms:+1${digits.slice(-10)}` : '/contact/';

export const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Tiny markdown: ## h2, - list, **bold**, [text](url), paragraphs.
export function md(src) {
  const inline = (t) => esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
  const out = [];
  let list = null;
  let ol = null;
  for (const block of src.split(/\n\s*\n/)) {
    const lines = block.trim().split('\n');
    if (lines.every((l) => l.startsWith('- '))) {
      out.push(`<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`);
    } else if (lines.every((l) => /^\d+\. /.test(l))) {
      out.push(`<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
    } else if (lines[0].startsWith('## ')) {
      out.push(`<h2>${inline(lines[0].slice(3))}</h2>`);
      if (lines.length > 1) out.push(`<p>${inline(lines.slice(1).join(' '))}</p>`);
    } else {
      out.push(`<p>${inline(lines.join(' '))}</p>`);
    }
  }
  void list; void ol;
  return out.join('\n');
}

export const wordCount = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
