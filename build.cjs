const fs = require('node:fs');
// Demo unificata autosufficiente: non rimuovere i profili.
fs.mkdirSync('www', { recursive: true });
fs.copyFileSync('index.html', 'www/index.html');
