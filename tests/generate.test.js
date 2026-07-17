import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { generatePassword } from "../src/generate.js";

describe("generatePassword", () => {
  it("respects length", () => {
    assert.equal(generatePassword({ length: 12 }).length, 12);
  });

  it("includes symbol when requested", () => {
    const p = generatePassword({ length: 32, symbols: true });
    assert.match(p, /[!@#$%^&*()\-_=+\[\]{};:,.<>?]/);
  });

  it("can disable upper", () => {
    const p = generatePassword({ length: 40, upper: false, symbols: false });
    assert.equal(p, p.toLowerCase());
  });

  it("produces varied output", () => {
    const a = generatePassword({ length: 20 });
    const b = generatePassword({ length: 20 });
    assert.notEqual(a, b);
  });
});
