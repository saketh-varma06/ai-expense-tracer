// Script to generate placeholder images for the project
// Run with: node scripts/generate-images.js
// Requires: npm install canvas (if not using built-in approach)

const fs = require('fs');
const path = require('path');

// Create images directory if it doesn't exist
const imagesDir = path.join(__dirname, '..', 'frontend', 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Since we can't easily generate PNG without canvas, we'll create SVG placeholders
// These can be converted to PNG later or used as-is

// Login background SVG
const loginBgSvg = `<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#16213e;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0f3460;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad1)"/>
  <circle cx="200" cy="200" r="150" fill="rgba(78,205,196,0.1)"/>
  <circle cx="1600" cy="800" r="200" fill="rgba(255,107,107,0.1)"/>
  <circle cx="1000" cy="400" r="100" fill="rgba(78,205,196,0.15)"/>
</svg>`;

// Dashboard banner SVG
const dashboardBannerSvg = `<svg width="1200" height="300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0f3460;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#16213e;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad2)"/>
  <circle cx="150" cy="150" r="80" fill="rgba(78,205,196,0.1)"/>
  <circle cx="1000" cy="150" r="100" fill="rgba(255,107,107,0.1)"/>
</svg>`;

// Expense icon SVG
const expenseIconSvg = `<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
  <circle cx="100" cy="100" r="90" fill="#4ECDC4" opacity="0.2"/>
  <text x="100" y="120" font-family="Arial" font-size="80" fill="#4ECDC4" text-anchor="middle">💰</text>
</svg>`;

// Insight illustration SVG
const insightIllustrationSvg = `<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#4ECDC4;stop-opacity:0.3" />
      <stop offset="100%" style="stop-color:#FF6B6B;stop-opacity:0.3" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad3)" rx="20"/>
  <circle cx="200" cy="150" r="60" fill="#4ECDC4" opacity="0.4"/>
  <circle cx="150" cy="250" r="40" fill="#FF6B6B" opacity="0.4"/>
  <circle cx="250" cy="250" r="50" fill="#4ECDC4" opacity="0.4"/>
  <text x="200" y="320" font-family="Arial" font-size="60" fill="#E0E0E0" text-anchor="middle">🧠</text>
</svg>`;

// Write SVG files (they work in browsers and can be converted to PNG if needed)
fs.writeFileSync(path.join(imagesDir, 'login-bg.svg'), loginBgSvg);
fs.writeFileSync(path.join(imagesDir, 'dashboard-banner.svg'), dashboardBannerSvg);
fs.writeFileSync(path.join(imagesDir, 'expense-icon.svg'), expenseIconSvg);
fs.writeFileSync(path.join(imagesDir, 'insight-illustration.svg'), insightIllustrationSvg);

console.log('Placeholder images created as SVG files.');
console.log('Note: For production, convert these SVG files to PNG or use actual images.');
console.log('Images created in:', imagesDir);

