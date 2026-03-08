import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, access } from 'node:fs/promises';
import { createBrotliDecompress } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const decompressDir = async () => {
  const compressedDir = resolve(__dirname, 'files', 'workspace', 'compressed');
  const archivePath = resolve(compressedDir, 'archive.br');
  const targetDir = resolve(__dirname, 'files', 'workspace', 'decompressed');

  try {
   
    await access(archivePath);
    
   
    await mkdir(targetDir, { recursive: true });

    const decompressor = createBrotliDecompress();
    const source = createReadStream(archivePath);
   
    const destination = createWriteStream(resolve(targetDir, 'extracted_content.txt'));

    await pipeline(source, decompressor, destination);
    console.log('Deşifreleme tamamlandı!');
  } catch (err) {
    throw new Error('FS operation failed');
  }
};

decompressDir();