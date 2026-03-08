const dynamic = async () => {

  const pluginName = process.argv[2];

  if (!pluginName) {
  
    return;
  }

  try {
    
    const pluginPath = `./plugins/${pluginName}.js`;
    const module = await import(pluginPath);
    
   
    console.log(module.run());
  } catch (err) {
  
    console.log('Plugin not found');
    process.exit(1);
  }
};

dynamic();