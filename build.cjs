const fs = require('node:fs');
// La versione web (index.html) resta indipendente dall'app mobile.
fs.mkdirSync('www', { recursive: true });
fs.copyFileSync('app-mobile-premium.html', 'www/index.html');
