https://aliceblue-kudu-967560.hostingersite.com/
1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

### Homepage SEO

Open **Superadmin → SEO** to publish homepage metadata and index settings. The Express server serves the metadata in the initial HTML and generates `/robots.txt` and `/sitemap.xml`. For production, run `npm run build` and serve the app with `NODE_ENV=production` and `npm start`.

The initial canonical URL comes from `APP_URL`, falling back to the current Hostinger site. Set it to the live site's origin before submitting the sitemap. Saved settings live in `~/.leadsarrow/seo.json` under the server account. On ephemeral or multi-instance hosts, point `SEO_SETTINGS_FILE` to a writable file on a persistent shared volume.

To connect Google Search Console, add a URL-prefix property for the canonical site. Paste the HTML verification token into the SEO panel, publish it, and select **Verify** in Search Console. Submit `sitemap.xml` in the property's **Sitemaps** screen.
