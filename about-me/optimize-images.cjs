const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const publicFolder = path.join(__dirname, 'public');

const images = [
  'img/image.png',
  'img/image1.png',
  'favicon1.png'
];

async function optimizeImages() {
  for (const image of images) {
    const input = path.join(publicFolder, image);
    const output = path.join(
      publicFolder,
      image.replace('.png', '.webp')
    );

    await sharp(input)
      .resize({
        width: image === 'favicon1.png' ? 256 : 900,
        withoutEnlargement: true
      })
      .webp({ quality: 82 })
      .toFile(output);

    console.log(`${image} optimized successfully`);
    console.log(
      'New size:',
      (fs.statSync(output).size / 1024).toFixed(2),
      'KB'
    );
    console.log('----------------------');
  }
}

optimizeImages().catch(console.error);