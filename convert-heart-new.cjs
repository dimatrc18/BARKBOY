const path = require('path');
const sharp = require('sharp');

(async () => {
    await sharp(path.join(__dirname, 'images', 'new coffe beans heart.png'))
        .webp({ quality: 85 })
        .toFile(path.join(__dirname, 'public', 'images', 'new-coffee-beans-heart.webp'));
    console.log('Done!');
})();
