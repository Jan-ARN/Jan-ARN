// Renders the profile's header, sheet rule and frame cards (light + dark) from assets/banners.
// Run: node scripts/build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;

const frames = [
  { name: 'keyling', stack: 'Swift · macOS', line: 'Agent guardrails, a secrets vault and a stealer watch', accent: '#4C8DFF', isPick: true },
  { name: 'shipyard', stack: 'Claude Code plugin', line: 'Plan hard, build quietly, ship small', accent: '#f2b630' },
  { name: 'nocturne', stack: 'React · Tone.js', line: 'Endless generative music, synthesized live', accent: '#C79A5E' },
  { name: 'nimbus', stack: 'Vue 3 · Vite', line: 'Multi-model weather that shows the spread', accent: '#6ea8ff' },
  { name: 'scopa-tracker', stack: 'PWA', line: 'Score tracker for the card game Scopa', accent: '#EC6F63' },
  { name: 'occam', stack: 'Claude Code plugin', line: 'Cut what the change didn’t need', accent: '#F0C880' },
  { name: 'drift', stack: 'Claude Code plugin', line: 'Catch the comments that lie', accent: '#9FBBCD' },
  { name: 'echo', stack: 'Claude Code plugin', line: 'Find what the codebase says twice', accent: '#EAF1F5' },
  { name: 'homebase', stack: 'React · Workers', line: 'Shopping, chores and recipes on one phone', accent: '#ff6a3d', isPrivate: true },
  { name: 'lanboard', stack: 'React · Workers', line: 'Scores, rounds and stats for a LAN party', accent: '#ff5f7a', isPrivate: true },
  { name: 'crowsnest', stack: 'Node · Discord', line: 'Release watch for the mobile stack', accent: '#E0559A', isPrivate: true },
];

const themes = {
  light: { paper: '#fbfaf7', ink: '#1f2328', soft: '#656d76', hair: '#d8dee4', grid: '#efede7', mark: '#cf222e' },
  dark: { paper: '#0d1117', ink: '#e6edf3', soft: '#8b949e', hair: '#30363d', grid: '#161b22', mark: '#f85149' },
};
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Helvetica,Arial,sans-serif";
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
const escapeXml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const number = i => String(i + 1).padStart(2, '0');

// GitHub serves SVGs with a CSP that blocks data: URIs inside them, so banners are nested as inline <svg>.
function nestedBanner(name, width, height) {
  const svg = readFileSync(`${root}assets/banners/${name}.svg`, 'utf8').replace(/<\?xml[^>]*>\s*/, '');
  const viewBox = svg.match(/<svg[^>]*viewBox="([^"]+)"/)[1];
  return svg.replace(/<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice">`);
}

function header(t) {
  const W = 830, H = 330;
  let columns = '';
  for (let x = W / 12; x < W; x += W / 12) columns += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${t.grid}"/>`;
  const swatches = frames.map((f, i) => `<rect x="${806 - (frames.length - i) * 9}" y="244" width="6" height="14" fill="${f.accent}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Jan Arnemann, front-end developer at ilert">
<style>.cursor{animation:blink 1.2s steps(1) infinite}@keyframes blink{50%{opacity:0}}@media (prefers-reduced-motion:reduce){.cursor{animation:none}}</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="6" fill="${t.paper}" stroke="${t.hair}"/>
${columns}
<line x1="0" y1="56" x2="${W}" y2="56" stroke="${t.hair}"/>
<line x1="0" y1="${H - 56}" x2="${W}" y2="${H - 56}" stroke="${t.hair}"/>
<text x="24" y="36" font-family="${MONO}" font-size="16" fill="${t.soft}" letter-spacing="1">SPECIMEN · JAN-ARN</text>
<text x="${W - 24}" y="36" text-anchor="end" font-family="${MONO}" font-size="16" fill="${t.soft}">front-end @ ilert</text>
<text x="20" y="170" font-family="${SANS}" font-size="112" font-weight="700" letter-spacing="-5" fill="${t.ink}">Jan</text>
<text x="20" y="262" font-family="${SANS}" font-size="112" font-weight="300" letter-spacing="-5" fill="${t.ink}">Arnemann<tspan class="cursor" font-weight="200">|</tspan></text>
<line x1="20" y1="170" x2="500" y2="170" stroke="${t.mark}" stroke-dasharray="3 3"/>
<text x="508" y="174" font-family="${MONO}" font-size="13" fill="${t.mark}">baseline</text>
<g font-family="${MONO}" font-size="15" fill="${t.soft}">
<text x="640" y="96">ink</text><rect x="760" y="82" width="46" height="18" fill="${t.ink}"/>
<text x="640" y="128">paper</text><rect x="760" y="114" width="46" height="18" fill="${t.paper}" stroke="${t.hair}"/>
<text x="640" y="160">radius</text><text x="806" y="160" text-anchor="end" fill="${t.ink}">6</text>
<text x="640" y="192">motion</text><text x="806" y="192" text-anchor="end" fill="${t.ink}">160ms</text>
<text x="640" y="224">grid</text><text x="806" y="224" text-anchor="end" fill="${t.ink}">12 col</text>
<text x="640" y="256">accent</text>${swatches}
</g>
<text x="24" y="${H - 22}" font-family="${MONO}" font-size="16" fill="${t.soft}">Interfaces that stay calm under pressure.</text>
<text x="${W - 24}" y="${H - 22}" text-anchor="end" font-family="${MONO}" font-size="16" fill="${t.soft}">Jan-ARN</text>
</svg>`;
}

function sheetRule(t) {
  const privateCount = frames.filter(f => f.isPrivate).length;
  let ticks = '';
  for (let x = 0; x <= 830; x += 830 / 48) ticks += `<line x1="${x}" y1="40" x2="${x}" y2="${Math.round(x) % 4 ? 45 : 50}" stroke="${t.hair}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 830 56" width="830" height="56" role="img" aria-label="Contact sheet: ${frames.length} frames">
<text x="0" y="24" font-family="${MONO}" font-size="16" fill="${t.soft}" letter-spacing="2">CONTACT SHEET</text>
<text x="830" y="24" text-anchor="end" font-family="${MONO}" font-size="16" fill="${t.soft}" letter-spacing="2">${frames.length} FRAMES · ${privateCount} PRIVATE</text>
<line x1="0" y1="40" x2="830" y2="40" stroke="${t.hair}"/>${ticks}
</svg>`;
}

function frameCard(f, i, t) {
  const W = 800, H = 300;
  const pick = f.isPick ? `<path d="M-8 -6 L806 -9 L809 207 L-6 209 Z" fill="none" stroke="${t.mark}" stroke-width="3" stroke-linejoin="round" opacity=".85"/>` : '';
  const privateTag = f.isPrivate ? `<text x="${W}" y="286" text-anchor="end" font-family="${MONO}" font-size="20" fill="${t.soft}">private</text>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 ${W + 24} ${H + 12}" width="${W + 24}" height="${H + 12}" role="img" aria-label="${escapeXml(`${f.name}: ${f.line}`)}">
<clipPath id="frame-clip"><rect width="${W}" height="200" rx="6"/></clipPath>
<g clip-path="url(#frame-clip)">${nestedBanner(f.name, W, 200)}</g>
<rect x=".5" y=".5" width="${W - 1}" height="199" rx="6" fill="none" stroke="${t.hair}"/>${pick}
<rect x="0" y="230" width="14" height="14" rx="2" fill="${f.accent}"/>
<text x="26" y="244" font-family="${MONO}" font-size="22" fill="${t.soft}">№ ${number(i)}</text>
<text x="104" y="246" font-family="${SANS}" font-size="32" font-weight="700" letter-spacing="-.5" fill="${t.ink}">${escapeXml(f.name)}</text>
<text x="${W}" y="244" text-anchor="end" font-family="${MONO}" font-size="20" fill="${t.soft}">${escapeXml(f.stack)}</text>
<text x="0" y="286" font-family="${SANS}" font-size="25" fill="${t.soft}">${escapeXml(f.line)}</text>${privateTag}
</svg>`;
}

function emptyFrame(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 824 312" width="824" height="312" role="img" aria-label="Empty frame: the next one goes here">
<rect x=".5" y=".5" width="799" height="199" rx="6" fill="none" stroke="${t.hair}" stroke-dasharray="6 6"/>
<text x="26" y="244" font-family="${MONO}" font-size="22" fill="${t.soft}">№ ${number(frames.length)}</text>
<text x="0" y="286" font-family="${SANS}" font-size="25" fill="${t.soft}">The next one goes here.</text>
</svg>`;
}

mkdirSync(`${root}assets/frames`, { recursive: true });
for (const [themeName, t] of Object.entries(themes)) {
  writeFileSync(`${root}assets/header-${themeName}.svg`, header(t));
  writeFileSync(`${root}assets/sheet-${themeName}.svg`, sheetRule(t));
  frames.forEach((f, i) => writeFileSync(`${root}assets/frames/${f.name}-${themeName}.svg`, frameCard(f, i, t)));
  writeFileSync(`${root}assets/frames/empty-${themeName}.svg`, emptyFrame(t));
}
