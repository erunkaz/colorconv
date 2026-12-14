# colorconv

Hex to RGB/HSL without a browser or a dependency tree. Built for shell scripts, log tooling, and quick checks.

## behavior

- reads `#rgb`, `#rrggbb`, with or without the leading hash
- prints HSL by default; pass `--to rgb` for channel values
- `--json` emits `{ h, s, l }` or `{ r, g, b }` for scripts
- exits 2 on malformed colors or unsupported targets
- treats uppercase hex as equivalent to lowercase

## usage

```sh
colorconv 3366ff --to hsl
# hsl(225, 100%, 60%)

colorconv "#abc" --to rgb
# rgb(170, 187, 204)

colorconv 3366ff --json
# {"h":225,"s":100,"l":60}
```

## notes

- only 3- and 6-digit hex is supported
- named colors and CMYK are out of scope
- rounding is to the nearest integer degree or percent
- no config files, no network calls, no runtime dependencies

## tests

```sh
npm test
```
