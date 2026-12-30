import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aakroshratan.github.io',
  base: '/CompBioLibrary/',
  trailingSlash: 'always',
  // Bind both IPv4 and IPv6. Astro's default binds IPv6 only, and Safari
  // refuses the connection when it resolves localhost to 127.0.0.1.
  server: { host: true },
});
