# TurfSlot — Indore Turf & Ground Booking

A responsive, zero-build web app for browsing Indore sports venues and booking hourly turf/court slots across football, box cricket, badminton, and pickleball.

## Features

- **Quick search bar** — filter by sport, date (7-day rolling window), and time window.
- **Venue explorer** — sort by recommended, lowest price, most open slots, or distance.
- **Interactive slot picker** — multi-slot selection (up to 4 hours per booking) with daylight vs. floodlight pricing and booked-slot indicators.
- **Add-ons & promo codes** — optional equipment/referee add-ons, `FIRST10` (10% off), and 5% GST breakdown.
- **Booking pass & drawer** — confirmation pass with generated QR-style graphic, `.ics` calendar invite export, copy details, and `localStorage` persistence with instant cancellation & slot release.
- **Adaptive theme** — light and dark CSS color tokens honoring `prefers-color-scheme`.

## Project Structure

```text
turfslot/
├── index.html        # Entry point (GitHub Pages root)
├── css/
│   └── styles.css    # Theme tokens & custom UI styles
├── js/
│   └── app.js        # Venue data, state management & booking logic
├── images/           # Local venue photography (JPEG, 640×360)
├── .nojekyll         # Serves static files directly on GitHub Pages
└── .gitignore
```

## Run Locally

No build step or package installation is required. You can open `index.html` directly in a browser, or serve it locally:

```bash
# Python 3
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a new repository on GitHub (for example, `turfslot`).
2. Push this folder to the `main` branch:
   ```bash
   git remote add origin https://github.com/<your-username>/turfslot.git
   git push -u origin main
   ```
3. In the repository on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
5. GitHub Pages will publish the app at `https://<your-username>.github.io/turfslot/`.

## Notes

- Styling uses the Tailwind CSS Play CDN (`https://cdn.tailwindcss.com`), so an internet connection is required when loading the page.
- Slot availability is deterministically seeded client-side, and user bookings are stored locally in `localStorage` (`turfslot_bookings_v1`).
