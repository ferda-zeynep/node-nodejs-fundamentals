import { Transform, pipeline } from 'node:stream';

const lineNumberer = () => {
  let lineCount = 1;

  const transformStream = new Transform({
    transform(chunk, encoding, callback) {
      const lines = chunk.toString().split('\n');
      
      const numberedLines = lines.map((line, index) => {
     
        if (index === lines.length - 1 && line === '') return '';
        return `${lineCount++} | ${line}`;
      });

      callback(null, numberedLines.join('\n'));
    }
  });

  
  pipeline(process.stdin, transformStream, process.stdout, (err) => {
    if (err) console.error('Stream failed:', err);
  });
};

lineNumberer();