# Tourwave — Static Travel Booking Prototype

Tourwave is a responsive single-page travel booking prototype (static HTML/CSS/JS). It demonstrates core booking workflows (Flights, Hotels, Trains, Holidays, Cabs), curated deals, destination browsing, a modal booking flow, and local demo persistence using browser `localStorage`.

## Files

- [index.html](index.html) — single-page UI with semantic sections (hero, search, results, cities, destinations, deals, rail, saved trips, bookings, modals, footer).
- [styles.css](styles.css) — CSS variables, responsive layout, utility and component styles, and lightweight animations.
- [script.js](script.js) — all interactive logic: dynamic form rendering, sample datasets, card rendering, modals, localStorage persistence, and UI utilities.

## Key implementation notes

- Dynamic form: `tabConfig` (in `script.js`) defines tabs (`flights`, `hotels`, `trains`, `holidays`, `cabs`) and each tab's `fields` array; `renderFields()` builds the form UI from this config.
- Sample data: `sampleResults` contains demo cards used by `renderResults()` to populate the results grid for each tab.
- Destination visuals: `destinationVisuals` + `destinationAliases` map destination names → image URLs and friendly landmark text; `realPhotoUrl()` fetches loremflickr images with a fallback to Unsplash.
- Media creation: `createDestinationMedia()` and `fillDestinationMedia()` create lazy-loading images with error fallback and accessible `alt` text.
- Saving & bookings: demo persistence uses `localStorage` keys:
  - `tourwaveSearches` — recent searches (array of strings)
  - `tourwaveSavedTrips` — saved trip objects
  - `tourwaveBookings` — confirmed bookings
  - `tourwaveUser` / `tourwaveUserEmail` — simple demo login state
  - `tourwaveTheme` — `dark` / `light` theme flag
- Booking flow: clicking a card or a booking button opens the modal, `openBookingModal()` prefills fields, `handleBookingSubmit()` validates, stores a booking, and shows a confirmation email preview.
- Accessibility & ARIA: modal elements include `aria-hidden`, modal content uses `role="dialog"` and the search tabs use `role="tablist"` (basic ARIA landmarks are present).

## How to run locally

1. Open the site directly in your browser:
   - Open [index.html](index.html) (double-click or use your editor).

2. Or serve with a simple static server (recommended):

   - Using Python 3 (from project folder):

```powershell
cd "C:/Users/SAI SAMPREETH/OneDrive/Desktop/Internship-Tourwave"
python -m http.server 8000
# then open http://localhost:8000
```

   - Using Node (http-server):

```bash
npm install -g http-server
http-server -p 8000
# then open http://localhost:8000
```

## Developer notes

- Add a new booking tab: update `tabConfig` in `script.js` with a new key and `fields` array.
- Update demo results: edit `sampleResults` in `script.js`.
- Change visuals: update `destinationVisuals` or `fallbackPhoto`.
- Reset demo data in the browser console:

```js
localStorage.removeItem('tourwaveSearches');
localStorage.removeItem('tourwaveSavedTrips');
localStorage.removeItem('tourwaveBookings');
localStorage.removeItem('tourwaveUser');
localStorage.removeItem('tourwaveUserEmail');
localStorage.removeItem('tourwaveTheme');
```

## Notes & next steps

- Replace static sample data with real APIs (flights, hotels, trains) and add a backend for bookings and auth.
- Replace remote images with local optimized assets to avoid CORS/third-party dependencies.
- Add tests and a simple `package.json` for a dev server and build scripts.

## Credits

Created as a student prototype for the internship project. UI and interactions are custom-built and inspired by common travel platforms for demonstration only.

---

If you want, I can:
- Add a `package.json` and npm scripts to run a local dev server.
- Extract `script.js` into modules and add a small build step (ESM + rollup/parcel).
- Replace remote images with local assets and add an optimization step.
