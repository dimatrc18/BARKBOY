import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const srcDir = path.join(process.cwd(), 'images');
const destDir = path.join(process.cwd(), 'public', 'images');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

// Order strictly by the list provided implicitly:
const files = [
    'hero image 1.png',
    'hero image 2.jpeg',
    'hero image 3.jpeg',
    'hero image 4.jpeg',
    'hero image last.jpeg'
];

async function convertAll() {
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const srcPath = path.join(srcDir, file);
        const num = i + 1;
        const destPath = path.join(destDir, `hero-${num}.webp`);

        if (fs.existsSync(srcPath)) {
            await sharp(srcPath).webp({ quality: 80 }).toFile(destPath);
            console.log(`Converted ${file} to hero-${num}.webp`);
        } else {
            console.log(`File ${file} not found!`);
        }
    }
}

convertAll().catch(console.error);
