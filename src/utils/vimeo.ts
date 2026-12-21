/**
 * Pure utilities for formatting and validating Vimeo embed URLs
 * tailored to each project's editorial accent color.
 */

export interface VimeoEmbedOptions {
  hash?: string;
  accentHex?: string;
  autoplay?: boolean;
}

/**
 * Strips leading '#' and validates a 6-digit hex color for Vimeo's player tint parameter.
 */
export function normalizeVimeoColor(hex?: string): string | null {
  if (!hex) return null;
  const cleaned = hex.trim().replace(/^#/, '');
  return /^[0-9a-fA-F]{6}$/.test(cleaned) ? cleaned.toLowerCase() : null;
}

/**
 * Extracts a numeric Vimeo video ID from standard Vimeo or player URLs.
 */
export function extractVimeoId(input: string): string | null {
  const trimmed = input.trim();
  if (/^\d+$/.test(trimmed)) {
    return trimmed;
  }
  const match = trimmed.match(/vimeo\.com\/(?:video\/|manage\/videos\/)?(\d+)/i);
  return match ? match[1] : null;
}

/**
 * Builds a clean, clutter-free Vimeo iframe embed URL with optional accent color tinting.
 */
export function buildVimeoEmbedUrl(
  vimeoId: string,
  options: VimeoEmbedOptions = {}
): string {
  const cleanId = extractVimeoId(vimeoId) ?? vimeoId.trim();
  const params = new URLSearchParams({
    badge: '0',
    autopause: '0',
    title: '0',
    byline: '0',
    portrait: '0',
    dnt: '1',
  });

  if (options.hash) {
    params.set('h', options.hash.trim());
  }

  const normalizedColor = normalizeVimeoColor(options.accentHex);
  if (normalizedColor) {
    params.set('color', normalizedColor);
  }

  if (options.autoplay) {
    params.set('autoplay', '1');
  }

  return `https://player.vimeo.com/video/${cleanId}?${params.toString()}`;
}
