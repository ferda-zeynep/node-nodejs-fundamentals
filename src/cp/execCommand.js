import { spawn } from 'node:child_process';

const execCommand = () => {
  const args = process.argv[2]; 
  if (!args) return;

  const [command, ...cmdArgs] = args.split(' ');

  const child = spawn(command, cmdArgs, {
    shell: true,
    stdio: 'inherit' 
  });

  child.on('exit', (code) => process.exit(code));
};

execCommand();