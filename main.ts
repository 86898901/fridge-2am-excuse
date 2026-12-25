const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'It’s 2 AM. You tapped “Clear cookies” on a fridge.';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n');
