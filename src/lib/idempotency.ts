/**
 * Idempotency Utility for Growora Client
 * Provides RFC 4122 UUID v4 generation and client-side in-flight request deduplication.
 */

/**
 * Generate a cryptographically secure UUID v4 string for Idempotency-Key headers.
 */
export function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  // Fallback for older environments
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// In-flight promise tracker to deduplicate simultaneous rapid clicks on the frontend
const inFlightRequests = new Map<string, Promise<any>>();

/**
 * Deduplicates in-flight async operations that share the same idempotency key.
 * If a request with the given key is already in-flight, returns the existing active promise.
 */
export function deduplicateInFlight<T>(
  key: string,
  execute: () => Promise<T>,
): Promise<T> {
  const existing = inFlightRequests.get(key);
  if (existing) {
    return existing as Promise<T>;
  }

  const promise = execute().finally(() => {
    inFlightRequests.delete(key);
  });

  inFlightRequests.set(key, promise);
  return promise;
}
