// @ts-check
import { defineConfig, envField } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  env: {
    // Typed environment variables. Astro validates these at build time.
    schema: {
      // Base URL of the R2 bucket that serves audio and video (no trailing slash).
      // Set it in .env locally and as a build variable in Cloudflare.
      PUBLIC_MEDIA_BASE_URL: envField.string({
        context: 'client',
        access: 'public',
        url: true,
        optional: true,
      }),
    },
  },
});
