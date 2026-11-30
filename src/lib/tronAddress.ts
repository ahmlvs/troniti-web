// A TRON address, checked for real: base58check — 25 bytes, the 0x41 mainnet prefix, and the last 4 bytes
// equal to the first 4 of SHA-256(SHA-256(the first 21)). A string that merely looks like "T + 33 chars"
// fails here when a character is mistyped. Async: the browser's SubtleCrypto does the hashing.
const ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

function base58Decode(s: string): Uint8Array | null {
  let n = 0n;
  for (const c of s) {
    const i = ALPHABET.indexOf(c);
    if (i < 0) return null;
    n = n * 58n + BigInt(i);
  }
  const bytes: number[] = [];
  while (n > 0n) {
    bytes.unshift(Number(n % 256n));
    n /= 256n;
  }
  for (const c of s) {
    if (c !== "1") break;
    bytes.unshift(0);
  }
  return new Uint8Array(bytes);
}

export async function isTronAddress(value: string): Promise<boolean> {
  if (!/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(value)) return false;
  const raw = base58Decode(value);
  if (!raw || raw.length !== 25 || raw[0] !== 0x41) return false;
  const body = raw.slice(0, 21);
  const once = new Uint8Array(await crypto.subtle.digest("SHA-256", body));
  const twice = new Uint8Array(await crypto.subtle.digest("SHA-256", once));
  return raw.slice(21).every((b, i) => b === twice[i]);
}

/** What the user pasted, as an address: no spaces, no line breaks. */
export const cleanAddress = (value: string) => value.replace(/\s+/g, "");
