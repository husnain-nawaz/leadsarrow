https://aliceblue-kudu-967560.hostingersite.com/
1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

### Lead Finder search with Typesense

The Lead Finder uses Typesense for typo-tolerant keyword search, prefix matches and filters across the shared lead catalog. It searches company, domain, contact name, job title, city, country and industry. MySQL supplies the lead records. Custom Leads, Saved Lists and Revealed Leads keep their existing MySQL search paths.

1. Run a Typesense node or create a Typesense Cloud cluster. Set `TYPESENSE_URL`, `TYPESENSE_SEARCH_API_KEY` and `TYPESENSE_INDEX_API_KEY` in the server environment. Use a search-only key for queries. The index key needs permission to manage the lead collections and alias. Keep both keys on the server.
2. With access to the MySQL lead shards and the Typesense node, run `npm run search:reindex` to import the catalog and publish the alias. Set `TYPESENSE_LEAD_SHARDS=4` for a development database that only has shard 4. The production default indexes all four shards.
3. Restart the web app with the same settings. The app retries index updates from its imports and deletions. Run the reindex command after bulk writes made outside the app or to rebuild the index. A rebuild switches the alias after completing the import. Older collections can be removed after confirming the alias points at the new generation.

The app uses MySQL when Typesense is unconfigured, unavailable, or still waiting for its first index. Reindexing needs enough Typesense capacity for the active and replacement collections during the build. See the [Typesense collection aliases documentation](https://typesense.org/docs/latest/api/collection-alias.html) for alias management.

### Editing site pages

Open **Superadmin → Pages** to find the homepage, blog index, published posts and private workspace screens. **Edit with Puck** opens the public page editor. The homepage editor changes the headline and introduction and adds content below the lead preview. On the blog index, editable content appears above the post list. Private screens are listed for reference.

Page drafts stay private until published. Roles with the Pages permission can edit the built-in public pages. Blog and Power SEO access follow their own role permissions. Create and edit unpublished posts from **Blog**.

### Superadmin access

The application reads Superadmin access from `users.is_super_admin` in MySQL. To grant it, verify the account ID in the Hostinger database and set the flag to `1` for that row. Set the flag to `0` to revoke it.

In **Superadmin → Roles**, create a role and select the dashboard features it can access. Use **New user** in **Roles → Accounts**, **Customer Accounts**, or **All Profiles** to create a staff or member account. In **Roles → Accounts**, find users by name or email and filter by role or account status. To change a user's role, select **Assign role**, choose a role or **No assigned role**, then review and confirm the change. Before deleting a role, remove it from every assigned account. Open **Manage powers** to review and confirm grants or removals for one user. Per-account changes override inherited role permissions. Staff see the dashboard sections their access grants.

Keep the same `JWT_SECRET` in the server environment across deployments if one is configured. Without a configured key, the app generates and stores a shared signing key in the main MySQL database so restarts keep sessions valid. Sessions issued before the persistent key was first created may need a fresh sign-in. If the app uses a custom Firebase project, set the server's `FIREBASE_PROJECT_ID` to the same project as the frontend.

### Homepage SEO

Open **Superadmin → SEO** to publish homepage metadata and index settings. The Express server serves the metadata in the initial HTML and generates `/robots.txt` and `/sitemap.xml`. For production, run `npm run build` and serve the app with `NODE_ENV=production` and `npm start`.

The initial canonical URL comes from `APP_URL`, falling back to the current Hostinger site. Set it to the live site's origin before submitting the sitemap. Saved settings live in `~/.leadsarrow/seo.json` under the server account. On ephemeral or multi-instance hosts, point `SEO_SETTINGS_FILE` to a writable file on a persistent shared volume.

To connect Google Search Console, add a URL-prefix property for the canonical site. Paste the HTML verification token into the SEO panel, publish it, and select **Verify** in Search Console. Submit `sitemap.xml` in the property's **Sitemaps** screen.
