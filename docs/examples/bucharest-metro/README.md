# Bucharest Metro in GeoLibre

Build two projects from the same static transit feed. The MapLibre project shows Metrorex lines M1–M5 and station columns. The Cesium project adds a simulated train over each route shape, with fictional departures and a 15-second playback step.

## Route map

[![GeoLibre showing the Bucharest Metro lines on a tilted MapLibre map](route-map.jpg)](route-map.jpg)

Toggle the route layers to follow a single line. Taller station columns mark stations served by more lines.

## Train playback

[![Cesium showing the Bucharest Metro routes and a simulated train, with the timeline paused at 08:00:15](train-timeline.jpg)](train-timeline.jpg)

Open the timeline export in a build of the Bucharest branch. Press **Play** or drag the time marker to move through the simulation. The marker shows the time in UTC. The hosted GeoLibre viewer uses hourly grouping for these timestamps.

## From feed to viewer

```mermaid
flowchart LR
    feed["Local TPBI static GTFS ZIP"]
    map["Route shapes and grouped station stops"]
    route["MapLibre routes and station columns"]
    sim["CZML train paths with fictional departures"]
    play["Cesium and a 15-second Time Slider"]
    feed --> map --> route
    map --> sim --> play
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

Open the local address printed by the dev server. Choose **Project → Open from → File** and select `bucharest-metro.geolibre.json` or `bucharest-metro-timeline.geolibre.json`. The first file selects MapLibre, the second Cesium.

The train positions and departure times are simulated. Route and station geometry comes from the static feed, credited to ADTPBI, FlashWeb IT and Metrorex SA. Check [TPBI’s open-data guidance](https://tpbi.ro/en/tpbi-the-only-institution-offering-open-format-information-how-can-you-use-open-data/) before sharing a generated project file.

[Example source and notes](https://github.com/iliutastoica/GeoLibre-gis-platform/blob/feature/bucharest-metro-3d/python/examples/bucharest_metro.md) · [Upstream GeoLibre](https://github.com/opengeos/GeoLibre)
