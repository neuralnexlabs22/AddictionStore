const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'public', 'hero-frames');
const files = fs.readdirSync(outDir).filter(f => f.startsWith('frame-'));

async function analyze() {
  let brightest = { file: '', val: 0 };
  let results = [];
  
  for (let file of files) {
    try {
      const imgPath = path.join(outDir, file);
      const image = await Jimp.read(imgPath);
      let totalBrightness = 0;
      image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
        const r = this.bitmap.data[idx + 0];
        const g = this.bitmap.data[idx + 1];
        const b = this.bitmap.data[idx + 2];
        totalBrightness += (r + g + b) / 3;
      });
      const avgBrightness = totalBrightness / (image.bitmap.width * image.bitmap.height);
      results.push({ file, avgBrightness });
      if (avgBrightness > brightest.val) {
        brightest = { file, val: avgBrightness };
      }
    } catch(e) {}
  }
  
  results.sort((a,b) => b.avgBrightness - a.avgBrightness);
  console.log("Frames sorted by brightness (brightest first is likely the airplane):");
  console.log(results);
}
analyze();
