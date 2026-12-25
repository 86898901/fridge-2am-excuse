const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

test('entry has one nonempty line under 15 words and a final newline', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'fridge-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const outputDir = join(temp, 'output');
  execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: outputDir },
  });

  const entry = readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  assert.ok(entry.endsWith('\n'));
  const line = entry.slice(0, -1);
  assert.doesNotMatch(line, /[\r\n\u2028\u2029]/);
  assert.match(line, /\S/);
  assert.ok(line.trim().split(/\s+/).length < 15);
});
