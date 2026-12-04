// Снимает расширения .ts/.tsx с относительных путей в эмитированных .d.ts.
// Репозиторий импортирует с расширениями (allowImportingTsExtensions),
// а потребитель пакета их не разрешит — в d.ts пути должны быть без них.

import {readdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const DIST = 'dist';
/* from '...' и import('...') только для относительных путей, '.ts'/'.tsx' на конце. */
const RE = /(from\s+|import\()(['"])(\.[^'"]*?)\.tsx?\2/g;

async function walk(dir) {
    const entries = await readdir(dir, {withFileTypes: true});

    for (const entry of entries) {
        const full = join(dir, entry.name);

        if (entry.isDirectory()) await walk(full);
        else if (entry.name.endsWith('.d.ts')) await fix(full);
    }
}

async function fix(file) {
    const source = await readFile(file, 'utf8');
    const fixed = source.replace(RE, (_, head, quote, path) => `${head}${quote}${path}${quote}`);

    if (fixed !== source) await writeFile(file, fixed);
}

await walk(DIST);
