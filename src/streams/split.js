import { createReadStream, createWriteStream } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import readline from 'node:readline';

const __dirname = dirname(fileURLToPath(import.meta.url));

const split = async () => {
  const sourcePath = resolve(__dirname, 'source.txt');
  
 
  const args = process.argv.slice(2);
  const linesIndex = args.indexOf('--lines');
  const linesPerChunk = linesIndex !== -1 ? parseInt(args[linesIndex + 1]) : 10;

  let currentLineCount = 0;
  let currentChunkIndex = 1;
  let writeStream = null;

 
  const createNewWriteStream = () => {
    const chunkPath = resolve(__dirname, `chunk_${currentChunkIndex}.txt`);
    currentChunkIndex++;
    return createWriteStream(chunkPath);
  };

  try {
    const readStream = createReadStream(sourcePath);
    
    
    const rl = readline.createInterface({
      input: readStream,
      crlfDelay: Infinity
    });

    writeStream = createNewWriteStream();

    for await (const line of rl) {
      if (currentLineCount >= linesPerChunk) {
        
        writeStream.end();
        writeStream = createNewWriteStream();
        currentLineCount = 0;
      }
      
      writeStream.write(line + '\n');
      currentLineCount++;
    }

    console.log(`İşlem tamam! Toplam ${currentChunkIndex - 1} parça oluşturuldu.`);
  } catch (err) {
    console.error('Dosya bölünürken hata oluştu:', err.message);
  } finally {
    if (writeStream) writeStream.end();
  }
};

split();