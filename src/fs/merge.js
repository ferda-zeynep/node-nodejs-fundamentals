import { readdir, readFile, writeFile, access } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const merge = async () => {
 
  const partsDir = resolve(__dirname, 'files', 'workspace', 'parts');
  const outputFile = resolve(__dirname, 'files', 'workspace', 'merged.txt');

  try {
    
    await access(partsDir);

    const args = process.argv.slice(2);
    const filesIndex = args.indexOf('--files');
    let filesToMerge;

    if (filesIndex !== -1 && args[filesIndex + 1]) {
    
      filesToMerge = args[filesIndex + 1].split(',').map(f => f.trim());
    } else {
      
      const allFiles = await readdir(partsDir);
      filesToMerge = allFiles
        .filter(file => file.toLowerCase().endsWith('.txt'))
        .sort();
    }

    if (filesToMerge.length === 0) throw new Error();

    let combinedContent = '';

   
    for (const fileName of filesToMerge) {
      const filePath = join(partsDir, fileName);
     
      const content = await readFile(filePath, 'utf8');
      combinedContent += content + '\n';
    }


    await writeFile(outputFile, combinedContent.trim());
    console.log('Başarı: merged.txt oluşturuldu.');

  } catch (err) {
   
    throw new Error('FS operation failed');
  }
};

merge();