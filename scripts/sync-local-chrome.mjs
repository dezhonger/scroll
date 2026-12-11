import { copyFile, cp, mkdir, mkdtemp, rename, rm } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const buildDirectory = fileURLToPath(new URL('../dist', import.meta.url));
const extensionDirectory = join(homedir(), 'Library', 'Application Support', 'Local Chrome Extensions', 'Scroll');
const buildManifest = join(buildDirectory, 'manifest.json');

await mkdir(extensionDirectory, { recursive: true });
const stagingDirectory = await mkdtemp(join(extensionDirectory, '.scroll-update-'));
try {
    const stagedManifest = join(stagingDirectory, 'manifest.json');
    await copyFile(buildManifest, stagedManifest);
    await cp(buildDirectory, extensionDirectory, {
        recursive: true,
        filter: (source) => source !== buildManifest,
    });

    // Keep the current manifest usable until its replacement's assets are present.
    await rename(stagedManifest, join(extensionDirectory, 'manifest.json'));
} finally {
    await rm(stagingDirectory, { recursive: true, force: true });
}

console.log(`Chrome build synced to ${extensionDirectory}`);
