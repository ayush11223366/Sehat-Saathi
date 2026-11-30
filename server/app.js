import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createRecommendationHandler } from './recommendation.js';

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };

export function createApp({ distDirectory, apiKey, apiUrl, fetchImpl }) {
  const recommend = createRecommendationHandler({ apiKey, apiUrl, fetchImpl });
  return (req, res) => recommend(req, res, async () => {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end('Method not allowed');
    }
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { res.writeHead(400); return res.end('Bad request'); }
    if (pathname === '/doctor') {
      res.writeHead(302, { Location: '/doctor/' });
      return res.end();
    }
    if (pathname.endsWith('/')) pathname += 'index.html';
    const root = path.resolve(distDirectory);
    const target = path.resolve(root, '.' + pathname);
    // Only built public assets are served. Never serve the source directory or .env.
    if (!target.startsWith(root + path.sep) || pathname.split('/').some(part => part.startsWith('.'))) {
      res.writeHead(404); return res.end('Not found');
    }
    try {
      const body = await readFile(target);
      res.writeHead(200, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream' });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch {
      res.writeHead(404); res.end('Not found');
    }
  });
}
