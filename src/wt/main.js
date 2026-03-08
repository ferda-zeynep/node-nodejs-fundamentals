import { Worker } from 'node:worker_threads';
import { cpus } from 'node:os';
import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const performCalculations = async () => {
  const dataPath = resolve(__dirname, 'data.json');
  const workerPath = resolve(__dirname, 'worker.js');

  try {
    const numbers = JSON.parse(await readFile(dataPath, 'utf8'));
    const numCPUs = cpus().length; // İşlemci çekirdek sayısı
    const chunkSize = Math.ceil(numbers.length / numCPUs);
    
    const workerPromises = [];

    for (let i = 0; i < numCPUs; i++) {
      const chunk = numbers.slice(i * chunkSize, (i + 1) * chunkSize);
      
      workerPromises.push(new Promise((res) => {
        const worker = new Worker(workerPath);
        worker.postMessage(chunk);
        worker.on('message', (msg) => res(msg));
      }));
    }

    const results = await Promise.all(workerPromises);
    const finalResult = results.flat().sort((a, b) => a - b);
    console.log('Sıralanmış Sonuç:', finalResult);
  } catch (err) { console.error(err); }
};

performCalculations();