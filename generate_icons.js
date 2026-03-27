const fs = require('fs');
const { createCanvas } = require('canvas');

function generateIcon(size, filename) {
    const canvas = createCanvas(size, size);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#4CAF50'; // A nice green
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = 'white';
    ctx.font = `${size / 2}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('T', size / 2, size / 2);
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(filename, buffer);
}

generateIcon(192, 'public/icon-192.png');
generateIcon(512, 'public/icon-512.png');
