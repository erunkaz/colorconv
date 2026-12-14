import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../src/cli.ts';

test('run prints hsl for a hex color', () => {
  assert.deepEqual(run(['3366ff', '--to', 'hsl']), {
    code: 0,
    output: 'hsl(225, 100%, 60%)',
    error: '',
  });
});

test('run prints rgb when requested', () => {
  assert.equal(run(['#abc', '--to', 'rgb']).output, 'rgb(170, 187, 204)');
});

test('run emits json payload', () => {
  const result = run(['3366ff', '--json']);
  assert.equal(result.code, 0);
  assert.deepEqual(JSON.parse(result.output), { h: 225, s: 100, l: 60 });
});

test('run reports unsupported targets', () => {
  const result = run(['3366ff', '--to', 'cmyk']);
  assert.equal(result.code, 2);
  assert.match(result.error, /unsupported target/);
});

test('run reports missing input', () => {
  const result = run([]);
  assert.equal(result.code, 2);
  assert.match(result.error, /missing hex color/);
});
