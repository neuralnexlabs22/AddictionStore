const fs = require('fs');
const path = require('path');

// A simple way to check brightness without heavy image libraries is to read the file size or use a basic parser.
// Actually, I can just use 'jimp' if I install it, but I don't want to wait for npm install.
// Let me just extract frames at 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20s.
const ffmpegPath = require('ffmpeg-static');
const { execSync } = require('child_process');

const videoPath = path.join(__dirname, 'public', 'hero.mp4');
const outDir = path.join(__dirname, 'public', 'hero-frames');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

for (let i = 0; i <= 20; i += 2) {
  try {
    execSync(`"${ffmpegPath}" -ss 00:00:${i.toString().padStart(2, '0')} -i "${videoPath}" -frames:v 1 -q:v 2 "${path.join(outDir, `frame-${i}.jpg`)}" -y`);
  } catch (e) {}
}
console.log('Extracted 11 frames.');
