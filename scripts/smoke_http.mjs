import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const PORT = 3099;
const BASE = `http://127.0.0.1:${PORT}`;

const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
  cwd: process.cwd(),
  stdio: ['ignore', 'pipe', 'pipe'],
});

async function waitForServer(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(BASE);
      if (r.status === 200) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Server failed to start within timeout');
}

try {
  await waitForServer();
  const routes = [
    '/',
    '/about',
    '/resources',
    '/gseb',
    '/school-admin',
    '/gunotsav',
    '/teachers',
    '/circulars',
    '/students',
    '/calculators',
    '/downloads',
    '/videos',
    '/contact',
    '/bookmarks',
    '/resources/p-blog-page_88',
    '/resources/p-gseb',
    '/resources/p-blog-page_98',
    '/resources/b-2025-12-income-tax-25-26',
    '/resources/b-2026-11-9-12',
    '/sitemap.xml',
    '/robots.txt',
  ];

  for (const route of routes) {
    const res = await fetch(`${BASE}${route}`);
    const body = await res.text();
    assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
    if (route === '/') {
      assert.ok(body.includes('અતુલ જાદવ'), 'Homepage missing Gujarati brand title');
    }
    if (route === '/resources/p-blog-page_88') {
      assert.ok(body.includes('ગુણોત્સવ'), 'Gunotsav detail page missing expected content');
    }
    if (route === '/sitemap.xml') {
      assert.ok(body.includes('/resources/b-2026-11-9-12'), 'Sitemap missing resource URLs');
    }
    console.log(`PASS 200 ${route} (${body.length} bytes)`);
  }

  // Check 404 behavior
  const res404 = await fetch(`${BASE}/non-existent-route-check`);
  assert.equal(res404.status, 404, `Expected 404 for unknown route, got ${res404.status}`);
  console.log('PASS 404 /non-existent-route-check');
} finally {
  server.kill();
}
