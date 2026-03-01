const path = require('path');
const sharp = require('sharp');

(async () => {
    await sharp(path.join(__dirname, 'images', 'comics image of a couple.png'))
        .webp({ quality: 85 })
        .toFile(path.join(__dirname, 'public', 'images', 'comics-couple.webp'));
    console.log('Done!');
})();
