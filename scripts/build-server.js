import fs from 'fs';
import path from 'path';

const serverDist = path.resolve(process.cwd(), 'dist', 'server');
const packageJsonPath = path.resolve(serverDist, 'package.json');

const packageJson = {
  type: 'module',
};

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
console.log('Server build post-processing complete.');
