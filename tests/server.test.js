import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createApp } from '../server/app.js';

async function start(t, options = {}) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'sehat-test-'));
  const distDirectory = path.join(directory, 'dist');
  await mkdir(path.join(distDirectory, 'doctor'), { recursive: true });
  await writeFile(path.join(distDirectory, 'index.html'), '<h1>Patient</h1>');
  await writeFile(path.join(distDirectory, 'doctor', 'index.html'), '<h1>Provider</h1>');
  await writeFile(path.join(directory, '.env'), 'PRIVATE_KEY=must-not-be-served');
  const server = createServer(createApp({ distDirectory, ...options }));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  return `http://127.0.0.1:${server.address().port}`;
}
const post = (base, body) => fetch(base + '/api/recommend-specialist', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});

test('serves both portals and refuses environment files or directory traversal', async t => {
  const base = await start(t);
  assert.match(await (await fetch(base + '/')).text(), /Patient/);
  assert.match(await (await fetch(base + '/doctor/')).text(), /Provider/);
  for (const url of ['/.env', '/server/config.js', '/%2e%2e%2f.env', '/src/patient/App.jsx']) {
    assert.equal((await fetch(base + url)).status, 404);
  }
});

test('AI endpoint sends key upstream only and preserves browser response shape', async t => {
  let request;
  const base = await start(t, {
    apiKey: 'private-test-key', apiUrl: 'https://provider.example/model',
    fetchImpl: async (url, options) => {
      request = { url, options };
      return Response.json({ candidates: [{ content: { parts: [{ text: 'Cardiologist' }] } }], internal: 'omit' });
    },
  });
  const response = await post(base, { symptom: 'Example symptom' });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.candidates[0].content.parts[0].text, 'Cardiologist');
  assert.equal(body.internal, undefined);
  assert.equal(JSON.stringify(body).includes('private-test-key'), false);
  assert.equal(request.url, 'https://provider.example/model');
  assert.equal(request.options.headers['x-goog-api-key'], 'private-test-key');
  assert.match(JSON.parse(request.options.body).contents[0].parts[0].text, /Example symptom/);
});

test('rejects invalid methods, malformed inputs and oversized requests before calling provider', async t => {
  const base = await start(t, { apiKey: 'key', apiUrl: 'https://provider.example', fetchImpl: () => { throw Error('must not be called'); } });
  assert.equal((await fetch(base + '/api/recommend-specialist')).status, 405);
  for (const body of [null, {}, { symptom: '' }, { symptom: 1 }, { symptom: 'x'.repeat(2001) }]) {
    assert.equal((await post(base, body)).status, 400);
  }
  assert.equal((await post(base, { symptom: 'x'.repeat(9000) })).status, 413);
  const malformed = await fetch(base + '/api/recommend-specialist', { method: 'POST', body: '{' });
  assert.equal(malformed.status, 400);
});

test('missing configuration returns a clear error', async t => {
  const base = await start(t);
  assert.equal((await post(base, { symptom: 'example' })).status, 503);
});

test('provider failures are sanitized', async t => {
  for (const fetchImpl of [async () => new Response('secret provider details', { status: 401 }), async () => { throw Error('secret details'); }]) {
    const base = await start(t, { apiKey: 'key', apiUrl: 'https://provider.example', fetchImpl });
    const response = await post(base, { symptom: 'example' });
    assert.equal(response.status, 502);
    assert.equal((await response.text()).includes('secret'), false);
  }
});
