// Generates bespoke, high-resolution SVG album covers as data URIs
// Zero external dependencies, instant load, crisp on Retina displays.

const COVER_PALETTES = [
  ['#7c3aed', '#2563eb', '#0f172a', '#c084fc'], // Violet Blue
  ['#db2777', '#7c3aed', '#111827', '#f472b6'], // Neon Rose Purple
  ['#06b6d4', '#3b82f6', '#090d16', '#67e8f9'], // Cyber Cyan
  ['#f59e0b', '#ef4444', '#18181b', '#fcd34d'], // Sunset Amber
  ['#10b981', '#0ea5e9', '#06131c', '#6ee7b7'], // Aurora Emerald
  ['#8b5cf6', '#ec4899', '#120824', '#e879f9'], // Synthwave
  ['#ef4444', '#9333ea', '#140710', '#fca5a5'], // Crimson Phonk
  ['#3b82f6', '#1d4ed8', '#050a18', '#93c5fd'], // Deep Cobalt
  ['#14b8a6', '#6366f1', '#090d1e', '#5eead4'], // Teal Indigo
  ['#f97316', '#db2777', '#1a0b12', '#fdba74'], // Solar Flare
  ['#6366f1', '#a855f7', '#0c0a20', '#a5b4fc'], // Electric Indigo
  ['#22c55e', '#14b8a6', '#051614', '#86efac'], // Matrix Mint
  ['#e11d48', '#4f46e5', '#130718', '#fda4af'], // Velvet Rose
  ['#0284c7', '#7c3aed', '#071124', '#7dd3fc'], // Ocean Pulse
  ['#d946ef', '#3b82f6', '#150826', '#f0abfc'], // Neon Orchid
  ['#eab308', '#6366f1', '#141208', '#fde047'], // Gold Midnight
];

export function generateCoverArt(seed = 0, motif = 'prism', label = '') {
  const palette = COVER_PALETTES[Math.abs(seed) % COVER_PALETTES.length];
  const [c1, c2, bg, accent] = palette;
  const uid = `g_${Math.abs(seed)}_${motif}`;

  let artShape;
  const variant = Math.abs(seed) % 5;

  if (motif === 'vinyl' || variant === 0) {
    artShape = `
      <circle cx="200" cy="200" r="142" fill="#07070c" stroke="url(#${uid}_grad)" stroke-width="4" opacity="0.92"/>
      <circle cx="200" cy="200" r="115" fill="none" stroke="${accent}" stroke-width="1" opacity="0.25"/>
      <circle cx="200" cy="200" r="90" fill="none" stroke="${accent}" stroke-width="1" opacity="0.2"/>
      <circle cx="200" cy="200" r="65" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.3"/>
      <circle cx="200" cy="200" r="46" fill="url(#${uid}_grad)"/>
      <circle cx="200" cy="200" r="12" fill="#07070c"/>
    `;
  } else if (variant === 1) {
    artShape = `
      <polygon points="200,45 345,295 55,295" fill="none" stroke="url(#${uid}_grad)" stroke-width="8" opacity="0.9"/>
      <polygon points="200,90 305,270 95,270" fill="url(#${uid}_grad)" opacity="0.28"/>
      <circle cx="200" cy="205" r="52" fill="${accent}" opacity="0.22"/>
      <circle cx="200" cy="205" r="22" fill="${accent}" opacity="0.85"/>
    `;
  } else if (variant === 2) {
    artShape = `
      <rect x="65" y="175" width="18" height="50" rx="9" fill="${accent}" opacity="0.8"/>
      <rect x="97" y="135" width="18" height="130" rx="9" fill="url(#${uid}_grad)"/>
      <rect x="129" y="95" width="18" height="210" rx="9" fill="${accent}" opacity="0.95"/>
      <rect x="161" y="120" width="18" height="160" rx="9" fill="url(#${uid}_grad)"/>
      <rect x="193" y="75" width="18" height="250" rx="9" fill="${accent}"/>
      <rect x="225" y="115" width="18" height="170" rx="9" fill="url(#${uid}_grad)"/>
      <rect x="257" y="140" width="18" height="120" rx="9" fill="${accent}" opacity="0.85"/>
      <rect x="289" y="165" width="18" height="70" rx="9" fill="url(#${uid}_grad)" opacity="0.9"/>
      <rect x="321" y="182" width="18" height="36" rx="9" fill="${accent}" opacity="0.65"/>
    `;
  } else if (variant === 3) {
    artShape = `
      <circle cx="200" cy="200" r="120" fill="url(#${uid}_grad)" opacity="0.22"/>
      <circle cx="165" cy="175" r="85" fill="${c1}" opacity="0.45"/>
      <circle cx="240" cy="225" r="78" fill="${c2}" opacity="0.5"/>
      <circle cx="200" cy="200" r="54" fill="none" stroke="${accent}" stroke-width="4" opacity="0.9"/>
      <path d="M110 200 Q 155 120, 200 200 T 290 200" fill="none" stroke="#ffffff" stroke-width="3.5" opacity="0.7"/>
    `;
  } else {
    artShape = `
      <rect x="85" y="85" width="230" height="230" rx="44" transform="rotate(15 200 200)" fill="none" stroke="url(#${uid}_grad)" stroke-width="6" opacity="0.85"/>
      <rect x="115" y="115" width="170" height="170" rx="32" transform="rotate(-12 200 200)" fill="url(#${uid}_grad)" opacity="0.35"/>
      <circle cx="200" cy="200" r="42" fill="${accent}" opacity="0.85"/>
    `;
  }

  const badge = label
    ? `<text x="32" y="365" font-family="system-ui, sans-serif" font-weight="700" font-size="16" letter-spacing="3" fill="rgba(255,255,255,0.55)">${escapeXml(label.toUpperCase())}</text>`
    : '';

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
      <defs>
        <linearGradient id="${uid}_bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg}"/>
          <stop offset="55%" stop-color="${c1}" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="${c2}" stop-opacity="0.65"/>
        </linearGradient>
        <linearGradient id="${uid}_grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        <radialGradient id="${uid}_glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="${bg}"/>
      <rect width="400" height="400" fill="url(#${uid}_bg)"/>
      <rect width="400" height="400" fill="url(#${uid}_glow)"/>
      ${artShape}
      ${badge}
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
