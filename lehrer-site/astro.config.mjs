import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://lehrer.fr-makler.de",
  integrations: [sitemap({ filter: (page) => !page.includes("/danke") })],
  vite: {
    plugins: [tailwindcss()],
  },
});
