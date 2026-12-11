// Serves the site on Render (Web Service). Netlify does not use this file. No packages needed.
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.pdf': 'application/pdf', '.woff2': 'font/woff2'
};
// Project files that visitors should not download.
const PRIVATE = /^\/(\.|functions(\/|$)|node_modules(\/|$)|(server\.js|package(-lock)?\.json|yarn\.lock|firebase\.json|netlify\.toml|_headers|firestore\.rules|storage\.rules|README-DEPLOY\.md)$)/i;

// Same headers as Netlify: read them from _headers so there is one place to edit.
const RULES = [];
for (const line of fs.readFileSync(path.join(ROOT, '_headers'), 'utf8').split(/\r?\n/)) {
  if (line.startsWith('/')) RULES.push({ route: line.trim(), headers: [] });
  else if (line.includes(':') && RULES.length) {
    const i = line.indexOf(':');
    RULES[RULES.length - 1].headers.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
  }
}
const matches = (route, url) => route.endsWith('*') ? url.startsWith(route.slice(0, -1)) : url === route;

function send(res, code, text) {
  res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(text);
}

http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  let url;
  try { url = path.posix.normalize(decodeURIComponent(req.url.split('?')[0])); } catch (e) { return send(res, 400, 'Bad request'); }
  if (url.includes('\0') || url.includes('\\')) return send(res, 400, 'Bad request');
  if (PRIVATE.test(url) || url.includes('/.')) return send(res, 404, 'Not found');
  if (url.endsWith('/')) url += 'index.html';
  let file = path.join(ROOT, url);
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      if (path.extname(url)) return send(res, 404, 'Not found');
      url = '/index.html';
      file = path.join(ROOT, url);
      try { st = fs.statSync(file); } catch (e) { return send(res, 404, 'Not found'); }
    }
    for (const r of RULES) if (matches(r.route, url)) for (const [k, v] of r.headers) res.setHeader(k, v);
    res.setHeader('Content-Type', TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream');
    res.setHeader('Accept-Ranges', 'bytes');
    let start = 0, end = st.size - 1, code = 200;
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ''); // video seeking
    if (m && (m[1] || m[2])) {
      if (m[1]) { start = Number(m[1]); if (m[2]) end = Math.min(Number(m[2]), end); }
      else start = Math.max(st.size - Number(m[2]), 0);
      if (start > end) { res.setHeader('Content-Range', `bytes */${st.size}`); return send(res, 416, 'Range not satisfiable'); }
      code = 206;
      res.setHeader('Content-Range', `bytes ${start}-${end}/${st.size}`);
    }
    res.writeHead(code, { 'Content-Length': Math.max(end - start + 1, 0) });
    if (req.method === 'HEAD' || !st.size) return res.end();
    fs.createReadStream(file, { start, end }).on('error', () => res.destroy()).pipe(res);
  });
}).listen(PORT, '0.0.0.0', () => console.log('RKWF Hub running on port ' + PORT));
