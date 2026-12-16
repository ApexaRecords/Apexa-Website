// Turns a path inside the R2 media bucket into a full URL.
//   mediaUrl('audio/example-release/track-01.mp3')
//   -> https://media.example.com/audio/example-release/track-01.mp3
import { PUBLIC_MEDIA_BASE_URL } from 'astro:env/client';

export function mediaUrl(path: string): string {
  if (!PUBLIC_MEDIA_BASE_URL) {
    throw new Error(
      `PUBLIC_MEDIA_BASE_URL is not set, so "${path}" has no URL. ` +
        'Add it to .env locally, or as a build variable in Cloudflare.',
    );
  }
  const base = PUBLIC_MEDIA_BASE_URL.replace(/\/+$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}
