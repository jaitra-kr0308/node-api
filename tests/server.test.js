const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/server');

test('GET /health and /api/hello respond 200', async () => {
  const server = app.listen(0);
  try {
    const { port } = server.address();
    const healthRes = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(healthRes.status, 200);
    assert.deepEqual(await healthRes.json(), { status: 'UP' });

    const helloRes = await fetch(`http://127.0.0.1:${port}/api/hello`);
    assert.equal(helloRes.status, 200);
    const body = await helloRes.json();
    assert.ok(body.message);
  } finally {
    server.close();
  }
});
