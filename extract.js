const ffmpegPath = require('ffmpeg-static');
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const videoPath = path.join(__dirname, 'public', 'hero.mp4');
const outDir = path.join(__dirname, 'public', 'hero-frames');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

console.log('Extracting frames with ffmpeg from:', ffmpegPath);

try {
  // Extract a frame at 1s (airplane), 4s (shoe), and 7s (landing)
  execSync(`"${ffmpegPath}" -ss 00:00:01 -i "${videoPath}" -frames:v 1 -q:v 2 "${path.join(outDir, 'slide-1.jpg')}" -y`);
  execSync(`"${ffmpegPath}" -ss 00:00:04 -i "${videoPath}" -frames:v 1 -q:v 2 "${path.join(outDir, 'slide-2.jpg')}" -y`);
  execSync(`"${ffmpegPath}" -ss 00:00:07 -i "${videoPath}" -frames:v 1 -q:v 2 "${path.join(outDir, 'slide-3.jpg')}" -y`);
  console.log('Frames extracted successfully to public/hero-frames!');
} catch (error) {
  console.error('Error extracting frames:', error);
}
