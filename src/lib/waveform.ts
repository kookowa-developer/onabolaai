// Deterministic pseudo-waveform generator using only integer arithmetic so
// server- and client-rendered output is always bit-identical (Math.sin/cos
// can differ by a ULP between Node and browser engines, causing hydration
// mismatches).
export function waveformPattern(count: number, seed = 1): number[] {
  const heights: number[] = [];
  let x = seed % 233280 || 1;
  for (let i = 0; i < count; i++) {
    x = (x * 9301 + 49297) % 233280;
    const rnd = x / 233280;
    heights.push(Math.round(15 + rnd * 85));
  }
  return heights;
}

export function seedFromString(value: string): number {
  let hash = 7;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) % 233280;
  }
  return hash || 1;
}
