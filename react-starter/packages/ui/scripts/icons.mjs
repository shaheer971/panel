// Turns the SVG files into a TypeScript module, so the icons work the same under
// Next.js, Vite or any other bundler without a raw-import loader.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function build(dir, out, header) {
    const files = readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    const entries = files.map((f) => `    '${f.replace(/\.svg$/, '')}': ${JSON.stringify(readFileSync(join(dir, f), 'utf8').trim())},`);
    writeFileSync(out, `${header}\n// Written by scripts/icons.mjs from the SVG files beside it. Run \`npm run icons\` after adding one.\nexport const svgs = {\n${entries.join('\n')}\n} as const;\n`);
}

build('src/components/icons/filled', 'src/components/icons/svgs.ts', '/* eslint-disable */');
build('src/components/dash/assets', 'src/components/dash/assets/svgs.ts', '/* eslint-disable */');
