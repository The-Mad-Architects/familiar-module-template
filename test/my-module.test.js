import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { manifest } from '../manifest.js';
import * as myModule from '../my-module.js';

describe('My Module', () => {
  test('manifest has required fields', () => {
    assert.ok(manifest.id);
    assert.ok(manifest.name);
    assert.ok(manifest.revision);
    assert.ok(manifest.version);
    assert.ok(Array.isArray(manifest.provides));
    assert.ok(Array.isArray(manifest.requires));
  });

  test('manifest follows Connection Standard v1', () => {
    assert.equal(manifest.revision, 'v1');
  });

  test('exports lifecycle functions', () => {
    assert.equal(typeof myModule.start, 'function');
    assert.equal(typeof myModule.stop, 'function');
    assert.equal(typeof myModule.health, 'function');
  });

  test('health returns expected shape', () => {
    const h = myModule.health();
    assert.ok('ok' in h);
    assert.ok('detail' in h);
  });

  test('start accepts deps without error', () => {
    // Mock deps
    const deps = {
      log: { info: () => {}, warn: () => {}, error: () => {} },
      get: (cap) => {
        if (cap === 'brain.db') return { fake: true };
        return null;
      },
    };
    assert.doesNotThrow(() => myModule.start(deps));
  });

  test('stop runs cleanly', () => {
    assert.doesNotThrow(() => myModule.stop());
  });

  test('doSomething returns result', () => {
    // Re-start for this test
    const deps = {
      log: { info: () => {} },
      get: () => null,
    };
    myModule.start(deps);
    const result = myModule.doSomething('hello');
    assert.equal(result.result, 'done');
    assert.equal(result.input, 'hello');
    myModule.stop();
  });
});
