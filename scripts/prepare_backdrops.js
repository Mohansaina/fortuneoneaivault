const sharp = require('sharp');
const fs = require('fs');

async function processImages() {
  const whatYouGetMeta = await sharp('public/images/what-you-get-reference.jpg').metadata();
  const width = whatYouGetMeta.width;
  const height = whatYouGetMeta.height;

  // Darken the left 48% where old baked-in text was located in the screenshot
  const leftDimSvg = Buffer.from(`
    <svg width="${width}" height="${height}">
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#050507" stop-opacity="1" />
          <stop offset="42%" stop-color="#050507" stop-opacity="0.98" />
          <stop offset="55%" stop-color="#050507" stop-opacity="0.75" />
          <stop offset="70%" stop-color="#050507" stop-opacity="0.25" />
          <stop offset="100%" stop-color="#050507" stop-opacity="0" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#grad)" />
    </svg>
  `);

  await sharp('public/images/what-you-get-reference.jpg')
    .composite([{ input: leftDimSvg, top: 0, left: 0 }])
    .jpeg({ quality: 95 })
    .toFile('public/images/what-you-get-clean.jpg');

  console.log('what-you-get-clean.jpg created successfully');

  // Blur hero reference so it has zero visible baked-in text while preserving the warm arena lighting & silhouettes
  await sharp('public/images/hero-reference.jpg')
    .blur(16)
    .jpeg({ quality: 92 })
    .toFile('public/images/hero-clean.jpg');

  console.log('hero-clean.jpg created successfully');
}

processImages().catch(err => {
  console.error('Error processing images:', err);
  process.exit(1);
});
