const sharp = require('sharp');
const path = require('path');

const ASSETS = path.join(__dirname, '..', 'app', 'assets');

// Formas da carteira (mesmo simbolo do app), em coordenadas de 1024x1024.
const wallet = `
  <rect x="320" y="300" width="384" height="168" rx="34" fill="#ffffff" opacity="0.5"/>
  <rect x="268" y="372" width="488" height="344" rx="58" fill="#ffffff"/>
  <rect x="612" y="506" width="158" height="92" rx="46" fill="url(#bg)"/>
  <circle cx="690" cy="552" r="20" fill="#ffffff"/>
`;

const gradient = `
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#00E0A4"/>
    <stop offset="1" stop-color="#00B488"/>
  </linearGradient>
`;

// Icone principal (full-bleed): fundo verde + carteira.
const iconSvg = `<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>${gradient}</defs>
  <rect width="1024" height="1024" fill="url(#bg)"/>
  ${wallet}
</svg>`;

// Foreground do adaptive icon (Android): fundo transparente, carteira centralizada
// e um pouco menor (zona segura). O fundo verde vem do backgroundColor no app.json.
const adaptiveSvg = `<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>${gradient}</defs>
  <g transform="translate(512,512) scale(0.78) translate(-512,-512)">
    ${wallet}
  </g>
</svg>`;

async function run() {
  await sharp(Buffer.from(iconSvg)).png().toFile(path.join(ASSETS, 'icon.png'));
  await sharp(Buffer.from(iconSvg)).png().toFile(path.join(ASSETS, 'favicon.png'));
  await sharp(Buffer.from(adaptiveSvg)).png().toFile(path.join(ASSETS, 'adaptive-icon.png'));
  console.log('Icones gerados em', ASSETS);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
