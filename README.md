# LIFE OS

LIFE OS is a private, local-first personal workspace PWA for the everyday pieces of life: tasks, time, writing, money, places and habits.

## Included

- IndexedDB persistence through Dexie, with migrations that retain existing task and note data.
- Local profile sign-in using a salted Web Crypto password hash. This is a browser convenience gate, not device encryption or cloud authentication.
- Responsive workspace with a desktop sidebar, mobile navigation, edit/delete actions, global search, dashboard cards and habit check-ins.
- Custom settings: light/dark/system theme, accent colour, compact/comfortable/spacious density, text size and selectable dashboard widgets.
- Tasks and events support a reminder date/time. With browser permission, LIFE OS sends actual Web Notifications while the app is open.
- Standard `.ics` calendar import/export for Apple Calendar / iPhone and other compatible calendar applications.
- JSON backup/import and finance CSV export.

## iPhone / Apple Calendar

In **Settings → Apple Calendar / iOS**, export an `.ics` file. Open it on the iPhone and select **Add All** to add the events to Apple Calendar. Import an `.ics` export from Apple Calendar back into LIFE OS from the same settings card.

Direct two-way iCloud syncing is deliberately not implemented: it needs Apple-authorized CalDAV credentials or a server-side OAuth/CalDAV service, neither of which is safe to store in a browser-only app. Likewise, browser notification timers cannot guarantee an alert after the browser/PWA has been fully stopped by iOS.

## Run and verify

Node 20+ is required. Run `npm install`, `npm run test`, then `npm run build`.

## Optional Supabase sync

Cloud sync is intentionally not enabled without a project and credentials. Apply `supabase/schema.sql` in the Supabase SQL editor. A future browser client must use only the project URL and anon key from a local `.env` (never commit it and never expose a service-role key). The supplied RLS policy limits every row to its authenticated owner.
