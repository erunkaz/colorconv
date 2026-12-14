#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { convert, parseHex, rgbToHsl } from './color.ts';
import type { Target } from './color.ts';

export interface CliResult {
  code: number;
  output: string;
  error: string;
}

const USAGE = [
  'usage: colorconv <hex> [--to rgb|hsl] [--json]',
  '',
  'examples:',
  '  colorconv 3366ff --to hsl',
  "  colorconv '#abc' --to rgb",
  '  colorconv 3366ff --json',
].join('\n');

function parseTarget(raw: string | undefined): Target {
  const target = (raw ?? 'hsl').toLowerCase();
  if (target === 'rgb' || target === 'hsl') return target;
  throw new Error(`unsupported target: ${raw}`);
}

export function run(argv: string[]): CliResult {
  try {
    const parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        to: { type: 'string', short: 't', default: 'hsl' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h' },
      },
    });

    if (parsed.values.help) {
      return { code: 0, output: USAGE, error: '' };
    }

    const hex = parsed.positionals[0];
    if (!hex) {
      return { code: 2, output: '', error: `missing hex color\n${USAGE}` };
    }

    const target = parseTarget(parsed.values.to);
    const rgb = parseHex(hex);

    if (parsed.values.json) {
      const payload = target === 'rgb' ? rgb : rgbToHsl(rgb);
      return { code: 0, output: JSON.stringify(payload), error: '' };
    }

    return { code: 0, output: convert(hex, target), error: '' };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { code: 2, output: '', error: message };
  }
}

export function main(argv: string[]): number {
  const result = run(argv);
  if (result.output) console.log(result.output);
  if (result.error) console.error(result.error);
  return result.code;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
