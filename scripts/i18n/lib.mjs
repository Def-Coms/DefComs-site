import YAML from 'yaml';

export const CYR = /[Ѐ-ӿ]/;
const SKIP_KEYS = new Set(['headExtra']);
const PROTECT_RE = /<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;
const TAG_RE = /(<[^>]+>)/g;
const REAL_TAG_RE = /<\/?[a-zA-Z][^>]*>/;
const ATTR_RE = /\b(alt|title|aria-label|placeholder|value|data-search-text)\s*=\s*("([^"]*)"|'([^']*)')/g;
const URLISH = /^(?:https?|ftp|mailto|tel|data|blob|file):/i;
const PATHISH = /^[#/]/;
const EMAILISH = /[\w.+-]+@[\w-]+\.[\w.]+/;
const FILEISH = /\.(html?|php|webp|png|jpe?g|svg|gif|ico|css|js|mjs|map|xml|txt|pdf|json|webmanifest|avif|woff2?|ttf|eot|csv|zip)(?:[?#]|$)/i;
// Tokens that must survive translation verbatim (URLs, paths, emails, filenames).
const TOKEN_RE =
  /(https?:\/\/[^\s<>"']+|mailto:[^\s<>"']+|tel:[^\s<>"']+|data:[^\s<>"']+|\/[A-Za-z0-9_./~%?#&=+@!:-]*|#[A-Za-z0-9_-]+|[\w.+-]+@[\w-]+\.[\w.]+|\S+\.(?:html?|php|webp|png|jpe?g|svg|gif|ico|css|js|mjs|map|xml|txt|pdf|json|webmanifest|avif|woff2?|ttf|eot|csv|zip)(?:[?#]\S*)?)/g;

export function isSkippableText(s) {
  const t = s.trim();
  if (!t || !CYR.test(t)) return true;
  if (URLISH.test(t) || PATHISH.test(t) || t.includes('://') || EMAILISH.test(t) || FILEISH.test(t)) return true;
  return false;
}

const decodeEntities = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'");

const encodeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const encodeAttr = (s, quote) => {
  let t = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  t = quote === '"' ? t.replace(/"/g, '&quot;') : t.replace(/'/g, '&#39;');
  return t;
};

// Translate a text fragment, protecting URL/path/email/filename tokens.
// fn receives only the translatable text chunks; protected tokens pass through.
// html=true: input/output are entity-encoded HTML text. html=false: plain text.
export function translateText(text, fn, html = true) {
  return text
    .split(TOKEN_RE)
    .map((piece, i) => {
      // Odd indices are the captured tokens
      if (i % 2 === 1) return piece;
      if (html) {
        const decoded = decodeEntities(piece);
        if (isSkippableText(decoded)) return piece;
        return encodeText(fn(decoded));
      }
      if (isSkippableText(piece)) return piece;
      return fn(piece);
    })
    .join('');
}

// Translate/walk every translatable slot in an HTML fragment.
// fn(text) -> replacement text. Returns the transformed HTML.
export function transformHtml(html, fn) {
  const protectedBlocks = [];
  let out = html.replace(PROTECT_RE, (m) => {
    protectedBlocks.push(m);
    return ` P${protectedBlocks.length - 1} `;
  });

  out = out
    .split(TAG_RE)
    .map((seg) => {
      if (seg.startsWith('<')) {
        return seg.replace(ATTR_RE, (m, name, quoted, dq, sq) => {
          const raw = dq ?? sq ?? '';
          const val = decodeEntities(raw);
          if (!CYR.test(val)) return m;
          const quote = quoted[0];
          const translated = translateText(val, fn, false);
          if (translated === val) return m;
          return `${name}=${quote}${encodeAttr(translated, quote)}${quote}`;
        });
      }
      // Keep script/style placeholders out of translated text
      return seg
        .split(/( P\d+ )/g)
        .map((part) => {
          if (/^ P\d+ $/.test(part)) return part;
          return translateText(part, fn);
        })
        .join('');
    })
    .join('');

  return out.replace(/ P(\d+) /g, (_, i) => protectedBlocks[+i]);
}

function transformYamlValue(v, fn, key) {
  if (typeof v === 'string') {
    if (SKIP_KEYS.has(key)) return v;
    if (REAL_TAG_RE.test(v)) return transformHtml(v, fn);
    return translateText(v, fn, false);
  }
  if (Array.isArray(v)) return v.map((x) => transformYamlValue(x, fn, key));
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, x] of Object.entries(v)) o[k] = transformYamlValue(x, fn, k);
    return o;
  }
  return v;
}

// Transform a whole content file: YAML frontmatter + HTML body.
export function transformFile(content, fn) {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return transformHtml(content, fn);
  const data = YAML.parse(m[1]) ?? {};
  const fm = YAML.stringify(transformYamlValue(data, fn, '')).replace(/\n$/, '');
  return `---\n${fm}\n---\n${transformHtml(m[2] ?? '', fn)}`;
}
