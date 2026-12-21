# Minh Tuấn & Minh Tâm · Wedding Invitation

A static HTML/CSS/JavaScript wedding invitation with no package installation or build step. Open [index.html](index.html) to preview it. For music playback, serve the site over HTTP or use its deployed URL because some browsers block media on `file://`.

The groom's family celebration is at **10:30 AM on Sunday, January 3, 2027**, at **Pho Moi Restaurant, Tinh Yeu Street, Tu Ky Commune, Hai Phong City**. Source details are recorded in [content/reference-content.md](content/reference-content.md).

## Project files

- [config.js](config.js): couple and family names, date, venue, map link, hero image, music, and RSVP endpoint.
- [index.html](index.html): invitation content and social metadata. Update its fallback text and metadata when event details change.
- [styles.css](styles.css) and [reference-theme.css](reference-theme.css): responsive invitation styles and reduced-motion support.
- [app.js](app.js): countdown, invitation opening, music, auto-scroll, gallery, and Google Calendar.
- [rsvp.js](rsvp.js) and [google-apps-script/Groom.gs](google-apps-script/Groom.gs): RSVP submission to Google Sheets; see [setup instructions](google-apps-script/SETUP.md).
- [images/](images/): wedding photos and page assets.
- [images/QR/chaerin-groom-solana.png](images/QR/chaerin-groom-solana.png): primary groom gift QR for the provided Solana wallet.
- [music/le-duong-music.m4a](music/le-duong-music.m4a): local wedding music with an on-page toggle.

## Tests

Run from this directory with Node.js:

```sh
node --check config.js
node --check app.js
node --check rsvp.js
node tests/config.test.cjs
node tests/behavior.test.cjs
node tests/rsvp.test.cjs
```

## Deployment

Publish this repository with GitHub Pages using **Settings → Pages → Deploy from a branch → main → / (root)**. Relative asset paths work on a repository URL or custom domain.

## Notes

- The Solana QR is the primary groom gift option; the existing groom QR remains as an alternative and the bride gift QR is unchanged.
- The invitation date, times, venue, family details, and map link remain the existing event information.
- The calendar ends three hours after the event starts as an estimate; no end time was printed on the invitation.
- Images, music, icons, and fonts are stored locally. Font license: [vendor/GREAT-VIBES-OFL.txt](vendor/GREAT-VIBES-OFL.txt). Lucide v0.468.0 is ISC licensed; see [vendor/LICENSE](vendor/LICENSE).