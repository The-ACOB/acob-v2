/**
 * Creates a short, stable, human-friendly reference for a resource.
 * Ambiguous characters (0/O and 1/I/L) are excluded.
 */
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function getResourcePaymentReference(contentId: string): string {
  let hash = 2166136261;

  for (let index = 0; index < contentId.length; index += 1) {
    hash = Math.imul(hash ^ contentId.charCodeAt(index), 16777619) >>> 0;
  }

  let value = hash;
  const code: string[] = [];

  for (let index = 0; index < 6; index += 1) {
    code.unshift(ALPHABET[value % ALPHABET.length]);
    value = Math.floor(value / ALPHABET.length);
  }

  return `ACOB-${code.slice(0, 3).join("")}-${code.slice(3).join("")}`;
}
