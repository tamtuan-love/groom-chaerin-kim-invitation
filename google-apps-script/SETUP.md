# Groom RSVP Setup

RSVP submissions are saved to the `RSVP_GROOM` tab in the shared Google Sheet. Use a separate Apps Script project for this page; do not use the bride site's deployment.

1. Create a new Apps Script project at [script.google.com](https://script.google.com).
2. Paste [Groom.gs](Groom.gs) into the new project. The spreadsheet ID is already configured. If you use another sheet, replace `GROOM_SPREADSHEET_ID` with the ID between `/d/` and `/edit` in its URL.
3. Choose **Deploy → New deployment → Web app**, set **Execute as: Me** and **Who has access: Anyone**, then deploy and grant the requested Google permissions.
4. Put the deployment URL ending in `/exec` into `RSVP_ENDPOINT` in [config.js](../config.js), then deploy the website.
5. Submit a test RSVP and check `RSVP_GROOM`. The guest-count column is formatted as a number when each response is received.

The endpoint is public so guests can submit; anyone who has the website URL can also submit responses. With `no-cors`, the browser cannot read the Apps Script JSON response, so the page's success message does not confirm that the row was written. Verify in the Sheet or the Apps Script Executions panel.

## HTTP 200 but no row appears

HTTP 200 can still accompany an Apps Script error page. Check that the request is reaching the current deployment and that the deployment runs as **Me** with access set to **Anyone**. In **Executions**, look for `RSVP_GROOM_ERROR`; a success log containing `sheet: "RSVP_GROOM"` confirms the script reached the append operation.

Confirm that the script owner's Google account has Editor access to the spreadsheet with ID `1gVEeNlDlu2KJvrlCGS9k2x2DqUHy1HZZiAKJvjdj3sQ`, and that you are viewing the `RSVP_GROOM` tab (gid `1221488537`). After editing the script, deploy a **New version**. Update `RSVP_ENDPOINT` if you created a new deployment with a different URL.

## Testing doPost

Do not run `doPost` with the editor's **Run** button. Google supplies `event.postData` only for an HTTP POST request, so a manual run has no request event and logs `Missing postData`. Test by submitting the form or posting to `/exec` with `curl`. Opening `/exec` in a browser invokes `doGet` and should return JSON identifying `RSVP_GROOM`.