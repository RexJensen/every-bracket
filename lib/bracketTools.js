// Feistel network for 63-bit space (2^63 possible brackets)
// Uses cycle-walking on a 64-bit (32+32) Feistel to get a bijection on 63 bits

const MAX_BRACKET = 2n ** 63n;

const ROUND_CONSTANTS = [
  BigInt("0x47f5417d6b82b5d1"),
  BigInt("0x90a7c5fe8c345af2"),
  BigInt("0xd8796c3b2a1e4f8d"),
  BigInt("0x6f4a3c8e7d5b9102"),
  BigInt("0xb3f8c7d6e5a49201"),
  BigInt("0x2d9e8b7c6f5a3d4e"),
  BigInt("0xa1b2c3d4e5f6789a"),
  BigInt("0x123456789abcdef0"),
];

const MASK_32 = (1n << 32n) - 1n;
const ROUNDS_USED = 4;

function feistelRound(block, round) {
  let mixed = block & MASK_32;
  mixed ^= ROUND_CONSTANTS[round] & MASK_32;
  mixed = ((mixed << 7n) | (mixed >> 25n)) & MASK_32;
  mixed = (mixed * BigInt("0x6c8e944d")) & MASK_32;
  mixed = ((mixed << 13n) | (mixed >> 19n)) & MASK_32;
  return mixed;
}

// 64-bit Feistel (32+32), forward
function feistel64Forward(value) {
  let left = (value >> 32n) & MASK_32;
  let right = value & MASK_32;

  for (let round = 0; round < ROUNDS_USED; round++) {
    const mixed = feistelRound(right, round);
    const newRight = left ^ (mixed & MASK_32);
    left = right;
    right = newRight;
  }

  return (left << 32n) | right;
}

// 64-bit Feistel (32+32), reverse
function feistel64Reverse(value) {
  let left = (value >> 32n) & MASK_32;
  let right = value & MASK_32;

  for (let round = ROUNDS_USED - 1; round >= 0; round--) {
    const prevRight = left;
    const mixed = feistelRound(prevRight, round);
    const prevLeft = right ^ (mixed & MASK_32);
    left = prevLeft;
    right = prevRight;
  }

  return (left << 32n) | right;
}

// Cycle-walking: apply 64-bit Feistel until result < 2^63
// This gives a bijection on the 63-bit space
export function indexToBracket(index) {
  if (index < 0n || index >= MAX_BRACKET) {
    throw new Error("Index out of range - must be in [0, 2^63)");
  }

  let value = index;
  do {
    value = feistel64Forward(value);
  } while (value >= MAX_BRACKET);

  return value;
}

export function bracketToIndex(encrypted) {
  if (encrypted < 0n || encrypted >= MAX_BRACKET) {
    throw new Error("Encrypted value out of range");
  }

  let value = encrypted;
  do {
    value = feistel64Reverse(value);
  } while (value >= MAX_BRACKET);

  return value;
}

// Format a bracket index as a padded decimal string
export function formatBracketIndex(index) {
  return index.toString().padStart(19, "0");
}
