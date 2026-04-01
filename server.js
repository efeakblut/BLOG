const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const MIME = { 
  '.html': 'text/html', 
  '.css': 'text/css', 
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp'
};

http.createServer((req, res) => {
  let url = req.url === '/' ? 'index.html' : req.url;
  let p = path.join(__dirname, 'public', url);
  
  fs.readFile(p, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Sayfa Bulunamadi');
    } else {
      res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'text/plain' });
      res.end(data);
    }
  });
}).listen(PORT, () => console.log(`Sunucu aktif: http://localhost:${PORT}`));
