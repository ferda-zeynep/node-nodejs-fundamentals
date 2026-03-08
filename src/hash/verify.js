import { createHash } from 'node:crypto';
import { readFile, access } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));

const verify = async () => {
  const checksumsPath = resolve(__dirname, 'files', 'checksums.json');

  try {
    await access(checksumsPath);
    const data = await readFile(checksumsPath, 'utf8');
    const checksums = JSON.parse(data);

    for (const [fileName, expectedHash] of Object.entries(checksums)) {
      const filePath = resolve(__dirname, 'files', fileName);
      
      try {
        const hash = createHash('sha256');
        const source = createReadStream(filePath);

       
        await pipeline(source, hash);
        const actualHash = hash.digest('hex');

        console.log(`${fileName} — ${actualHash === expectedHash ? 'OK' : 'FAIL'}`);
      } catch {
        console.log(`${fileName} — FAIL`);
      }
    }
  } catch (err) {
    throw new Error('FS operation failed');
  }
};

verify();