const fs = require('node:fs');
const path = require('node:path');

const configuredUrl = process.env.API_URL?.trim();
if (!configuredUrl && process.env.VERCEL) {
  throw new Error('Configure API_URL nas variáveis de ambiente da Vercel antes do build.');
}

const apiUrl = (configuredUrl || 'http://localhost:3000/api').replace(/\/+$/, '');
const outputPath = path.join(__dirname, '../src/app/api-url.ts');
fs.writeFileSync(outputPath, `export const API_URL = ${JSON.stringify(apiUrl)};\n`);