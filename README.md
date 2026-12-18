https://aliceblue-kudu-967560.hostingersite.com/
1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

### Superadmin access

The application reads Superadmin access from `users.is_super_admin` in MySQL. To grant it, verify the account ID in the Hostinger database and set the flag to `1` for that row. Set the flag to `0` to revoke it.

Superadmins manage custom roles, create accounts, and assign tasks in **Roles**. Add permissions to a role to grant access to specific dashboard sections. Accounts without dashboard permissions can open **My Tasks** from their regular workspace.

Set a strong, stable `JWT_SECRET` in the server environment to preserve sessions across restarts. If the app uses a custom Firebase project, set the server's `FIREBASE_PROJECT_ID` to the same project as the frontend. Existing sessions must sign in again after this upgrade. Accounts that still use the retired demo password need a password reset or verified Google sign-in.

### Homepage SEO

Open **Superadmin → SEO** to publish homepage metadata and index settings. The Express server serves the metadata in the initial HTML and generates `/robots.txt` and `/sitemap.xml`. For production, run `npm run build` and serve the app with `NODE_ENV=production` and `npm start`.

The initial canonical URL comes from `APP_URL`, falling back to the current Hostinger site. Set it to the live site's origin before submitting the sitemap. Saved settings live in `~/.leadsarrow/seo.json` under the server account. On ephemeral or multi-instance hosts, point `SEO_SETTINGS_FILE` to a writable file on a persistent shared volume.

To connect Google Search Console, add a URL-prefix property for the canonical site. Paste the HTML verification token into the SEO panel, publish it, and select **Verify** in Search Console. Submit `sitemap.xml` in the property's **Sitemaps** screen.
