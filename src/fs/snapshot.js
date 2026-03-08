import { readdir, readFile, writeFile, stat, access } from 'node:fs/promises';
import { join, resolve, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';


const __dirname = dirname(fileURLToPath(import.meta.url));

const createSnapshot = async () => {
 
  const workspacePath = resolve(__dirname, 'files', 'workspace');
  const snapshotPath = resolve(__dirname, 'files', 'snapshot.json');

  try {
    await access(workspacePath);
    const entries = [];

    async function scan(currentDir) {
      const files = await readdir(currentDir);
      for (const file of files) {
        const fullPath = join(currentDir, file);
        const fileStat = await stat(fullPath);
        const relPath = relative(workspacePath, fullPath);

        if (fileStat.isDirectory()) {
          entries.push({ path: relPath, type: 'directory' });
          await scan(fullPath);
        } else {
          const content = await readFile(fullPath);
          entries.push({
            path: relPath,
            type: 'file',
            size: fileStat.size,
            content: content.toString('base64')
          });
        }
      }
    }

    await scan(workspacePath);

    const snapshotData = {
      rootPath: workspacePath,
      entries: entries
    };

    await writeFile(snapshotPath, JSON.stringify(snapshotData, null, 2));
    console.log('Snapshot başarıyla oluşturuldu!'); 

  } catch (err) {
    console.error("Hata detayı:", err.message); 
    throw new Error('FS operation failed');
  }
};

createSnapshot();