const path = require('path');
const sharp = require('sharp');

(async () => {
    await sharp(path.join(__dirname, 'images', 'heart from the beans .png'))
        .webp({ quality: 85 })
        .toFile(path.join(__dirname, 'public', 'images', 'heart-from-the-beans.webp'));
    console.log('Done!');
})();
