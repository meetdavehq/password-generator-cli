import crypto from "node:crypto";

const SETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?",
};

/**
 * Cryptographically secure password generator.
 * @param {{
 *   length?: number,
 *   lower?: boolean,
 *   upper?: boolean,
 *   digits?: boolean,
 *   symbols?: boolean,
 *   excludeAmbiguous?: boolean,
 * }} [opts]
 */
export function generatePassword(opts = {}) {
  const length = opts.length ?? 16;
  if (length < 4 || length > 256) {
    throw new Error("length must be between 4 and 256");
  }

  let alphabet = "";
  const use = {
    lower: opts.lower !== false,
    upper: opts.upper !== false,
    digits: opts.digits !== false,
    symbols: opts.symbols === true,
  };

  /** @type {string[]} */
  const requiredPools = [];
  for (const [key, on] of Object.entries(use)) {
    if (!on) continue;
    let chars = SETS[/** @type {keyof typeof SETS} */ (key)];
    if (opts.excludeAmbiguous) {
      chars = chars.replace(/[0OIl1]/g, "");
    }
    if (chars) {
      alphabet += chars;
      requiredPools.push(chars);
    }
  }

  if (!alphabet) {
    throw new Error("At least one character set must be enabled");
  }

  // Ensure at least one char from each selected pool
  /** @type {string[]} */
  const chars = [];
  for (const pool of requiredPools) {
    chars.push(pool[secureIndex(pool.length)]);
  }
  while (chars.length < length) {
    chars.push(alphabet[secureIndex(alphabet.length)]);
  }

  // Fisher–Yates shuffle with CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join("");
}

/** @param {number} max exclusive */
function secureIndex(max) {
  // reject sampling to avoid modulo bias
  const limit = 0x100000000 - (0x100000000 % max);
  let x;
  do {
    x = crypto.randomBytes(4).readUInt32BE(0);
  } while (x >= limit);
  return x % max;
}

/**
 * Rough entropy bits estimate: length * log2(alphabetSize)
 * @param {number} length
 * @param {number} alphabetSize
 */
export function estimateEntropyBits(length, alphabetSize) {
  if (alphabetSize <= 1) return 0;
  return Math.round(length * Math.log2(alphabetSize) * 10) / 10;
}
