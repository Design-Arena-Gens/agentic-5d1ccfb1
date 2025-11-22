const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

async function ensureDir(dir) {
  await fs.promises.mkdir(dir, { recursive: true });
}

async function createZip() {
  const rootDir = process.cwd();
  const publicDir = path.join(rootDir, 'public');
  const outPath = path.join(publicDir, 'project.zip');

  await ensureDir(publicDir);

  // Remove existing zip to avoid being included by glob
  try {
    await fs.promises.unlink(outPath);
  } catch (_) {}

  const output = fs.createWriteStream(outPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  const done = new Promise((resolve, reject) => {
    output.on('close', resolve);
    archive.on('warning', (err) => {
      if (err.code === 'ENOENT') {
        console.warn(err);
      } else {
        reject(err);
      }
    });
    archive.on('error', reject);
  });

  archive.pipe(output);

  archive.glob('**/*', {
    cwd: rootDir,
    dot: true,
    ignore: [
      'node_modules/**',
      '.next/**',
      '.git/**',
      '.turbo/**',
      '.vercel/**',
      'public/project.zip',
      'public/project.zip/**',
      'terminals/**'
    ]
  });

  archive.finalize();
  await done;

  const bytes = fs.statSync(outPath).size;
  console.log(`Created ${outPath} (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
}

createZip().catch((err) => {
  console.error(err);
  process.exit(1);
});
