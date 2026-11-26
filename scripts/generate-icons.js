const fs = require('fs');
const path = require('path');

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e1b4b" />
      <stop offset="50%" stop-color="#2e1065" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24" />
      <stop offset="50%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#d97706" />
    </linearGradient>
    <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#2563eb" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="12" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Base Rounded Rectangle -->
  <rect width="512" height="512" rx="112" fill="url(#bg)" />
  
  <!-- Subtle border accent -->
  <rect x="6" y="6" width="500" height="500" rx="106" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="4" />

  <!-- Target & Success rings -->
  <circle cx="256" cy="230" r="160" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="2" />
  <circle cx="256" cy="230" r="120" fill="none" stroke="rgba(56,189,248,0.1)" stroke-width="2" stroke-dasharray="8 8" />

  <!-- Open Book Symbol -->
  <g transform="translate(256, 275)">
    <!-- Book Left Page -->
    <path d="M-130,50 C-90,20 -40,15 0,35 L0,-70 C-40,-90 -90,-85 -130,-60 Z" fill="#ffffff" opacity="0.95" />
    <path d="M-120,40 C-85,15 -40,12 -8,30 L-8,-58 C-40,-75 -85,-72 -120,-50 Z" fill="#e2e8f0" />
    
    <!-- Book Right Page -->
    <path d="M130,50 C90,20 40,15 0,35 L0,-70 C40,-90 90,-85 130,-60 Z" fill="#ffffff" opacity="0.95" />
    <path d="M120,40 C85,15 40,12 8,30 L8,-58 C40,-75 85,-72 120,-50 Z" fill="#cbd5e1" />

    <!-- Center Spine Spine Line -->
    <line x1="0" y1="-75" x2="0" y2="40" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
  </g>

  <!-- Glowing Torch / Exam Victory Flame -->
  <g transform="translate(256, 150)" filter="url(#glow)">
    <path d="M0,-65 C25,-25 45,-10 30,25 C20,40 -20,40 -30,25 C-45,-10 -25,-25 0,-65 Z" fill="url(#gold)" />
    <!-- Inner Flame -->
    <path d="M0,-40 C14,-15 25,-5 16,16 C10,24 -10,24 -16,16 C-25,-5 -14,-15 0,-40 Z" fill="#fffbeb" />
  </g>

  <!-- Badge / Emblem Code 55 Pill -->
  <g transform="translate(256, 395)">
    <rect x="-110" y="-22" width="220" height="44" rx="22" fill="url(#cyanGrad)" />
    <text x="0" y="7" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="2">UGC NET 55</text>
  </g>
</svg>`;

const outDir = path.resolve(__dirname, '../icons');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(path.join(outDir, 'icon-512.svg'), svgContent);
fs.writeFileSync(path.join(outDir, 'favicon.svg'), svgContent);
console.log('SVG icon generated successfully!');
