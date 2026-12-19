CHATTER WEBSITE — SELF-HOSTING

This archive contains the complete static website with OmniStats' red and black palette.
No framework, package installation, build step, backend, database, or ChatGPT account is required.

DEPLOY
1. Extract this ZIP.
2. Upload the contents into your website document root, e.g. public_html/ or /var/www/chatter/.
3. Keep the packs/ folder and the relative asset paths intact.
4. Configure your web server to serve index.html as the directory index.
5. Configure your preferred hostname and HTTPS through your hosting provider.

LOCAL PREVIEW
From the extracted directory run:
    python -m http.server 8080
Then open http://localhost:8080/ in your browser.

CUSTOMIZE
- index.html: website copy, navigation, release and GitHub links, FAQ.
- style.css: OmniStats red/black palette, responsive layout and wheel UI.
- app.js: interactive demo and displayed chat pack information.
- packs/: downloadable .chatterpack.json files; update these alongside the matching data in app.js.
- logo.png and arena.webp: original site assets.

DOWNLOADS
The application download buttons link to the GitHub release page:
https://github.com/A-Adum/ChatPad/releases/latest
The ZIP does not bundle the Windows application. Verify that a public release is available,
or update the release URL in index.html if you publish the executable elsewhere.

The browser wheel is illustrative and does not send real Rocket League messages.
