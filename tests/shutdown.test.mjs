import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

test('a stopping server reports itself unhealthy, keeps answering, then exits', { skip: Boolean(process.env.TEST_BASE_URL) }, async () => {
  const base = 'http://127.0.0.1:18093';
  const child = spawn(process.execPath, ['server/index.ts'], {
    env: { ...process.env, PORT: '18093', NODE_ENV: 'production', DRAIN_MS: '1500' },
    stdio: 'ignore',
  });
  const exited = once(child, 'exit');
  const status = async (path) => {
    const response = await fetch(base + path, { headers: { connection: 'close' } });
    await response.text();
    return response.status;
  };
  try {
    let ready = false;
    for (let i = 0; i < 100 && !ready; i++) {
      ready = await status('/healthz').then((s) => s === 200, () => false);
      if (!ready) await new Promise((resolve) => setTimeout(resolve, 100));
    }
    assert.ok(ready, 'server never became healthy');
    child.kill('SIGTERM');
    let health = 200;
    for (let i = 0; i < 20 && health === 200; i++) health = await status('/healthz');
    assert.equal(health, 503);
    assert.equal(await status('/'), 200);
    const [code] = await exited;
    assert.equal(code, 0);
  } finally {
    child.kill('SIGKILL');
  }
});
