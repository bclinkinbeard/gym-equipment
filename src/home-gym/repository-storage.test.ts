import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { homeGymStorage } from '../../server/home-gym-storage.ts';
import { RepositoryStorage } from './repository-storage.ts';
import { createHomeGym } from './config.ts';
import { createExerciseWorkspace } from './exercise-setups.ts';

const fixture = () => JSON.stringify({ version: 2, configs: [], activeId: null, draft: null,
  exerciseWorkspace: createExerciseWorkspace({ doc: createHomeGym() }) });

test('repo saves survive reopening; stale tabs, invalid data and foreign origins cannot overwrite', async () => {
  const root = await mkdtemp(join(tmpdir(), 'gym-storage-'));
  await mkdir(join(root, 'data'));
  const original = fixture();
  await writeFile(join(root, 'data/home-gym.json'), original);
  let handler: any;
  const plugin = homeGymStorage(root);
  (plugin.configureServer as Function)({ watcher: { unwatch() {} }, middlewares: { use(fn: any) { handler = fn; } } });
  const server = createServer((req, res) => handler(req, res, () => res.end()));
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  const request: typeof fetch = (path, options) => fetch(url + path, options);
  try {
    const a = new RepositoryStorage(request), b = new RepositoryStorage(request);
    const data = await a.read(); await b.read();
    data.exerciseWorkspace!.normal.doc.room!.height = 2801;
    await a.write(data);
    assert.equal((await new RepositoryStorage(request).read()).exerciseWorkspace!.normal.doc.room!.height, 2801);
    await assert.rejects(b.write(data), /another tab/);
    const response = await request('/api/home-gym');
    const headers = { 'Content-Type': 'application/json', 'If-Match': response.headers.get('ETag')! };
    assert.equal((await request('/api/home-gym', { method: 'PUT', headers, body: '{}' })).status, 400);
    assert.equal((await request('/api/home-gym', { method: 'PUT', headers: { ...headers, Origin: 'https://example.com' }, body: original })).status, 403);
    assert.equal(JSON.parse(await readFile(join(root, 'data/home-gym.json'), 'utf8')).exerciseWorkspace.normal.doc.room.height, 2801);
  } finally {
    await new Promise<void>(resolve => server.close(() => resolve()));
    await rm(root, { recursive: true });
  }
});

test('default transport invokes fetch with the browser global receiver', async () => {
  const previous = globalThis.fetch;
  const raw = fixture();
  globalThis.fetch = async function () {
    assert.equal(this, globalThis, 'browser fetch rejects an adapter instance as its receiver');
    return new Response(raw, { headers: { ETag: '"test"' } });
  };
  try { await new RepositoryStorage().read(); }
  finally { globalThis.fetch = previous; }
});
