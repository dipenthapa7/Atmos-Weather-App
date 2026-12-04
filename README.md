# Atmos — Weather briefing

A responsive client-side React weather application for an academic assignment.

## Setup (Windows PowerShell or other terminal)

Use Node.js 22.12+ (or 20.19+). Open the Atmos folder in VS Code, then run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To build for production, run `npm run build`.

## API

The Open-Meteo Forecast API provides current model-based conditions and hourly temperatures for selected city coordinates. Its free non-commercial endpoint does not require an API key or environment variables. Internet access is required. Documentation: https://open-meteo.com/en/docs. Weather data attribution appears in the footer.

## Routes

- `/`: weather dashboard, six-city controlled dropdown, weather metrics, forecast chart, unit selection.
- `/about`: purpose and build stack.
- `/contact`: labeled Name, Email and Message inputs, native client-side validation; no real submission.

The shared Navbar uses React Router NavLink. For static production hosting, configure fallback to index.html for direct route requests.

## State and persistence

The Home effect fetches on first mount, city changes or manual retry/refresh. AbortController cancels obsolete requests; the effect does not depend on the returned data. Celsius/Fahrenheit conversion is performed locally, so unit changes do not cause new requests. `atmos-theme` and `atmos-unit` are stored in Local Storage. Development StrictMode may initiate an extra request during its effect setup/cleanup check.

## Source layout

- `components/`: shared navigation and forecast chart.
- `pages/`: Home, About and Contact.
- `hooks/`: persistent preference hook.
- `services/`: API request and weather code conversion.
- `App.jsx`: routes and shared settings.
- `styles.css`: responsive light/dark layout.

## Manual verification

1. Open the dashboard and confirm Kathmandu weather loads.
2. Choose another city and confirm conditions change.
3. Change units and theme, then reload the page and confirm both persist.
4. Navigate across all three pages without a full page reload.
5. Submit the contact form empty or with invalid email; verify native validation. Submit valid values; verify the demo status.
6. Check at desktop and mobile widths and simulate network failure in browser developer tools.

This project uses no backend or MongoDB.
