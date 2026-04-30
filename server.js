const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const dir = __dirname;

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
};

const server = http.createServer((req, res) => {
  let filePath = path.join(dir, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
    } else {
      res.writeHead(200, { 'Content-Type': contentType + '; charset=utf-8' });
      res.end(data);
    }
  });
});

server.listen(PORT, () => {
  console.log('');
  console.log('  拼豆图纸生成器 已启动！');
  console.log('');
  console.log('  电脑访问: http://localhost:' + PORT);
  console.log('  手机访问: http://你的电脑IP:' + PORT);
  console.log('');
  console.log('  按 Ctrl+C 停止服务器');
  console.log('');
});
