/**
 * Script to generate PWA icons using Canvas
 * Run with: node scripts/generate-icons.js
 */

const fs = require('fs');
const { createCanvas } = require('canvas');

function generateIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#2563eb'); // blue-600
  gradient.addColorStop(1, '#9333ea'); // purple-600
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Add rounded corners
  ctx.globalCompositeOperation = 'destination-in';
  ctx.beginPath();
  const radius = size * 0.2;
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.quadraticCurveTo(size, 0, size, radius);
  ctx.lineTo(size, size - radius);
  ctx.quadraticCurveTo(size, size, size - radius, size);
  ctx.lineTo(radius, size);
  ctx.quadraticCurveTo(0, size, 0, size - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();
  ctx.fill();

  ctx.globalCompositeOperation = 'source-over';

  // Draw sparkle icon (simplified)
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size * 0.6}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✨', size / 2, size / 2);

  // Add text
  ctx.font = `bold ${size * 0.15}px Arial`;
  ctx.fillText('Ravive', size / 2, size * 0.8);

  return canvas.toBuffer('image/png');
}

// Generate icons
const icon192 = generateIcon(192);
const icon512 = generateIcon(512);

// Save to public folder
fs.writeFileSync('./public/icon-192.png', icon192);
fs.writeFileSync('./public/icon-512.png', icon512);

console.log('✅ Icons generated successfully!');
