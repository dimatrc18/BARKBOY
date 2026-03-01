const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputPath = path.join(__dirname, 'images', 'new team image hero.png');
const outputPath = path.join(__dirname, 'public', 'images', 'new-team-image-hero.webp');

(async () => {
    try {
        console.log(`Converting to webp...`);
        await sharp(inputPath)
            .webp({ quality: 80 })
            .toFile(outputPath);
        console.log('Done!');
    } catch (e) {
        console.error(e);
    }
})();
