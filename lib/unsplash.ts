/**
 * Builds an Unsplash CDN image URL for a given photo ID.
 * All photos are sourced from Unsplash's free tier (unsplash.com/license):
 * free for commercial use, no attribution required.
 *
 * @param id   The Unsplash photo ID (the "photo-..." segment of the URL)
 * @param w    Target width in pixels (Unsplash serves an appropriately sized image)
 * @param q    JPEG quality (1-100)
 */
export function unsplash(id: string, w: number = 1200, q: number = 80): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}
