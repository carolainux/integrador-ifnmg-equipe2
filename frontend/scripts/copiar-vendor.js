// Copia para vendor/ as bibliotecas que antes eram carregadas por CDN.
const fs = require('fs');
const path = require('path');

const arquivos = [
  ['node_modules/chart.js/dist/chart.umd.js', 'vendor/chart.umd.js'],
  ['node_modules/three/build/three.min.js', 'vendor/three.min.js']
];

for (const [origem, destino] of arquivos) {
  fs.copyFileSync(path.join(__dirname, '..', origem), path.join(__dirname, '..', destino));
  console.log(`${origem} -> ${destino}`);
}
