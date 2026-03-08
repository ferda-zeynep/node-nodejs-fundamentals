import { readdir, access } from 'node:fs/promises';
import { join, resolve, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const findByExt = async () => {
 
  const workspacePath = resolve(__dirname, 'files', 'workspace');

  const args = process.argv.slice(2);
  const extIndex = args.indexOf('--ext');
  let extension = extIndex !== -1 ? args[extIndex + 1] : 'txt';

 
  const targetExt = extension.startsWith('.') ? extension : `.${extension}`;

  try {
   
    await access(workspacePath);

    const foundFiles = [];

   
    async function scan(currentDir) {
      const entries = await readdir(currentDir, { withFileTypes: true });

      for (const entry of entries) {
        const fullPath = join(currentDir, entry.name);

        if (entry.isDirectory()) {
          await scan(fullPath);
        } else if (entry.name.endsWith(targetExt)) {
          
          foundFiles.push(relative(workspacePath, fullPath));
        }
      }
    }

    await scan(workspacePath);

    
    foundFiles.sort().forEach(path => console.log(path));

  } catch (err) {
    throw new Error('FS operation failed');
  }
};

findByExt();