# Netra Vision Preview

An interactive, browser-native concept demo for a fictional eye-wellness workspace. It is a static UI showcase, not a healthcare service.

## Links

- **GitHub Pages preview:** [Open Netra Vision](https://bhuyanamitnishanka-debug.github.io/netra-vision-preview/)
- **Gumroad source-code license:** `GUMROAD_LICENSE_URL_TO_BE_PROVIDED`

The Gumroad destination is intentionally a placeholder until the actual product URL is provided.

## Pages and features

- **Home (`index.html`)** — the original eight-tab interactive concept, plus links to the standalone demo pages.
- **Dashboard (`pages/dashboard.html`)** — static layout and locally saved demo booking list; no real KPIs or accounts.
- **Vision Lab (`pages/vision-lab.html`)** — decorative letter and range controls; neither is an eye test or health score.
- **AI Analysis (`pages/ai-analysis.html`)** — reveals fixed sample text. No report upload, file handling, AI analysis, findings, or diagnosis.
- **Doctors (`pages/doctors.html`)** — synthetic provider cards and a demo booking flow saved only in the current browser.
- **Tele-Clinic (`pages/tele-clinic.html`)** — static consultation layout; no calls, chat, or appointments.
- **Store (`pages/store.html`)** — generic fictional catalog and browser-only demo cart; no products, checkout, or payment.

Every page has shared search across the demo page directory, navigation, and a cart item count. Search results navigate to the matching page.

## Folder structure

```text
netra-vision-preview/
├── index.html                 # Eight-tab concept landing page and demo navigation
├── README.md                  # Project guide, deployment notes, and disclaimer
├── css/
│   ├── theme.css              # Shared color tokens, typography, and base styles
│   └── components.css         # Shared navigation, search, cards, and page components
├── js/
│   ├── app.js                 # Shared search, booking, cart, and demo interactions
│   └── storage.js             # Validated, failure-tolerant LocalStorage helpers
└── pages/
    ├── dashboard.html         # Static dashboard concept
    ├── vision-lab.html        # Non-clinical visual controls
    ├── ai-analysis.html       # Fixed, illustrative analysis interaction
    ├── doctors.html           # Synthetic provider directory and demo bookings
    ├── tele-clinic.html       # Static consultation layout
    └── store.html             # Fictional catalog and demo cart
```

## Run locally

No dependencies, package installation, build, server, or external runtime scripts are required. Open `index.html` in a modern browser, or navigate to any file under `pages/`. For a local web-server preview, serve this folder as static files and open its root `index.html`.

The shared scripts use relative paths so the same files work from the repository root and the `pages/` directory.

## GitHub Pages deployment

This repository is configured for **Deploy from a branch → `main` → `/(root)`**. The project is static and needs no CI/build workflow. Once changes are published to `main`, GitHub Pages serves the root `index.html`; each demo page and its shared assets are available below it. The Pages URL is also shown in the repository's Pages settings.

## Browser storage

Demo bookings and cart items are stored in the browser's `localStorage` under the `netra-vision-demo-v1:` namespace. They are local to the current browser profile and device; they do not sync, submit an appointment, create an order, or leave the device. Clearing site data removes them. The app validates saved values, discards malformed JSON or invalid top-level data, and continues with an empty demo state if storage is blocked or unavailable. No personal or health information is requested or stored.

## Troubleshooting

- **Styles or interactions do not load:** Keep the `css/` and `js/` folders beside `index.html`, preserving the documented paths. Open the browser console for local file or script errors.
- **Search finds no page:** Search for a page name such as “doctors,” “vision,” “dashboard,” or “store.” Search covers the bundled demo page directory only.
- **Bookings or cart reset:** These are browser-local demos. Use the same browser profile and origin; private browsing, a different device, or cleared site data will have a separate or empty state.
- **Corrupt or blocked storage:** Invalid saved content is ignored and removed when possible. If browser storage is disabled, interactions remain on-screen but cannot be persisted.
- **GitHub Pages shows an older page or 404:** Confirm the latest files are on `main`, Pages is set to the `main` branch root, and the Pages deployment has completed. Allow time for a new deployment, then refresh the page.
- **Gumroad link is not clickable:** The actual license URL has not been supplied; the placeholder is intentional and must be replaced with the real destination before publishing it as a purchase link.

## Medical disclaimer

This repository is a non-clinical interface concept for demonstration only. It does not provide medical advice, screening, diagnosis, treatment, product recommendations, or clinical services. All provider profiles, dashboard values, and sample interactions are fictional. Do not use the visual toys or mock panels to make health decisions; consult a qualified healthcare professional for medical concerns.
