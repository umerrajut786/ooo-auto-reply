import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected =
  "Out of office until Monday. If it's urgent, contact my manager: she approved this leave in writing, so she has legally adopted your problem.";
test('writes the exact entry within 200 characters, deterministically', () => {
  const outs = [0, 1].map(() => {
    const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
    const run = spawnSync(process.execPath, [join(root, 'main.ts')], {
      env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
      encoding: 'utf8',
    });
    assert.equal(run.status, 0, run.stderr);
    return readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  });
  assert.equal(outs[0], expected + '\n');
  assert.equal(outs[1], outs[0]);
  assert.ok(expected.length <= 200, `${expected.length} chars`);
  assert.equal(expected.length, 140);
  assert.ok(!expected.includes('\n'));
  for (const cue of ['Out of office until Monday', 'contact my manager', 'in writing', 'legally adopted your problem']) {
    assert.ok(expected.includes(cue), cue);
  }
});
