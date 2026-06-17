#!/usr/bin/env node
// laravel-mix 6.0.49's BuildOutputPlugin requires `webpack/lib/SizeFormatHelpers`,
// which webpack removed in 5.94+. Replace that internal-module require with an
// inline implementation of `formatSize` so the build runs against newer webpack.
const fs = require('fs');
const path = require('path');

const target = path.join(
  __dirname,
  '..',
  'node_modules',
  'laravel-mix',
  'src',
  'webpackPlugins',
  'BuildOutputPlugin.js'
);

const FROM = "const { formatSize } = require('webpack/lib/SizeFormatHelpers');";
const TO = [
  '// patched: webpack/lib/SizeFormatHelpers was removed in webpack 5.94+',
  'const formatSize = (size) => {',
  '    if (Object.is(NaN, size)) return "unknown size";',
  '    if (size <= 0) return "0 bytes";',
  '    const abbr = ["bytes", "KiB", "MiB", "GiB"];',
  '    const i = Math.floor(Math.log(size) / Math.log(1024));',
  '    return `${+(size / Math.pow(1024, i)).toPrecision(3)} ${abbr[i]}`;',
  '};',
].join('\n');

try {
  if (!fs.existsSync(target)) {
    return;
  }
  let src = fs.readFileSync(target, 'utf8');
  if (src.includes('patched: webpack/lib/SizeFormatHelpers')) {
    return; // already patched
  }
  if (!src.includes(FROM)) {
    return;
  }
  src = src.replace(FROM, TO);
  fs.writeFileSync(target, src);
  console.log('Patched:', path.relative(process.cwd(), target));
} catch (e) {
  console.warn('patch-laravel-mix-size: skipped (' + e.message + ')');
}
