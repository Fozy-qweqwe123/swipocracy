export function nextRandom(prngState: number): { value: number; nextState: number } {
  let t = (prngState + 0x6d2b79f5) | 0;
  const nextState = t;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { value, nextState };
}

export function pickWeighted<T>(
  items: { item: T; weight: number }[],
  prngState: number
): { item: T | null; nextState: number } {
  const valid = items.filter((entry) => entry.weight > 0);
  if (valid.length === 0) return { item: null, nextState: prngState };
  const total = valid.reduce((sum, entry) => sum + entry.weight, 0);
  const { value, nextState } = nextRandom(prngState);
  let cursor = value * total;
  for (const entry of valid) {
    cursor -= entry.weight;
    if (cursor <= 0) {
      return { item: entry.item, nextState };
    }
  }
  return { item: valid[valid.length - 1].item, nextState };
}
