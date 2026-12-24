# Sky Overhead – iPhone app

Grouped into Land (earthquakes), Sea (tides, water finder) and Air (satellites, stars,
Sun & Moon, lightning), with Sky view (point the phone at the sky). Standalone: everything runs on the phone, no Apps Script needed.

## Build
1. Push this folder to GitHub.
2. Run the "Sky Overhead iOS" workflow in Codemagic. It builds the app and sends it to TestFlight.

## Files
- `src/Index.html`, `src/StarData.html` – the app's page and star catalogue
- `src/map-config.js` – your Apple Maps (MapKit JS) token; empty = OpenStreetMap
- `src/local-server.js` – fetches the data on the phone (CelesTrak, Open-Meteo,
  EUMETSAT, Wikipedia, OpenStreetMap) and keeps it for a while
- `build-www.js` – puts the page, data code and libraries into the `www` folder
- `assets/icon-only.png`, `assets/splash.png` – app icon and launch screen
- `capacitor.config.json` – app name and ID; native HTTP switched on
- `codemagic.yaml` – the cloud build for TestFlight

## Data sources
Satellites: CelesTrak. Tides: Open-Meteo (Météo-France model). Lightning: EUMETSAT.
Meteor showers: International Meteor Organization shower calendar.
Earthquakes: EMSC-CSEM SeismicPortal (CC BY 4.0) and USGS (public domain).
Water finder: © OpenStreetMap contributors (Overpass API).
Marine life sightings: iNaturalist (inaturalist.org); each sighting and photo © its observer under the licence they chose.
Globe coastlines: Natural Earth via world-atlas (public domain); d3-geo and topojson-client (ISC licence).
Cloud cover and rain: Open-Meteo forecast API (CC BY 4.0).
Flood warnings: this uses Environment Agency flood and river level data from the real-time data API (Beta),
Open Government Licence v3.0. Covers England; Wales (NRW) and Scotland (SEPA) are linked instead.
Maps: Apple Maps (MapKit JS) when a token is set in src/map-config.js, otherwise OpenStreetMap.
Encyclopedia: Wikipedia (CC BY-SA). Place names, maps and the towns used to estimate
light pollution: © OpenStreetMap contributors (via Nominatim and the Overpass API).
Star catalogue: HYG database via d3-celestial.

## Mac (and Windows) app

The `desktop/` folder wraps the same page in a desktop window (Electron). It has everything except
Sky view and the water-finder compass, which need a phone's motion sensors.

- Easiest: on GitHub open **Actions > Build desktop apps > Run workflow**, wait for it to finish, then
  download **Sky-Overhead-Mac** from the run's Artifacts. It also builds a Windows installer.
- On your Mac: install Node.js from nodejs.org, then in Terminal run `npm install` in this folder,
  then `cd desktop`, `npm install`, `npm start` (to try it) or `npm run mac` (to make `desktop/dist/Sky-Overhead-Mac.dmg`).

The app isn't signed with an Apple Developer ID yet, so the first time you open it go to
System Settings > Privacy & Security and choose **Open Anyway**.
