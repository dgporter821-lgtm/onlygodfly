const http = require('http');
const https = require('https');

const TARGET = process.env.TARGET || 'https://ns.mgiwqlpvxy.sbs:2097';

const server = http.createServer((req, res) => {
  const targetUrl = new URL(req.url, TARGET);
  
  const options = {
    method: req.method,
    headers: {...req.headers},
    hostname: targetUrl.hostname,
    port: targetUrl.port || 443,
    path: targetUrl.pathname + targetUrl.search,
    rejectUnauthorized: false
  };

  delete options.headers.host;

  const proxyReq = https.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res);
  });

  req.pipe(proxyReq);

  proxyReq.on('error', () => {
    res.writeHead(502);
    res.end('Bad Gateway');
  });
});

server.listen(8080);
console.log('Relay running');