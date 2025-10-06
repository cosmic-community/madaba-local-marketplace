const fs = require('fs');
const path = require('path');

const outDir = path.join(process.cwd(), '.next');
const scriptTag = '<script src="/dashboard-console-capture.js"></script>';

function injectScriptIntoHTML(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('dashboard-console-capture.js')) {
      return;
    }
    
    if (content.includes('</head>')) {
      content = content.replace('</head>', `${scriptTag}</head>`);
    } else if (content.includes('<head>')) {
      content = content.replace('<head>', `<head>${scriptTag}`);
    }
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Injected console capture into ${path.basename(filePath)}`);
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
  }
}

function processDirectory(dir) {
  if (!fs.existsSync(dir)) {
    console.log('Build directory not found. Skipping console capture injection.');
    return;
  }
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.html')) {
      injectScriptIntoHTML(filePath);
    }
  });
}

console.log('Starting console capture script injection...');
processDirectory(outDir);
console.log('Console capture injection complete!');