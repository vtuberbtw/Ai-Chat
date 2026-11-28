// Jalankan: node server.js  → buka http://localhost:3000
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;
const MEM = path.join(__dirname, 'memory', 'memory.txt');
fs.mkdirSync(path.dirname(MEM), { recursive: true });
if (!fs.existsSync(MEM)) fs.writeFileSync(MEM, '');

http.createServer((req, res) => {
  if (req.url === '/api/memory') {
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(fs.readFileSync(MEM, 'utf8'));
    }
    if (req.method === 'PUT') {
      let body = '';
      req.on('data', c => { body += c; if (body.length > 5e6) req.destroy(); });
      req.on('end', () => {
        fs.writeFileSync(MEM + '.tmp', body);
        fs.renameSync(MEM + '.tmp', MEM);
        res.writeHead(204); res.end();
      });
      return;
    }
  }
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(fs.readFileSync(path.join(__dirname, 'index.html')));
  }
  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => console.log('Hana online di http://localhost:' + PORT));
