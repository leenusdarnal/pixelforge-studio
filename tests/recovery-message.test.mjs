import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('recovery sends a plain Svelte state snapshot through postMessage', async () => {
  const page = await readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8');
  assert.match(page, /const project = \$state\.snapshot\(recovery\.project\)/);
  assert.match(page, /window\.postMessage\(\{ type: 'PIXELFORGE_RESTORE', project \}/);
  assert.doesNotMatch(page, /window\.postMessage\(\{ type: 'PIXELFORGE_RESTORE', project: recovery\.project \}/);
});
