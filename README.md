# T&S Swift Car Wash Services

A responsive website and browser based staff dashboard for T&S Swift Car Wash Services.

## Features

- Public service and location information, responsive navigation, contact links, image gallery, and before/after presentation.
- Staff sign-in at `/staff/login`, followed by a vehicle record dashboard at `/staff`.
- Add, edit, search, filter, and remove vehicle records; see daily vehicle and revenue totals.
- Download a JSON backup or generate a daily PDF report. The PDF includes business contacts, daily totals, a vehicle table, signature lines, and page numbers.
- Kampala business dates and times, with a 24-hour record retention reminder. Records stay available until a staff member confirms clearing them.

## Run locally

Install Node.js, then install the project dependencies:

```powershell
npm install
```

This project folder's path contains an ampersand (`&`). In PowerShell, set npm's script shell before using the npm scripts so Windows command parsing handles the path correctly:

```powershell
$env:npm_config_script_shell = 'C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.exe'
npm run dev
```

Open <http://localhost:3000>. The staff sign-in page is at <http://localhost:3000/staff/login>.

The same PowerShell setting applies when running the checks or production server:

```powershell
npm run lint
npm run build
npm start
```

## Local records and access

Vehicle records are stored in IndexedDB in the current browser profile. They do not sync to another device or browser. Download the JSON backup and daily PDF to keep copies outside the browser before clearing records.

Staff access is a client-side sign-in flow. It checks three normalized answers against SHA-256 digests and holds the session in `sessionStorage`; it is not server-side authentication or a security boundary for sensitive financial data. Use a server-backed identity and database before exposing this dashboard to the public internet or relying on it as the sole system of record.

## Deployment

Build with `npm run build` and serve with `npm start` on a host that supports the installed Next.js version. Configure server-side authentication and persistent storage before using the staff dashboard across devices or as a protected production system.
