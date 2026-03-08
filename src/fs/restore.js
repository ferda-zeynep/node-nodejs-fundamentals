import { readFile, mkdir, writeFile, access } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const restore = async () => {
  const snapshotPath = resolve(__dirname, 'files', 'snapshot.json');
  const restoreDir = resolve(__dirname, 'files', 'workspace_restored');

  try {
  
    await access(snapshotPath);

   
    try {
      await access(restoreDir);
      
      throw new Error('FS operation failed');
    } catch (err) {
      if (err.message === 'FS operation failed') throw err;
     
    }

   
    const data = await readFile(snapshotPath, 'utf8');
    const snapshot = JSON.parse(data);

   
    await mkdir(restoreDir, { recursive: true });

   
    for (const entry of snapshot.entries) {
      const fullPath = join(restoreDir, entry.path);

      if (entry.type === 'directory') {
     
        await mkdir(fullPath, { recursive: true });
      } else if (entry.type === 'file') {
       
        await mkdir(dirname(fullPath), { recursive: true });
        
        const contentBuffer = Buffer.from(entry.content, 'base64');
        await writeFile(fullPath, contentBuffer);
      }
    }

    console.log('Restorasyon başarıyla tamamlandı! "workspace_restored" klasörünü kontrol et.');

  } catch (error) {
  
    throw new Error('FS operation failed');
  }
};

restore();