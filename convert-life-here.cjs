const path = require('path');
const sharp = require('sharp');

const files = [
    { input: 'life here 1.jpg', output: 'life-here-1.webp' },
    { input: 'Life here 2.jpg', output: 'life-here-2.webp' },
    { input: 'life here 2.3 .jpg', output: 'life-here-2-3.webp' },
    { input: 'life here 3.jpg', output: 'life-here-3.webp' },
    { input: 'life here 4.jpg', output: 'life-here-4.webp' },
    { input: 'life here 4.5', output: 'life-here-4-5.webp' },
    { input: 'life here 4.7', output: 'life-here-4-7.webp' },
    { input: 'life here 5.jpg', output: 'life-here-5.webp' },
    { input: 'life here 7.jpg', output: 'life-here-7.webp' },
    { input: 'life here 9.jpeg', output: 'life-here-9.webp' },
];

(async () => {
    for (const f of files) {
        try {
            await sharp(path.join(__dirname, 'images', f.input))
                .webp({ quality: 82 })
                .toFile(path.join(__dirname, 'public', 'images', f.output));
            console.log(`✓ ${f.output}`);
        } catch (e) {
            console.error(`✗ ${f.input}: ${e.message}`);
        }
    }
    console.log('All done!');
})();
