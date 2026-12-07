# Sign-ups (contact collection)

The "Get on the list" form on the site collects name, email, phone (optional), what they're interested in, goals, and whether they want updates.

It's built so the data never gets locked into one product. Sign-ups land in a plain Google Sheet that you own. Whatever Coach O picks later (Square, Mailchimp, a CRM), you export the Sheet as CSV and import it. Or you can point `LINKS.signups` at that tool's form endpoint instead.

## Until it's set up

With `signups: ""` in `index.html`, the form still works: it opens the visitor's email app with their info filled in, addressed to Coach O. Nobody gets lost, it's just less smooth.

## Set up the Google Sheet (about 5 minutes, one time)

1. Create a Google Sheet, e.g. "2 D.A.P.S. Sign-ups", in the Google account that should own the contact list.
2. In the Sheet: **Extensions > Apps Script**. Delete what's there and paste in `signups.gs`.
3. Optional: set `NOTIFY` at the top to an email address to get an email for each sign-up.
4. **Deploy > New deployment**, type **Web app**. Execute as **Me**. Who has access: **Anyone**. Click Deploy and approve the permissions prompt.
5. Copy the **Web app URL** (ends in `/exec`) and paste it into `index.html` as `signups: "https://script.google.com/macros/s/.../exec"`.

Each sign-up becomes a row: Received, Name, Email, Phone, Interested in, Goals, Updates OK, Source, Status, Notes. Status starts as "New". Use Status and Notes to track follow-up (Contacted, Booked, Regular). That's the start of the CRM.

## Tracking where people came from

Add `?src=` to any link to tag sign-ups, e.g. `https://blip-labs.github.io/2daps/?src=instagram`. The Source column records it, and the default is `site`.
