const progress = () => {

  const args = process.argv.slice(2);
  const getArg = (key, defaultValue) => {
    const index = args.indexOf(key);
    return index !== -1 ? args[index + 1] : defaultValue;
  };

  
  const duration = parseInt(getArg('--duration', 5000));
  const interval = parseInt(getArg('--interval', 100));
  const length = parseInt(getArg('--length', 30));
  const hexColor = getArg('--color', null);

  let current = 0;


  const getAnsiColor = (hex) => {
    if (!hex || !/^#[0-9A-Fa-f]{6}$/.test(hex)) return '';
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `\x1b[38;2;${r};${g};${b}m`;
  };

  const colorCode = getAnsiColor(hexColor);
  const resetCode = '\x1b[0m';

  const timer = setInterval(() => {
    current += interval;
    const ratio = Math.min(current / duration, 1);
    const percent = Math.floor(ratio * 100);
    const filledCount = Math.floor(ratio * length);
    const emptyCount = length - filledCount;

    
    const filledPart = `${colorCode}${'█'.repeat(filledCount)}${resetCode}`;
    const emptyPart = ' '.repeat(emptyCount);

    
    process.stdout.write(`\r[${filledPart}${emptyPart}] ${percent}%`);

    if (current >= duration) {
      clearInterval(timer);
      process.stdout.write('\nDone!\n'); 
    }
  }, interval);
};

progress();