'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const forbiddenFiles = ['.env', '.env.local', '.env.production', 'id_rsa', 'id_ed25519'];
const forbiddenPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\b(?:ghp|github_pat|vercel)_[A-Za-z0-9_]{20,}\b/,
  /AKIA[0-9A-Z]{16}/,
];
const scanExtensions = new Set(['.js', '.json', '.html', '.css']);
let failures = 0;

function walk(directory) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, item.name);
    if (item.isDirectory()) {
      if (item.name !== 'node_modules' && item.name !== '.git') walk(full);
      continue;
    }
    if (forbiddenFiles.includes(item.name)) {
      console.error(`Blocked sensitive filename: ${path.relative(root, full)}`);
      failures += 1;
      continue;
    }
    if (!scanExtensions.has(path.extname(item.name))) continue;
    const content = fs.readFileSync(full, 'utf8');
    for (const pattern of forbiddenPatterns) {
      if (pattern.test(content)) {
        console.error(`Potential secret detected in: ${path.relative(root, full)}`);
        failures += 1;
        break;
      }
    }
  }
}

walk(root);
if (failures > 0) process.exitCode = 1;
else console.log('Security check passed: no matched secret patterns or blocked environment files.');
