import { createReadStream, createWriteStream } from 'node:fs';
import { readdir, mkdir, access, stat } from 'node:fs/promises';
import { createBrotliCompress } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { join, resolve, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PassThrough } from 'node:stream';

const __dirname = dirname(fileURLToPath(import.meta.url));

const compressDir = async () => {
  const sourceDir = resolve(__dirname, 'files', 'workspace', 'toCompress');
  const targetDir = resolve(__dirname, 'files', 'workspace', 'compressed');
  const archivePath = join(targetDir, 'archive.br');

  try {
  
    await access(sourceDir);
    
    
    await mkdir(targetDir, { recursive: true });

    const compressor = createBrotliCompress();
    const destination = createWriteStream(archivePath);
    
   
    const packStream = new PassThrough();

    async function walk(dir) {
      const entries = await readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = join(dir, entry.name);
        if (entry.isDirectory()) {
          await walk(fullPath);
        } else {
          const fileStream = createReadStream(fullPath);
          fileStream.pipe(packStream, { end: false });
          await new Promise((resolve) => fileStream.on('end', resolve));
        }
      }
      packStream.end();
    }

    
    const compressionPromise = pipeline(packStream, compressor, destination);
    await walk(sourceDir);
    await compressionPromise;

    console.log('Sıkıştırma tamamlandı: archive.br oluşturuldu.');
  } catch (err) {
    throw new Error('FS operation failed');
  }
};

compressDir();