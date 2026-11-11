import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const assetsDirectory = fileURLToPath(
    new URL('../src/assets/', import.meta.url),
);

const outputDirectory = path.join(assetsDirectory, 'categories');

const sheetPath = path.join(
    assetsDirectory,
    'rental-categories.png',
);

const categories = [
    { id: 'clothing', column: 0, row: 1 },
    { id: 'furniture', column: 0, row: 0 },
    { id: 'electronics-appliances', column: 1, row: 0 },
    { id: 'homes-spaces', column: 3, row: 0 },
    { id: 'tools-equipment', column: 1, row: 1 },
    { id: 'vehicles', column: 2, row: 1 },
];

async function prepareImages() {
    const { width, height } = await sharp(sheetPath).metadata();

    if (!width || !height || width % 4 !== 0 || height % 2 !== 0) {
        throw new Error(
            'The category image must contain four equal columns and two equal rows.',
        );
    }

    const tileWidth = width / 4;
    const tileHeight = height / 2;

    await mkdir(outputDirectory, { recursive: true });

    for (const category of categories) {
        const outputPath = path.join(
            outputDirectory,
            `${category.id}.webp`,
        );

        const result = await sharp(sheetPath)
            .extract({
                left: category.column * tileWidth,
                top: category.row * tileHeight,
                width: tileWidth,
                height: tileHeight,
            })
            .webp({
                quality: 78,
                effort: 5,
            })
            .toFile(outputPath);

        console.log(
            `${category.id}.webp: ${(result.size / 1024).toFixed(1)} KB`,
        );
    }

    const heroResult = await sharp(
        path.join(assetsDirectory, 'rental-hero.png'),
    )
        .resize({
            width: 1280,
            withoutEnlargement: true,
        })
        .webp({
            quality: 78,
            effort: 5,
        })
        .toFile(
            path.join(assetsDirectory, 'rental-hero.webp'),
        );

    console.log(
        `rental-hero.webp: ${(heroResult.size / 1024).toFixed(1)} KB`,
    );

    console.log('Rental images prepared successfully.');
}

prepareImages().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});