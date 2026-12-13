// three.js'i uygulamaya yerel olarak ekler (internetsiz çalışması için)
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'node_modules', 'three', 'build', 'three.min.js');
const dst = path.join(__dirname, '..', 'www', 'three.min.js');
if (!fs.existsSync(src)) { console.error('three bulunamadı: önce "npm install" çalıştırın'); process.exit(1); }
fs.copyFileSync(src, dst);
console.log('three.min.js kopyalandı');
