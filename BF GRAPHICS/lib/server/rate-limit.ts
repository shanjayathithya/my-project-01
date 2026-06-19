const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 6;

type Entry = {
  count: number;
  timestamp: number;
};

const bucket = new Map<string, Entry>();

export function checkRateLimit(key: string) {
  const now = Date.now();
  const existing = bucket.get(key);

  if (!existing || now - existing.timestamp > WINDOW_MS) {
    bucket.set(key, { count: 1, timestamp: now });
    return true;
  }

  if (existing.count >= MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  bucket.set(key, existing);
  return true;
}
