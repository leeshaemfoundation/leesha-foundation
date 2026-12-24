const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const path = require('path');

const constantsPath = path.join(__dirname, '..', 'src', 'app', 'environments', 'constants.ts');

function getPrivateKey() {
  if (process.env.IMAGEKIT_PRIVATE_KEY) {
    return process.env.IMAGEKIT_PRIVATE_KEY;
  }
  const content = fs.readFileSync(constantsPath, 'utf8');
  const match = content.match(/privateKey:\s*'([^']+)'/);
  if (!match) {
    throw new Error('Could not find privateKey in constants.ts');
  }
  return match[1];
}

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url && req.url.startsWith('/api/imagekit/auth')) {
    try {
      const privateKey = getPrivateKey();
      const token = crypto.randomUUID();
      const expire = Math.floor(Date.now() / 1000) + 2400;
      const signature = crypto
        .createHmac('sha1', privateKey)
        .update(token + expire)
        .digest('hex');

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ token, expire, signature }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`ImageKit auth server listening on http://localhost:${PORT}/api/imagekit/auth`);
});
