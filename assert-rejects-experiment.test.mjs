import test from 'node:test';
import assert from 'node:assert/strict';

test('should reject', async () => {
  await assert.rejects(
    Promise.resolve(42),
    /Something went wrong/
  );
});
