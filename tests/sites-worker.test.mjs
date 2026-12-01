import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';

import worker from '../worker/index.js';

const root = resolve(import.meta.dirname, '..');

function assetEnvironment(routes) {
  const requests = [];

  return {
    requests,
    env: {
      ASSETS: {
        async fetch(request) {
          const url = new URL(request.url);
          const key = `${request.method} ${url.pathname}`;
          requests.push(key);
          return routes.get(key) ?? new Response('Not found', { status: 404 });
        },
      },
    },
  };
}

test('passes existing assets through with review-safe headers', async () => {
  const { env, requests } = assetEnvironment(
    new Map([
      [
        'GET /assets/app.js',
        new Response('console.log("ready")', {
          headers: { 'Content-Type': 'text/javascript' },
        }),
      ],
    ]),
  );

  const response = await worker.fetch(
    new Request('https://example.test/assets/app.js', {
      headers: { Accept: 'text/javascript' },
    }),
    env,
  );

  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'console.log("ready")');
  assert.deepEqual(requests, ['GET /assets/app.js']);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.equal(response.headers.get('permissions-policy'), 'camera=(), microphone=(), geolocation=()');
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
});

test('repairs octet-stream MIME types for successful Sites assets', async () => {
  const cases = [
    ['/assets/private-salon-hero.webp', 'image/webp'],
    ['/og-cover.jpg', 'image/jpeg'],
    ['/favicon.svg', 'image/svg+xml'],
    ['/assets/newsreader.woff2', 'font/woff2'],
    ['/assets/app.css', 'text/css; charset=utf-8'],
    ['/assets/app.js', 'text/javascript; charset=utf-8'],
  ];

  for (const [pathname, expectedType] of cases) {
    const { env } = assetEnvironment(
      new Map([
        [
          `GET ${pathname}`,
          new Response(new Uint8Array([1, 2, 3]), {
            headers: { 'Content-Type': 'application/octet-stream' },
          }),
        ],
      ]),
    );

    const response = await worker.fetch(new Request(`https://example.test${pathname}`), env);

    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), expectedType);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  }
});

test('preserves unknown successful content types and does not type failed assets', async () => {
  const successHarness = assetEnvironment(
    new Map([
      ['GET /download.bin', new Response('file', { headers: { 'Content-Type': 'application/custom' } })],
    ]),
  );
  const missingHarness = assetEnvironment(
    new Map([
      ['GET /missing.webp', new Response('missing', { status: 404 })],
    ]),
  );

  const success = await worker.fetch(new Request('https://example.test/download.bin'), successHarness.env);
  const missing = await worker.fetch(new Request('https://example.test/missing.webp'), missingHarness.env);

  assert.equal(success.headers.get('content-type'), 'application/custom');
  assert.notEqual(missing.headers.get('content-type'), 'image/webp');
});

test('serves the SPA shell for missing GET and HEAD HTML navigations', async () => {
  for (const method of ['GET', 'HEAD']) {
    const { env, requests } = assetEnvironment(
      new Map([
        [method + ' /index.html', new Response('<main>Ozarha</main>', { headers: { 'Content-Type': 'text/html' } })],
      ]),
    );

    const response = await worker.fetch(
      new Request('https://example.test/services', {
        method,
        headers: { Accept: 'text/html,application/xhtml+xml' },
      }),
      env,
    );

    assert.equal(response.status, 200);
    assert.deepEqual(requests, [`${method} /services`, `${method} /index.html`]);
  }
});

test('does not turn API, write, or non-HTML misses into SPA responses', async () => {
  const requests = [
    new Request('https://example.test/api/appointments', { headers: { Accept: 'text/html' } }),
    new Request('https://example.test/services', { method: 'POST', headers: { Accept: 'text/html' } }),
    new Request('https://example.test/assets/missing.js', { headers: { Accept: 'text/javascript' } }),
  ];

  for (const request of requests) {
    const harness = assetEnvironment(new Map());
    const response = await worker.fetch(request, harness.env);

    assert.equal(response.status, 404);
    assert.equal(harness.requests.length, 1);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
  }
});

test('preserves the review robots policy', async () => {
  const { env } = assetEnvironment(
    new Map([
      ['GET /robots.txt', new Response('User-agent: *\nDisallow: /\n')],
    ]),
  );

  const response = await worker.fetch(new Request('https://example.test/robots.txt'), env);

  assert.match(await response.text(), /Disallow: \/$/m);
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
});

test('build emits the Sites Worker, client app, metadata, and review assets', async () => {
  const requiredFiles = [
    'dist/server/index.js',
    'dist/client/index.html',
    'dist/client/robots.txt',
    'dist/client/og-cover.jpg',
    'dist/.openai/hosting.json',
  ];

  await Promise.all(requiredFiles.map((file) => stat(resolve(root, file))));

  const [hosting, html, robots] = await Promise.all([
    readFile(resolve(root, 'dist/.openai/hosting.json'), 'utf8').then(JSON.parse),
    readFile(resolve(root, 'dist/client/index.html'), 'utf8'),
    readFile(resolve(root, 'dist/client/robots.txt'), 'utf8'),
  ]);

  assert.equal(typeof hosting.project_id, 'string');
  assert.equal(hosting.d1, null);
  assert.equal(hosting.r2, null);
  assert.match(html, /<meta name="robots" content="noindex,nofollow"/);
  assert.match(robots, /Disallow: \/$/m);
});
