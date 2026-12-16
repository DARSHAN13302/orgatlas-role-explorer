'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const output = path.join(root, 'public');

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of ['index.html', 'app.js', 'style.css']) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

console.log(`Built OrgAtlas static site into ${path.relative(root, output)}/`);
