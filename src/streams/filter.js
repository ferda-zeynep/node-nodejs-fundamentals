import { Transform, pipeline } from 'node:stream';

const filter = () => {
 
  const args = process.argv.slice(2);
  const patternIndex = args.indexOf('--pattern');
  const pattern = patternIndex !== -1 ? args[patternIndex + 1] : '';

  if (!pattern) {
    console.error('Lütfen bir pattern belirtin: --pattern <kelime>');
    process.exit(1);
  }

  
  const filterStream = new Transform({
    transform(chunk, encoding, callback) {
      const content = chunk.toString();
     
      const lines = content.split('\n');
      const filteredLines = lines.filter(line => line.includes(pattern));

      if (filteredLines.length > 0) {
       
        callback(null, filteredLines.join('\n') + '\n');
      } else {
        
        callback(null, '');
      }
    }
  });

  
  pipeline(process.stdin, filterStream, process.stdout, (err) => {
    if (err) console.error('Filtreleme hatası:', err);
  });
};

filter();