import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';

const root = resolve('out');
const port = Number(process.env.PORT ?? 4173);
const files = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8'
};
async function existing(candidate) {
  try { return (await stat(candidate)).isFile(); } catch { return false; }
}
await stat(resolve(root, 'index.html'));
createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const target = resolve(root, '.' + pathname);
    if (target !== root && !target.startsWith(root + sep)) {
      response.writeHead(400).end();
      return;
    }
    let file = await existing(target) ? target : resolve(target, 'index.html');
    let status = 200;
    if (!(await existing(file))) {
      const locale = pathname.split('/')[1];
      file = ['az', 'ru', 'en'].includes(locale) ? resolve(root, locale, '404', 'index.html') : resolve(root, '404.html');
      status = 404;
    }
    response.writeHead(status, {
      'Content-Type': files[extname(file)] ?? 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff'
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).on('error', () => response.end()).pipe(response);
  } catch {
    response.writeHead(400).end();
  }
}).listen(port, '127.0.0.1', () => process.stdout.write(`AZURA Estates preview at http://127.0.0.1:${port}\n`));
