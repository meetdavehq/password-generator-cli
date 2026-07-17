#!/usr/bin/env node
/**
 *   node bin/pwgen.js
 *   node bin/pwgen.js --length=24 --symbols --count=5
 */

import { estimateEntropyBits, generatePassword } from "../src/generate.js";

function usage() {
  console.log(`password-generator-cli — secure random passwords (crypto.randomBytes)

Usage:
  node bin/pwgen.js [--length=16] [--count=1] [--symbols] [--no-upper] [--no-digits] [--no-lower]
                    [--exclude-ambiguous] [--json]

Examples:
  node bin/pwgen.js --length=20 --symbols
  node bin/pwgen.js --count=5 --exclude-ambiguous
`);
}

function flag(name) {
  return process.argv.includes(`--${name}`);
}

function arg(name, def) {
  const h = process.argv.find((a) => a.startsWith(`--${name}=`));
  return h ? h.slice(name.length + 3) : def;
}

function main() {
  if (flag("help") || flag("h")) {
    usage();
    process.exit(0);
  }

  const length = Number(arg("length", "16"));
  const count = Math.min(50, Math.max(1, Number(arg("count", "1"))));
  const opts = {
    length,
    lower: !flag("no-lower"),
    upper: !flag("no-upper"),
    digits: !flag("no-digits"),
    symbols: flag("symbols"),
    excludeAmbiguous: flag("exclude-ambiguous"),
  };

  const passwords = [];
  for (let i = 0; i < count; i++) {
    passwords.push(generatePassword(opts));
  }

  // alphabet size estimate
  let alpha = 0;
  if (opts.lower) alpha += 26;
  if (opts.upper) alpha += 26;
  if (opts.digits) alpha += opts.excludeAmbiguous ? 8 : 10;
  if (opts.symbols) alpha += 24;
  if (opts.excludeAmbiguous && opts.lower) alpha -= 2; // l removed roughly
  if (opts.excludeAmbiguous && opts.upper) alpha -= 2;

  if (flag("json")) {
    console.log(
      JSON.stringify(
        {
          passwords,
          length,
          entropy_bits_approx: estimateEntropyBits(length, Math.max(alpha, 2)),
        },
        null,
        2
      )
    );
  } else {
    for (const p of passwords) console.log(p);
  }
}

try {
  main();
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
