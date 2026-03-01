const path = require('path');
const sharp = require('sharp');

(async () => {
    await sharp(path.join(__dirname, 'images', 'about us - landing page .png'))
        .webp({ quality: 85 })
        .toFile(path.join(__dirname, 'public', 'images', 'about-us-landing.webp'));
    console.log('Done!');
})();
