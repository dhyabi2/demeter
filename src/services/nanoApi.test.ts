import { describe, expect, it } from "vitest";
import { isValidNanoAddress } from "./nanoApi";

describe("Nano address validation", () => {
  const genesis =
    "nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3";

  it("accepts the genesis account and its legacy xrb_ prefix", () => {
    expect(isValidNanoAddress(genesis)).toBe(true);
    expect(isValidNanoAddress(genesis.replace("nano_", "xrb_"))).toBe(true);
  });

  it("rejects an address with a changed checksum character", () => {
    expect(isValidNanoAddress(`${genesis.slice(0, -1)}4`)).toBe(false);
  });

  it("rejects malformed addresses", () => {
    expect(isValidNanoAddress("nano_")).toBe(false);
    expect(isValidNanoAddress("0x0000000000000000000000000000000000000000")).toBe(false);
  });
});
