import { createHash } from 'node:crypto';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { Plugin, Connect } from 'vite';
import { LocalConfigStorage } from '../src/state/config-storage.ts';

const revision = (raw: string) => `"${createHash('sha256').update(raw).digest('hex')}"`;
export function homeGymStorage(root = process.cwd()): Plugin {
  const file = resolve(root, 'data/home-gym.json');
  let writes = Promise.resolve();
  const middleware: Connect.NextHandleFunction = (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/home-gym') return next();
    const run = async () => {
      res.setHeader('Cache-Control', 'no-store');
      const host = req.headers.host;
      if (!host || !/^(127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/.test(host) ||
          (req.headers.origin && req.headers.origin !== `http://${host}`)) {
        res.statusCode = 403; res.end('Local same-origin requests only'); return;
      }
      const raw = await readFile(file, 'utf8');
      if (req.method === 'GET') {
        res.setHeader('Content-Type', 'application/json'); res.setHeader('ETag', revision(raw)); res.end(raw); return;
      }
      if (req.method !== 'PUT') { res.statusCode = 405; res.end(); return; }
      if (req.headers['if-match'] !== revision(raw)) { res.statusCode = 409; res.end('Layout changed; reload'); return; }
      if (!req.headers['content-type']?.startsWith('application/json')) { res.statusCode = 415; res.end(); return; }
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (Buffer.byteLength(body) > 20_000_000) { res.statusCode = 413; res.end(); return; }
      }
      try {
        const parsed = await new LocalConfigStorage({ getItem: () => body, setItem: () => {} }).read();
        if (!parsed.exerciseWorkspace) throw new Error('Workspace required');
      } catch { res.statusCode = 400; res.end('Invalid gym workspace'); return; }
      const formatted = JSON.stringify(JSON.parse(body), null, 2) + '\n';
      await writeFile(`${file}.tmp`, formatted);
      await rename(`${file}.tmp`, file);
      res.setHeader('ETag', revision(formatted)); res.statusCode = 204; res.end();
    };
    const operation = writes.then(run);
    writes = operation.catch(() => { res.statusCode = 500; res.end('Repository storage failed'); });
  };
  return { name: 'home-gym-repository-storage', configureServer(server) {
    server.watcher.unwatch(resolve(root, 'data'));
    server.middlewares.use(middleware);
  }, configurePreviewServer(server) { server.middlewares.use(middleware); } };
}
