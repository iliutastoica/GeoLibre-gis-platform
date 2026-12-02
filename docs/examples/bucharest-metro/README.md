# Bucharest Metro in GeoLibre

Build two projects from the same [TPBI static GTFS feed](https://gtfs.tpbi.ro/regional/BUCHAREST-REGION.zip). I wrote the two Python generators and wired up the Cesium playback controls in this fork. The branch also contains tests for route and station grouping, and for the generated timeline.

## Route map

[![GeoLibre showing the Bucharest Metro lines on a tilted MapLibre map](route-map.jpg)](route-map.jpg)

Open `bucharest-metro.geolibre.json` and expand the layer list. To trace the M5 branches, hide the other route layers and leave the station columns on. The columns count the distinct lines serving a parent station. Their height is illustrative.

[![MapLibre with M1–M4 hidden and M5 and station columns still visible](m5-branches.jpg)](m5-branches.jpg)

## Train playback

[![Cesium showing the Bucharest Metro routes and a simulated train, with the timeline paused at 08:00:15](train-timeline.jpg)](train-timeline.jpg)

Open `bucharest-metro-timeline.geolibre.json` in a local build of the Bucharest branch. Press **Play**, watch the time advance, then press **Pause** or drag the time marker to inspect another point. The marker shows UTC, and the local playback advances in 15-second steps. The general hosted viewer groups these timestamps by hour. Use the local fork for the detailed timeline.

In the latest headless Chromium check, the timeline controls advanced and paused, but Cesium stopped rendering with an image decode error. The screenshot above is from an earlier successful render. The MapLibre route explorer rendered in the same check.

| What to try | What you should see |
|---|---|
| Hide a route layer in MapLibre | The selected route disappears while station columns stay visible. |
| Compare a transfer station and a single-line station | The transfer station has a taller column. |
| Play and pause the Cesium timeline | The time advances during playback and stays fixed when paused. |
| Scrub back through the Cesium timeline | The train markers reflect the simulated positions at the selected time. |

## From feed to viewer

```mermaid
flowchart TD
    feed["Local TPBI static GTFS ZIP"]
    routes["Select Metrorex M1–M5 and retain shape variants"]
    stations["Group platform stops by parent station"]
    map["MapLibre lines and station columns"]
    sim["CZML paths with fictional departure times"]
    play["Cesium, play/pause and 15-second steps"]
    feed --> routes
    feed --> stations
    routes --> map
    stations --> map
    routes --> sim --> play
```

## Run the examples

Use Python 3.11 or newer and Node.js 22 or newer. Get the [Bucharest-region static GTFS ZIP](https://gtfs.tpbi.ro/regional/BUCHAREST-REGION.zip) from TPBI and keep it zipped.

```bash
git clone --branch feature/bucharest-metro-3d \
  https://github.com/iliutastoica/GeoLibre-gis-platform.git
cd GeoLibre-gis-platform

python3 -m venv .venv
. .venv/bin/activate
python -m pip install -e ./python

python python/examples/bucharest_metro.py /path/to/BUCHAREST-REGION.zip
python python/examples/bucharest_metro_timeline.py /path/to/BUCHAREST-REGION.zip

npm ci
npm run dev
```

Open the local address printed by the dev server. Choose **Project → Open from → File** and select a generated file. The route file selects MapLibre and the timeline file selects Cesium. If the script reports missing Metrorex lines or geometry, check that you have the regional static GTFS archive.

To check the generators locally, install pytest in the same environment and run their focused tests:

```bash
python -m pip install pytest
python -m pytest -q python/tests/test_bucharest_metro_example.py \
  python/tests/test_bucharest_metro_timeline_example.py
```

Route and station geometry comes from the static feed, credited to ADTPBI, FlashWeb IT and Metrorex SA. The train positions and departure times are simulated and are suitable for exploring the visualization. The example ships the generators, and exported projects contain feed data. Check [TPBI’s open-data guidance](https://tpbi.ro/en/tpbi-the-only-institution-offering-open-format-information-how-can-you-use-open-data/) before sharing an export.

The feed used for these screenshots produced 5 line layers, 14 route shapes, and 59 grouped stations. A different feed revision may produce different results. Basemap by [OpenFreeMap](https://openfreemap.org/), with data from [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

[MapLibre generator](https://github.com/iliutastoica/GeoLibre-gis-platform/blob/8466ee83/python/examples/bucharest_metro.py) · [Cesium generator](https://github.com/iliutastoica/GeoLibre-gis-platform/blob/8466ee83/python/examples/bucharest_metro_timeline.py) · [Playback pull request in this fork](https://github.com/iliutastoica/GeoLibre-gis-platform/pull/2) · [Upstream GeoLibre](https://github.com/opengeos/GeoLibre)
