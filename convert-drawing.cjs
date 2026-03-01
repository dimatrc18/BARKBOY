const path = require('path');
const sharp = require('sharp');

(async () => {
    await sharp(path.join(__dirname, 'images', 'team image drawing.png'))
        .webp({ quality: 85 })
        .toFile(path.join(__dirname, 'public', 'images', 'team-image-drawing.webp'));
    console.log('Done!');
})();
