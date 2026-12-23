// Renders assets/*.svg and README.md from data/config.json and data/stats.json.
// Every picture is drawn three ways: wide light, wide dark, and one narrow file
// that follows the reader's colour scheme by itself.
// Usage: node scripts/render.mjs        (PROFILE_NOW=... to preview another moment)
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const readJson = async (p) => JSON.parse(await readFile(new URL(p, root), 'utf8'));
const cfg = await readJson('data/config.json');
const stats = await readJson('data/stats.json');
const avatar = await (async () => {
  for (const [ext, type] of [['png', 'png'], ['jpg', 'jpeg']]) {
    try { return `data:image/${type};base64,${(await readFile(new URL(`data/avatar.${ext}`, root))).toString('base64')}`; } catch { /* try the other */ }
  }
  return null;
})();
const screens = (await Promise.all((cfg.screens ?? []).map(async (s) => {
  try {
    return { ...s, uri: `data:image/jpeg;base64,${(await readFile(new URL(s.file, root))).toString('base64')}` };
  } catch { return null; }
}))).filter(Boolean);

const NOW = process.env.PROFILE_NOW ? new Date(process.env.PROFILE_NOW) : new Date();
const yearNow = new Intl.DateTimeFormat('en-US', { timeZone: cfg.timezone || 'UTC', year: 'numeric' }).format(NOW);
const FONT = "'Segoe UI','Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";
const SERIF = "'Iowan Old Style','Palatino Linotype','Songti SC','STSong','SimSun',serif";
const MONO = "'JetBrains Mono','SFMono-Regular',Consolas,'Liberation Mono',monospace";

const THEMES = {
  light: { bg: '#05070a', panelA: '#0f141b', panelB: '#0a0e13', panel: '#0c1117', panel2: '#151c25', line: '#1e2b38', text: '#dce7f2', sub: '#93a6ba', muted: '#5f7388', accent: '#3ddc97', accent2: '#58a6ff' },
  dark: { bg: '#05070a', panelA: '#0f141b', panelB: '#0a0e13', panel: '#0c1117', panel2: '#151c25', line: '#1e2b38', text: '#dce7f2', sub: '#93a6ba', muted: '#5f7388', accent: '#3ddc97', accent2: '#58a6ff' },
};
const PAINTS = Object.keys(THEMES.light);
const ADAPTIVE = { adaptive: true, ...Object.fromEntries(PAINTS.map((k) => [k, ''])) };
const modes = { light: THEMES.light, dark: THEMES.dark, narrow: ADAPTIVE };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r1 = (n) => Math.round(n * 10) / 10;
const f = (t, key) => (t.adaptive ? `style="fill:var(--${key})"` : `fill="${t[key]}"`);
const s = (t, key) => (t.adaptive ? `style="stroke:var(--${key})"` : `stroke="${t[key]}"`);
const paints = (t, fill, stroke) => (t.adaptive
  ? `style="${[fill ? `fill:var(--${fill})` : '', stroke ? `stroke:var(--${stroke})` : ''].filter(Boolean).join(';')}"`
  : `${fill ? `fill="${t[fill]}"` : ''} ${stroke ? `stroke="${t[stroke]}"` : ''}`.trim());
const stop = (t, key, opacity, offset) => `<stop offset="${offset}" ${t.adaptive ? `style="stop-color:var(--${key})"` : `stop-color="${t[key]}"`} stop-opacity="${opacity}"/>`;
const pageBg = (t, w, h) => `<rect width="${w}" height="${h}" ${f(t, 'bg')}/><rect width="${w}" height="${h}" fill="url(#dots)"/>`;
const panelPaints = (t) => (t.adaptive ? 'style="fill:url(#pg);stroke:var(--line)"' : `fill="url(#pg)" stroke="${t.line}"`);
const globalDefs = (t) =>
  '<defs>' +
  `<pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" ${s(t, 'accent')} stroke-width="0.5" opacity="0.06"/><circle cx="3" cy="3" r="1.1" ${f(t, 'accent')} opacity="0.16"/></pattern>` +
  `<linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">${stop(t, 'panelA', 1, 0)}${stop(t, 'panelB', 1, 1)}</linearGradient>` +
  '</defs>';

const adaptiveVars = () => `<style>:root{${PAINTS.map((k) => `--${k}:${THEMES.light[k]}`).join(';')}}@media (prefers-color-scheme:dark){:root{${PAINTS.map((k) => `--${k}:${THEMES.dark[k]}`).join(';')}}}</style>`;

const CSS = `
@keyframes pulse{0%,100%{opacity:.35}50%{opacity:1}}
.pulse{animation:pulse 3.2s ease-in-out infinite}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rise{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}
@keyframes drift{from{transform:translateX(0)}to{transform:translateX(38px)}}
.drift{animation:drift 18s ease-in-out infinite alternate}
@media (prefers-reduced-motion:reduce){.pulse,.rise,.drift{animation:none}}
`;

const svg = (t, w, h, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}" font-family="${FONT}">` +
  `<title>${esc(title)}</title><style>${CSS}${t.adaptive ? adaptiveVars() : ''}</style>${globalDefs(t)}${body}</svg>\n`;

function txt(t, x, y, str, { size = 14, key = 'text', weight = 400, anchor = 'start', mono = false, serif = false, italic = false, spacing = 0, opacity = 1 } = {}) {
  const a = [`x="${r1(x)}"`, `y="${r1(y)}"`, `font-size="${size}"`, `font-family="${mono ? MONO : serif ? SERIF : FONT}"`];
  if (weight !== 400) a.push(`font-weight="${weight}"`);
  if (anchor !== 'start') a.push(`text-anchor="${anchor}"`);
  if (italic) a.push('font-style="italic"');
  if (spacing) a.push(`letter-spacing="${spacing}"`);
  if (opacity !== 1) a.push(`opacity="${opacity}"`);
  a.push(t.adaptive ? `style="fill:var(--${key})"` : `fill="${t[key]}"`);
  return `<text ${a.join(' ')}>${esc(str)}</text>`;
}

const charW = (ch, size, mono = false) => (/[\u2E80-\u9FFF\uFF00-\uFFEF]/.test(ch) ? size : size * (mono ? 0.6 : 0.55));
const measure = (str, { size, mono = false }) => [...String(str)].reduce((w, ch) => w + charW(ch, size, mono), 0);
function wrapText(str, maxW, size, maxLines = 2) {
  const tokens = [];
  let buf = '';
  for (const ch of String(str)) {
    if (/[A-Za-z0-9_./:@#+%&'-]/.test(ch)) buf += ch;
    else {
      if (buf) { tokens.push(buf); buf = ''; }
      tokens.push(ch);
    }
  }
  if (buf) tokens.push(buf);
  const noStart = new Set('，。、；：？！）》」』】…,.!?;:)');
  const noEnd = new Set('（《「『【“');
  let lines = [], cur = '';
  for (const tok of tokens) {
    if (!cur) { cur = tok.trimStart(); continue; }
    if (measure(cur + tok, { size }) > maxW) {
      if (noStart.has(tok)) { cur += tok; continue; }
      let carry = '';
      if (noEnd.has(cur.slice(-1))) { carry = cur.slice(-1); cur = cur.slice(0, -1); }
      lines.push(cur.trimEnd());
      cur = carry + (tok === ' ' ? '' : tok);
    } else cur += tok;
  }
  if (cur.trim()) lines.push(cur.trimEnd());
  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines);
    let last = lines[maxLines - 1];
    while (last && measure(last + '…', { size }) > maxW) last = last.slice(0, -1);
    lines[maxLines - 1] = last.trimEnd() + '…';
  }
  return lines;
}

const fillYear = (sentence) => String(sentence).replace(/\{(\w+)\}/g, (all, k) => ({ year: yearNow, contributions: stats.contributions?.total ?? 0 }[k] ?? all));

// ---------- small pieces ----------
function chip(t, x, y, label, size = 11, fillKey = 'panel') {
  const w = Math.ceil(measure(label, { size, mono: true }) + 20);
  return {
    w,
    svg: `<rect x="${r1(x)}" y="${r1(y)}" width="${w}" height="24" rx="12" ${paints(t, fillKey, 'line')} stroke-width="1"/>` +
      `<text x="${r1(x + w / 2)}" y="${r1(y + 16)}" text-anchor="middle" font-family="${MONO}" font-size="${size}" ${f(t, 'sub')}>${esc(label)}</text>`,
  };
}

function avatarCircle(t, cx, cy, r) {
  if (!avatar) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" ${f(t, 'panel2')}/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" ${s(t, 'accent')} stroke-width="2"/>`;
  }
  return `<defs><clipPath id="av"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>` +
    `<image href="${avatar}" x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#av)"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" ${s(t, 'accent')} stroke-width="2"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r + 7}" fill="none" ${s(t, 'line')} stroke-width="1" opacity="0.9"/>`;
}

function radar(t, cx, cy, R, narrow) {
  const rings = narrow ? [52, 66, 80] : [52, 96, 140];
  const sweep = `<g><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="${narrow ? 16 : 18}s" repeatCount="indefinite"/>` +
    `<path d="M${cx} ${cy} L${cx} ${cy - R} A${R} ${R} 0 0 1 ${cx + R} ${cy} Z" ${f(t, 'accent')} opacity="0.07"/>` +
    `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - R}" ${s(t, 'accent')} stroke-width="1" opacity="0.4"/></g>`;
  const ringsSvg = rings.map((r, i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" ${s(t, 'accent')} stroke-width="1" opacity="${[0.3, 0.2, 0.13][i]}"/>`).join('');
  const blips = narrow
    ? `<circle cx="${cx + 30}" cy="${cy - 18}" r="2.2" ${f(t, 'accent')} class="pulse"/>`
    : `<circle cx="${cx + 42}" cy="${cy - 34}" r="2.6" ${f(t, 'accent')} class="pulse"/><circle cx="${cx - 34}" cy="${cy + 44}" r="2" ${f(t, 'accent')} opacity="0.7"/><circle cx="${cx + 72}" cy="${cy + 38}" r="1.8" ${f(t, 'accent')} opacity="0.5"/>`;
  return `<g>${ringsSvg}${sweep}${blips}</g>`;
}

// ---------- hero ----------
function hero(t, mode) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, H = narrow ? 328 : 300;
  const b = [];
  b.push(pageBg(t, W, H));
  b.push(`<defs><radialGradient id="glow" cx="${narrow ? 0.5 : 0.84}" cy="${narrow ? 0.24 : 0.45}" r="0.85">${stop(t, 'accent', 0.2, 0)}${stop(t, 'accent', 0, 1)}</radialGradient></defs>`);
  b.push(`<rect width="${W}" height="${H}" fill="url(#glow)"/>`);

  if (narrow) {
    b.push(txt(t, 20, 26, `PROFILE / ${yearNow}`, { size: 9, key: 'muted', mono: true, spacing: 2 }));
    b.push(radar(t, 210, 82, 80, true));
    b.push(avatarCircle(t, 210, 82, 40));
    b.push(txt(t, 210, 198, cfg.name, { size: 34, weight: 700, anchor: 'middle', spacing: 0.5 }));
    b.push(txt(t, 210, 226, cfg.taglineZh, { size: 14, key: 'sub', anchor: 'middle' }));
    b.push(txt(t, 210, 244, cfg.taglineEn, { size: 10, key: 'muted', anchor: 'middle', italic: true }));
    const labels = ['blue', 'rea', 'craft', 'forge'];
    const sizes = labels.map((l) => Math.ceil(measure(l, { size: 10, mono: true }) + 20));
    const gap = 6, total = sizes.reduce((a, b2) => a + b2, 0) + gap * (labels.length - 1);
    let x = (W - total) / 2;
    labels.forEach((l, i) => { b.push(chip(t, x, 256, l, 10).svg); x += sizes[i] + gap; });
    if (stats.latest?.repo) {
      const repo = stats.latest.repo.split('/')[1];
      const line = cfg.now.autoZh.replace('{repo}', repo);
      const w = measure(line, { size: 11, mono: true });
      b.push(`<circle cx="${r1((W - w) / 2 - 10)}" cy="303" r="2.4" ${f(t, 'accent')} class="pulse"/>` + txt(t, (W - w) / 2, 307, line, { size: 11, key: 'muted', mono: true }));
    }
  } else {
    b.push(txt(t, 28, 34, `PROFILE / ${yearNow}`, { size: 10, key: 'muted', mono: true, spacing: 2 }));
    b.push(radar(t, 760, 150, 140, false));
    b.push(avatarCircle(t, 86, 98, 56));
    b.push(txt(t, 172, 112, cfg.name, { size: 48, weight: 700 }));
    b.push(txt(t, 174, 150, cfg.taglineZh, { size: 16, key: 'sub' }));
    b.push(txt(t, 174, 174, cfg.taglineEn, { size: 12, key: 'muted', italic: true }));
    const labels = ['blue', 'rea', 'craft', 'forge'];
    let x = 174;
    labels.forEach((l) => { const c = chip(t, x, 192, l, 11); b.push(c.svg); x += c.w + 6; });
    if (stats.latest?.repo) {
      const repo = stats.latest.repo.split('/')[1];
      const line = cfg.now.autoZh.replace('{repo}', repo);
      b.push(`<circle cx="32" cy="272" r="2.6" ${f(t, 'accent')} class="pulse"/>` + txt(t, 46, 276, line, { size: 12, key: 'muted', mono: true }));
    }
  }
  return svg(t, W, H, `${cfg.name} — ${cfg.taglineZh} ${cfg.taglineEn}`, b.join(''));
}

// ---------- section label ----------
function label(t, mode, zh, en) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, H = narrow ? 46 : 54;
  const x0 = narrow ? 10 : 24, y0 = narrow ? 14 : 18;
  const zhSize = narrow ? 15 : 18, enSize = narrow ? 9 : 11;
  const zhW = measure(zh, { size: zhSize });
  const enX = x0 + 10 + zhW + 12;
  const lineX = enX + measure(en, { size: enSize, mono: true }) + en.length * 1.5 + 16;
  return svg(t, W, H, `${zh} · ${en}`,
    pageBg(t, W, H) +
    `<rect x="${x0}" y="${y0}" width="${narrow ? 3 : 4}" height="${narrow ? 15 : 18}" rx="1.5" ${f(t, 'accent')}/>` +
    txt(t, x0 + 10, y0 + (narrow ? 12 : 15), zh, { size: zhSize, weight: 600 }) +
    txt(t, enX, y0 + (narrow ? 11 : 14), en, { size: enSize, key: 'muted', mono: true, spacing: 1.5 }) +
    `<line x1="${r1(lineX)}" y1="${y0 + (narrow ? 8 : 9)}" x2="${W - (narrow ? 10 : 24)}" y2="${y0 + (narrow ? 8 : 9)}" ${s(t, 'line')} stroke-width="1" opacity="0.7"/>`);
}

// ---------- project card ----------
function work(t, mode, item, i) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, H = narrow ? 148 : 132;
  const cx0 = narrow ? 8 : 16, cw = W - cx0 * 2;
  const title = item.repo.split('/')[1];
  const meta = stats.repos?.[item.repo];
  const metaStr = [meta?.language, meta?.stars !== undefined ? `★ ${meta.stars}` : ''].filter(Boolean).join('  ');
  const b = [pageBg(t, W, H)];
  b.push(`<rect x="${cx0}" y="1" width="${cw}" height="${H - 2}" rx="14" ${panelPaints(t)} stroke-width="1"/>`);
  b.push(`<rect x="${cx0}" y="18" width="${narrow ? 3 : 4}" height="${H - 36}" rx="2" ${f(t, 'accent')} opacity="0.8"/>`);
  if (narrow) {
    b.push(txt(t, cx0 + 18, 30, String(i + 1).padStart(2, '0'), { size: 12, key: 'accent', mono: true, opacity: 0.7, spacing: 1 }));
    if (metaStr) b.push(txt(t, W - cx0 - 14, 30, metaStr, { size: 9, key: 'muted', mono: true, anchor: 'end' }));
    b.push(txt(t, cx0 + 18, 54, title, { size: 19, weight: 600 }));
    const lines = wrapText(item.zh, cw - 36, 13, 2);
    lines.forEach((line, k) => b.push(txt(t, cx0 + 18, 80 + k * 18, line, { size: 13, key: 'sub' })));
    if (item.tags?.length) b.push(txt(t, cx0 + 18, 126, item.tags.join('   ·   '), { size: 10, key: 'accent', mono: true }));
  } else {
    b.push(txt(t, cx0 + 20, 60, String(i + 1).padStart(2, '0'), { size: 26, key: 'accent', mono: true, opacity: 0.55, spacing: 1 }));
    if (metaStr) b.push(txt(t, W - cx0 - 22, 44, metaStr, { size: 11, key: 'muted', mono: true, anchor: 'end' }));
    b.push(txt(t, cx0 + 68, 50, title, { size: 24, weight: 600 }));
    const lines = wrapText(item.zh, cw - 68 - 40, 14, 2);
    lines.forEach((line, k) => b.push(txt(t, cx0 + 68, 78 + k * 18, line, { size: 14, key: 'sub' })));
    if (item.tags?.length) b.push(txt(t, cx0 + 68, 116, item.tags.join('   ·   '), { size: 11, key: 'accent', mono: true }));
  }
  return svg(t, W, H, `${item.repo}: ${item.en || item.zh || ''}`, b.join(''));
}

// ---------- the past year ----------
function weekly(counts, weeks = 52) {
  const arr = (counts || []).slice(-weeks * 7);
  const out = [];
  for (let i = 0; i < arr.length; i += 7) out.push(arr.slice(i, i + 7).reduce((a, b) => a + b, 0));
  while (out.length < weeks) out.unshift(0);
  return out.slice(-weeks);
}
function smoothPath(points) {
  if (!points.length) return '';
  let d = `M${r1(points[0].x)} ${r1(points[0].y)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i], p1 = points[i], p2 = points[i + 1], p3 = points[i + 2] ?? p2;
    d += ` C${r1(p1.x + (p2.x - p0.x) / 6)} ${r1(p1.y + (p2.y - p0.y) / 6)} ${r1(p2.x - (p3.x - p1.x) / 6)} ${r1(p2.y - (p3.y - p1.y) / 6)} ${r1(p2.x)} ${r1(p2.y)}`;
  }
  return d;
}
function yearCard(t, mode) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, H = narrow ? 344 : 252;
  const cx0 = narrow ? 8 : 16, cw = W - cx0 * 2;
  const total = stats.contributions?.total ?? 0;
  const weeks = weekly(stats.contributions?.counts);
  const max = Math.max(1, ...weeks);
  const metrics = [
    ['仓库', stats.publicRepos ?? 0],
    ['星标', stats.ownStars ?? 0],
    ['关注', stats.followers ?? 0],
    ['PR', stats.mergedPRs ?? 0],
  ];
  const b = [pageBg(t, W, H)];
  b.push(`<rect x="${cx0}" y="1" width="${cw}" height="${H - 2}" rx="14" ${panelPaints(t)} stroke-width="1"/>`);

  const chart = (x0, x1, top, base) => {
    const pts = weeks.map((v, k) => ({ x: x0 + (x1 - x0) * (k / (weeks.length - 1)), y: base - (v / max) * (base - top) }));
    const line = smoothPath(pts);
    const area = `${line} L${r1(pts.at(-1).x)} ${base} L${r1(pts[0].x)} ${base} Z`;
    return `<defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1">${stop(t, 'accent', 0.28, 0)}${stop(t, 'accent', 0.02, 1)}</linearGradient></defs>` +
      [0, 0.5, 1].map((p) => `<line x1="${x0}" y1="${r1(top + (base - top) * p)}" x2="${x1}" y2="${r1(top + (base - top) * p)}" ${s(t, 'line')} stroke-width="1" opacity="0.55"/>`).join('') +
      `<path d="${area}" fill="url(#area)"/>` +
      `<path d="${line}" fill="none" ${s(t, 'accent')} stroke-width="2" stroke-linecap="round"/>` +
      txt(t, x0, base + 16, 'contributions · last 52 weeks', { size: narrow ? 9 : 10, key: 'muted', mono: true });
  };

  if (narrow) {
    const num = String(total);
    b.push(txt(t, 24, 74, num, { size: 50, weight: 700, key: 'accent' }));
    b.push(txt(t, 24 + measure(num, { size: 50 }) + 24, 74, '次贡献', { size: 14, key: 'sub' }));
    b.push(txt(t, 24, 96, fillYear(cfg.year.en), { size: 10, key: 'muted', italic: true }));
    metrics.forEach(([label, value], k) => {
      const x = 24 + k * 94;
      b.push(txt(t, x, 136, String(value), { size: 19, weight: 600 }));
      b.push(txt(t, x, 153, label, { size: 10, key: 'muted' }));
    });
    b.push(chart(24, 396, 176, 296));
  } else {
    const num = String(total);
    b.push(txt(t, 46, 92, num, { size: 66, weight: 700, key: 'accent' }));
    b.push(txt(t, 46 + measure(num, { size: 66 }) + 28, 92, '次贡献', { size: 18, key: 'sub' }));
    b.push(txt(t, 48, 118, fillYear(cfg.year.en), { size: 11, key: 'muted', italic: true }));
    metrics.forEach(([label, value], k) => {
      const x = 430 + k * 105;
      b.push(txt(t, x, 70, String(value), { size: 22, weight: 600 }));
      b.push(txt(t, x, 90, label, { size: 11, key: 'muted' }));
    });
    b.push(chart(46, 844, 138, 212));
  }
  return svg(t, W, H, `${fillYear(cfg.year.zh)}`, b.join(''));
}

// ---------- footer ----------
function footer(t, mode) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, H = narrow ? 190 : 200;
  const b = [];
  b.push(pageBg(t, W, H));
  b.push(txt(t, W / 2, narrow ? 34 : 40, cfg.name.toUpperCase(), { size: narrow ? 9 : 10, key: 'muted', mono: true, anchor: 'middle', spacing: narrow ? 3 : 4 }));
  b.push(`<line x1="${W / 2 - 120}" y1="${narrow ? 60 : 70}" x2="${W / 2 + 120}" y2="${narrow ? 60 : 70}" ${s(t, 'line')} stroke-width="1" opacity="0.7"/>`);
  b.push(`<rect x="${W / 2 - 3.5}" y="${(narrow ? 60 : 70) - 3.5}" width="7" height="7" transform="rotate(45 ${W / 2} ${narrow ? 60 : 70})" ${f(t, 'accent')} class="pulse"/>`);
  b.push(txt(t, W / 2, narrow ? 108 : 118, cfg.footer.quote, { size: narrow ? 19 : 24, key: 'text', anchor: 'middle', serif: true, spacing: 1 }));
  b.push(txt(t, W / 2, narrow ? 144 : 154, fillYear(cfg.footer.caption), { size: narrow ? 9 : 11, key: 'muted', mono: true, anchor: 'middle', spacing: 1 }));
  const wave = (y, amp, wavelength) => {
    let d = `M-80 ${y}`;
    for (let x = -80; x < W + 80; x += wavelength) d += ` q ${wavelength / 2} ${-amp} ${wavelength} 0`;
    return d;
  };
  b.push(`<g class="drift" fill="none" ${s(t, 'accent')} stroke-width="1">` +
    `<path d="${wave(narrow ? 168 : 178, 4, 64)}" opacity="0.14"/>` +
    `<path d="${wave(narrow ? 176 : 186, 3, 48)}" opacity="0.08"/></g>`);
  return svg(t, W, H, `${cfg.footer.quote} — ${cfg.name}`, b.join(''));
}

// ---------- about ----------
function aboutCard(t, mode) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, x0 = narrow ? 8 : 16, cw = W - x0 * 2;
  const size = narrow ? 13 : 14, maxW = cw - (narrow ? 54 : 64), lineH = narrow ? 23 : 25;
  const items = [];
  for (const para of cfg.about ?? []) {
    const lines = wrapText(para, maxW, size, 3);
    lines.forEach((line, i) => items.push({ line, first: i === 0 }));
  }
  const firstBase = narrow ? 40 : 46;
  const H = firstBase + Math.max(0, items.length - 1) * lineH + 26;
  const b = [pageBg(t, W, H), `<rect x="${x0}" y="1" width="${cw}" height="${H - 2}" rx="14" ${panelPaints(t)} stroke-width="1"/>`];
  items.forEach((it, i) => {
    const y = firstBase + i * lineH;
    if (it.first) b.push(`<circle cx="${x0 + 26}" cy="${r1(y - 4)}" r="2.2" ${f(t, 'accent')}/>`);
    b.push(txt(t, x0 + 40, y, it.line, { size, key: 'sub' }));
  });
  return svg(t, W, H, (cfg.about ?? []).join(' '), b.join(''));
}

// ---------- stack ----------
function stackCard(t, mode) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, x0 = narrow ? 8 : 16, cw = W - x0 * 2;
  const size = narrow ? 11 : 12;
  let row = 0, x = x0 + 20;
  const pills = [];
  for (const label of cfg.stack ?? []) {
    const w = Math.ceil(measure(label, { size, mono: true }) + 20);
    if (x + w > x0 + cw - 20 && x > x0 + 20) { row++; x = x0 + 20; }
    pills.push({ label, x, y: 18 + row * 32 });
    x += w + 8;
  }
  const H = 18 + (row + 1) * 32 + 4;
  const b = [pageBg(t, W, H), `<rect x="${x0}" y="1" width="${cw}" height="${H - 2}" rx="14" ${panelPaints(t)} stroke-width="1"/>`];
  for (const p of pills) b.push(chip(t, p.x, p.y, p.label, size, 'bg').svg);
  return svg(t, W, H, (cfg.stack ?? []).join(' · '), b.join(''));
}

// ---------- screenshots ----------
function screensCard(t, mode) {
  if (!screens.length) return '';
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, x0 = narrow ? 8 : 16, cw = W - x0 * 2;
  const shot = (screen, i, x, y, w, h) =>
    `<defs><clipPath id="shot${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath></defs>` +
    `<image href="${screen.uri}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#shot${i})"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" ${s(t, 'line')} stroke-width="1"/>`;
  const b = [pageBg(t, W, narrow ? 526 : 300), `<rect x="${x0}" y="1" width="${cw}" height="${(narrow ? 526 : 300) - 2}" rx="14" ${panelPaints(t)} stroke-width="1"/>`];
  if (narrow) {
    const imgW = cw - 32, imgH = 210;
    b.push(shot(screens[0], 0, x0 + 16, 18, imgW, imgH));
    b.push(`<circle cx="${x0 + 21}" cy="250" r="2" ${f(t, 'accent')}/>` + txt(t, x0 + 30, 254, screens[0].caption, { size: 10, key: 'muted', mono: true }));
    if (screens[1]) {
      b.push(shot(screens[1], 1, x0 + 16, 274, imgW, imgH));
      b.push(`<circle cx="${x0 + 21}" cy="506" r="2" ${f(t, 'accent')}/>` + txt(t, x0 + 30, 510, screens[1].caption, { size: 10, key: 'muted', mono: true }));
    }
    return svg(t, W, 526, screens.map((s) => s.caption).join(' · '), b.join(''));
  }
  const imgW = (cw - 40 - 20) / 2, imgH = 228;
  screens.slice(0, 2).forEach((s, i) => {
    const x = x0 + 20 + i * (imgW + 20);
    b.push(shot(s, i, x, 20, imgW, imgH));
    b.push(`<circle cx="${x + 5}" cy="268" r="2.2" ${f(t, 'accent')}/>` + txt(t, x + 14, 272, s.caption, { size: 11, key: 'muted', mono: true }));
  });
  return svg(t, W, 300, screens.map((s) => s.caption).join(' · '), b.join(''));
}

// ---------- prose / story cards ----------
function proseCard(t, mode, doc) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, x0 = narrow ? 8 : 16, cw = W - x0 * 2;
  const textX = x0 + (narrow ? 22 : 34);
  const maxW = cw - (narrow ? 44 : 68);
  const fs = narrow ? 13 : 14, lineH = narrow ? 21 : 24;
  const b = [];
  let y = narrow ? 92 : 104;
  let lastY = narrow ? 60 : 74;
  b.push(txt(t, textX, narrow ? 32 : 40, doc.tag || '', { size: narrow ? 9 : 11, key: 'accent', mono: true, spacing: 1.5 }));
  b.push(txt(t, textX, narrow ? 60 : 74, doc.title || '', { size: narrow ? 18 : 22, weight: 600 }));
  const paragraph = (text) => {
    for (const line of wrapText(text, maxW, fs, 999)) {
      b.push(txt(t, textX, y, line, { size: fs, key: 'sub' }));
      lastY = y;
      y += lineH;
    }
    y += narrow ? 6 : 8;
  };
  for (const p of doc.paragraphs ?? []) paragraph(p);
  for (const item of doc.items ?? []) {
    b.push(`<circle cx="${textX - 12}" cy="${r1(y - 4)}" r="2.2" ${f(t, 'accent')}/>`);
    b.push(txt(t, textX, y, item.title, { size: narrow ? 14 : 15, weight: 600 }));
    lastY = y;
    y += lineH;
    if (item.body) paragraph(item.body);
  }
  for (const bullet of doc.bullets ?? []) {
    b.push(`<circle cx="${textX - 12}" cy="${r1(y - 4)}" r="2.2" ${f(t, 'accent')}/>`);
    for (const line of wrapText(bullet, maxW, fs, 999)) {
      b.push(txt(t, textX, y, line, { size: fs, key: 'sub' }));
      lastY = y;
      y += lineH;
    }
    y += narrow ? 4 : 6;
  }
  const H = Math.max(narrow ? 112 : 120, lastY + (narrow ? 24 : 28));
  return svg(t, W, H, `${doc.tag || ''} · ${doc.title || ''}`, `${pageBg(t, W, H)}<rect x="${x0}" y="1" width="${cw}" height="${H - 2}" rx="14" ${panelPaints(t)} stroke-width="1"/>${b.join('')}`);
}

// ---------- closing quote ----------
function quoteCard(t, mode) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, x0 = narrow ? 8 : 16, cw = W - x0 * 2;
  const size = narrow ? 18 : 24, lineH = narrow ? 30 : 38;
  const maxW = cw - (narrow ? 48 : 140);
  const lines = wrapText(cfg.quote, maxW, size, 6);
  const top = narrow ? 54 : 64;
  const H = top + Math.max(0, lines.length - 1) * lineH + (narrow ? 48 : 54);
  const b = [pageBg(t, W, H), `<rect x="${x0}" y="1" width="${cw}" height="${H - 2}" rx="14" ${panelPaints(t)} stroke-width="1"/>`];
  const dy = narrow ? 28 : 34;
  b.push(`<rect x="${W / 2 - 3.5}" y="${dy - 3.5}" width="7" height="7" transform="rotate(45 ${W / 2} ${dy})" ${f(t, 'accent')} class="pulse"/>`);
  lines.forEach((line, i) => b.push(txt(t, W / 2, top + i * lineH, line, { size, key: 'text', anchor: 'middle', serif: true, spacing: 0.5 })));
  return svg(t, W, H, cfg.quote, b.join(''));
}

// ---------- story link ----------
function storyCta(t, mode) {
  const narrow = mode === 'narrow';
  const W = narrow ? 420 : 900, H = narrow ? 74 : 66;
  const label = cfg.storyCta || '读完整版';
  const text = `${label}  →`;
  const size = narrow ? 12 : 14;
  const w = Math.min(W - 32, Math.ceil(measure(text, { size }) + 44));
  const h = 38, x = (W - w) / 2, y = (H - h) / 2;
  const b = [
    pageBg(t, W, H),
    `<rect x="${r1(x - 4)}" y="${r1(y - 4)}" width="${w + 8}" height="${h + 8}" rx="${(h + 8) / 2}" fill="none" ${s(t, 'accent')} stroke-width="1" opacity="0.35"/>`,
    `<rect x="${r1(x)}" y="${r1(y)}" width="${w}" height="${h}" rx="${h / 2}" ${f(t, 'accent')}/>`,
    `<text x="${W / 2}" y="${r1(y + h / 2 + size * 0.35)}" text-anchor="middle" font-size="${size}" font-weight="600" ${f(t, 'bg')}>${esc(text)}</text>`,
  ];
  return svg(t, W, H, label, b.join(''));
}

// ---------- write assets ----------
const pinOnly = process.argv.includes('--pin');
const assets = new URL('assets/', root);
if (!pinOnly) {
  await rm(assets, { recursive: true, force: true });
  await mkdir(assets, { recursive: true });
}
let files = 0;
const seen = createHash('sha1');
async function emit(name, draw, which = ['light', 'dark', 'narrow']) {
  for (const mode of which) {
    const file = new URL(`${name}-${mode}.svg`, assets);
    const content = pinOnly ? await readFile(file, 'utf8') : draw(modes[mode], mode);
    if (!pinOnly) await writeFile(file, content);
    seen.update(`${name}-${mode}\n${content}`);
    files++;
  }
}
await emit('hero', hero);
await emit('label-about', (t, mode) => label(t, mode, cfg.labels.about.zh, cfg.labels.about.en));
await emit('about', aboutCard);
await emit('label-works', (t, mode) => label(t, mode, cfg.labels.works.zh, cfg.labels.works.en));
for (const [i, item] of cfg.works.entries()) await emit(`work-${item.repo.split('/')[1].toLowerCase()}`, (t, mode) => work(t, mode, item, i));
await emit('label-screens', (t, mode) => label(t, mode, cfg.labels.screens.zh, cfg.labels.screens.en));
await emit('screens', screensCard);
await emit('label-mind', (t, mode) => label(t, mode, cfg.labels.mind.zh, cfg.labels.mind.en));
await emit('mind', (t, mode) => proseCard(t, mode, cfg.mind));
await emit('label-principles', (t, mode) => label(t, mode, cfg.labels.principles.zh, cfg.labels.principles.en));
await emit('principles', (t, mode) => proseCard(t, mode, cfg.principles));
await emit('label-story', (t, mode) => label(t, mode, cfg.labels.story.zh, cfg.labels.story.en));
for (const story of cfg.stories) await emit(`story-${story.tag.toLowerCase()}`, (t, mode) => proseCard(t, mode, story));
await emit('label-future', (t, mode) => label(t, mode, cfg.labels.future.zh, cfg.labels.future.en));
await emit('future', (t, mode) => proseCard(t, mode, cfg.future));
await emit('story-cta', storyCta);
await emit('label-year', (t, mode) => label(t, mode, cfg.labels.year.zh, cfg.labels.year.en));
await emit('year', yearCard);
await emit('label-stack', (t, mode) => label(t, mode, cfg.labels.stack.zh, cfg.labels.stack.en));
await emit('stack', stackCard);
await emit('label-after', (t, mode) => label(t, mode, cfg.labels.after.zh, cfg.labels.after.en));
await emit('quote', quoteCard);
await emit('footer', footer);

// ---------- write README.md ----------
const readmePath = new URL('README.md', root);
const before = await readFile(readmePath, 'utf8').catch(() => '');
const digest = seen.digest('hex').slice(0, 16);
let ref = (before.match(/\/([0-9a-f]{40})\/assets\//) || [])[1] || 'main';
let pinnedFor = (before.match(/<!-- images: ([0-9a-f]+) -->/) || [])[1] || '';
if (pinOnly && pinnedFor !== digest) {
  ref = execSync('git rev-parse HEAD', { cwd: fileURLToPath(root), encoding: 'utf8' }).trim();
  pinnedFor = digest;
}
const RAW = `https://raw.githubusercontent.com/${cfg.user}/${cfg.user}/${ref}/assets`;
const GH = 'https://github.com';
const url = (file) => `${RAW}/${file}.svg`;
const pic = (name, alt) => `<picture><source media="(max-width: 600px)" srcset="${url(`${name}-narrow`)}"><source media="(prefers-color-scheme: dark)" srcset="${url(`${name}-dark`)}"><img src="${url(`${name}-light`)}" alt="${esc(alt)}" width="100%" align="bottom"></picture>`;
const link = (href, inner) => `<a href="${href}">${inner}</a>`;
const home = (inner) => link(`${GH}/${cfg.user}`, inner);

const parts = [];
parts.push(home(pic('hero', `${cfg.name} — ${cfg.taglineZh} ${cfg.taglineEn}`)));
parts.push(pic('label-about', `${cfg.labels.about.zh} · ${cfg.labels.about.en}`));
parts.push(pic('about', (cfg.about ?? []).join(' ')));
parts.push(pic('label-works', `${cfg.labels.works.zh} · ${cfg.labels.works.en}`));
for (const p of cfg.works) parts.push(link(`${GH}/${p.repo}`, pic(`work-${p.repo.split('/')[1].toLowerCase()}`, `${p.repo}: ${p.en || p.zh || ''}`)));
parts.push(pic('label-screens', `${cfg.labels.screens.zh} · ${cfg.labels.screens.en}`));
parts.push(pic('screens', screens.map((s) => s.caption).join(' · ')));
parts.push(pic('label-mind', `${cfg.labels.mind.zh} · ${cfg.labels.mind.en}`));
parts.push(pic('mind', `${cfg.mind.tag} · ${cfg.mind.title}`));
parts.push(pic('label-principles', `${cfg.labels.principles.zh} · ${cfg.labels.principles.en}`));
parts.push(pic('principles', `${cfg.principles.tag} · ${cfg.principles.title}`));
parts.push(pic('label-story', `${cfg.labels.story.zh} · ${cfg.labels.story.en}`));
for (const st of cfg.stories) parts.push(pic(`story-${st.tag.toLowerCase()}`, `${st.tag} · ${st.title}`));
parts.push(pic('label-future', `${cfg.labels.future.zh} · ${cfg.labels.future.en}`));
parts.push(pic('future', `${cfg.future.tag} · ${cfg.future.title}`));
parts.push(link('./STORY.md', pic('story-cta', cfg.storyCta)));
parts.push(pic('label-year', `${cfg.labels.year.zh} · ${cfg.labels.year.en}`));
parts.push(pic('year', fillYear(cfg.year.zh)));
parts.push(pic('label-stack', `${cfg.labels.stack.zh} · ${cfg.labels.stack.en}`));
parts.push(pic('stack', (cfg.stack ?? []).join(' · ')));
parts.push(pic('label-after', `${cfg.labels.after.zh} · ${cfg.labels.after.en}`));
parts.push(pic('quote', cfg.quote));
parts.push(home(pic('footer', `${cfg.footer.quote} — ${cfg.name}`)));

const readme = `<!-- Generated by scripts/render.mjs from data/config.json. Edit the config, not this file. -->
<!-- images: ${pinnedFor} -->

<div>${parts.join('')}</div>
`;
await writeFile(readmePath, readme);
console.log(pinOnly
  ? `README ${readme === before ? 'already points at the current images' : `now points at ${ref.slice(0, 7)}`}`
  : `rendered ${files} SVGs and README.md`);
