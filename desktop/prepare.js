// Builds the shared web page (the same one the iPhone app uses) and copies it in here.
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const root = path.join(__dirname, '..');
execSync('node build-www.js', { cwd: root, stdio: 'inherit' });
fs.rmSync(path.join(__dirname, 'www'), { recursive: true, force: true });
fs.cpSync(path.join(root, 'www'), path.join(__dirname, 'www'), { recursive: true });
console.log('desktop page ready');
