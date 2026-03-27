import crypto from 'crypto-js';

/**
 * Generate a SHA-256 hash of the text for duplicate detection
 * @param text - The text to hash
 * @returns A hex string hash of the text
 */
export function generateTextHash(text: string): string {
  // Normalize the text: trim, lowercase, remove extra whitespace
  const normalizedText = text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
  
  // Generate SHA-256 hash
  return crypto.SHA256(normalizedText).toString();
}

/**
 * Generate a unique title from a base title
 * @param baseTitle - The original title
 * @param suffix - Optional suffix to append
 * @returns A potentially modified unique title
 */
export function generateUniqueTitle(baseTitle: string, suffix?: number): string {
  if (suffix) {
    return `${baseTitle} (${suffix})`;
  }
  return baseTitle;
}
