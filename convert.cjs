const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, 'images');
const outputDir = path.join(__dirname, 'public', 'images');

(async () => {
    try {
        const files = fs.readdirSync(inputDir);
        for (const file of files) {
            if (file.includes('emoji.png')) {
                const basename = path.basename(file, '.png');
                const outName = `${basename}.webp`.replace(/ /g, '-');
                const inputPath = path.join(inputDir, file);
                const outputPath = path.join(outputDir, outName);

                console.log(`Converting ${file} to ${outName}...`);
                await sharp(inputPath)
                    .webp({ quality: 80 })
                    .toFile(outputPath);
            }
        }
        console.log('Done!');
    } catch (e) {
        console.error(e);
    }
})();
