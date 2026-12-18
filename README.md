# Salida wall map

Draft poster map of the Salida, Colorado area with hand-drawn sketch badges of family places.
This is a working draft for the map designer to finish and print.

## Draft 2: wider area

The map frame is widened to the west so every sketch sits on the map:

- **Extent (WGS84):** west -106.4100, east -105.9400, south 38.4056, north 38.6343 (about 25 by 16 miles). Same frame shape as draft 1 (2383 : 1482).
- **Takes in:** Monarch Pass and Monarch Mountain, the Continental Divide, Mount Shavano, Marshall Pass Road, O'Haver Lake, Poncha Springs and Salida.
- **Sketches (10):** 01 Christmas tree hunt, 02 Methodist Mountain trails (bike ride), 03 Monarch Crest ride, 04 Golden aspens, 05 Christmas at the house, 06 Tubing at Monarch, 07 Above Salida, 08 O'Haver Lake paddle, 09 New Year's Eve on "S" Mountain, 11 Mt. Shavano hike. The Buena Vista hike (10) is dropped.

## What is here

| Folder | Contents |
| --- | --- |
| `map/` | `salida-draft2-mockup.jpg`: the mock-up. `salida-draft2-with-sketches.svg` / `.pdf`: the same, layered and editable. `salida-draft2-base-standin.jpg`: the stand-in base map. `designer-draft1-base.jpg`: the designer's first draft as received. The `.jgw` and `.prj` files georeference the two draft 2 JPGs (EPSG:3857). |
| `map/draft1/` | The first mock-up on the designer's own map: four sketches on the map and the six off-map sketches along the bottom beside the title (JPG, plus layered SVG and PDF). It uses the earlier sketch set, with the trail-sign Methodist sketch and the Buena Vista hike. |
| `data/` | `places.geojson`: sketch pins with titles and sketch file names. `map-extent.geojson`: the proposed frame. `continental-divide-approx.geojson`: hand-traced line used on the mock-up. Also `places.csv`, `places.kml`, and `placement.csv` (pin positions as pixels and as a percentage of the map frame). |
| `sketches/` | The ten badges as SVG (masters), vector PDF and 1200 px PNG, in the map's colors. |
| `docs/` | Word document with the coordinates, sketches and the mock-up. |
| `src/` | The scripts that drew the sketches and composed the mock-up. |

## Notes for the designer

- **The base map in draft 2 is a stand-in**, not your map. It is built from Esri World Hillshade plus U.S. Census TIGER roads and streams, tinted to match your style, only to show the new extent and where the sketches land. Please re-render your own map at the extent in `data/map-extent.geojson`.
- All GeoJSON is WGS84 (EPSG:4326) and opens directly in QGIS, ArcGIS, Mapbox or similar. The mock-up JPG opens georeferenced through its world file.
- In the SVG the layers are named groups: `base-map`, `map-labels`, `title`, `leader-lines`, `pins`, `badges` (`badge-01` ... `badge-11`). Everything except the base map is vector.
- The Continental Divide line is a rough hand trace. Replace it with authoritative data.
- Pin 04 (golden aspens) is at the Mount Shavano / Tabeguache Peak trailhead on the Colorado Trail; the exact spot is nearby. Pin 11 is at the Mount Shavano summit, though the photo was taken at the trailhead. Pin 02 is at the Methodist Mountain trailhead.
- Lettering in the sketches is converted to outlines, so no fonts are needed.
