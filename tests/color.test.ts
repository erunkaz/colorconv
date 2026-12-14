import test from 'node:test';
import assert from 'node:assert/strict';
import { convert, formatHsl, formatRgb, parseHex, rgbToHsl } from '../src/color.ts';

test('parses short hex with and without hash', () => {
  assert.deepEqual(parseHex('3366ff'), { r: 51, g: 102, b: 255 });
  assert.deepEqual(parseHex('#abc'), { r: 170, g: 187, b: 204 });
});

test('rejects malformed hex', () => {
  assert.throws(() => parseHex('12345'), /invalid hex color/);
  assert.throws(() => parseHex('#ggg'), /invalid hex color/);
});

test('converts blue hex to hsl', () => {
  assert.deepEqual(rgbToHsl({ r: 51, g: 102, b: 255 }), { h: 225, s: 100, l: 60 });
});

test('converts grayscale to zero saturation', () => {
  assert.deepEqual(rgbToHsl({ r: 128, g: 128, b: 128 }), { h: 0, s: 0, l: 50 });
});

test('formats rgb and hsl strings', () => {
  assert.equal(formatRgb({ r: 51, g: 102, b: 255 }), 'rgb(51, 102, 255)');
  assert.equal(formatHsl({ h: 225, s: 100, l: 60 }), 'hsl(225, 100%, 60%)');
});

test('convert targets hsl by default', () => {
  assert.equal(convert('3366ff', 'hsl'), 'hsl(225, 100%, 60%)');
  assert.equal(convert('#abc', 'rgb'), 'rgb(170, 187, 204)');
});
