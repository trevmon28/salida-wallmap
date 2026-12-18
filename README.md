# Salida wall map

Two poster maps of the Salida, Colorado area with hand-drawn sketch badges of family places.
Working drafts for Katie to finish and print.

## The two maps

| | Map 1: town | Map 2: wide area |
| --- | --- | --- |
| Base | Katie's own map | Stand-in, to be re-rendered by Katie |
| Area | about 9 x 6 miles around Salida | about 25 x 16 miles, Monarch Pass to Salida |
| Frame (WGS84) | `data/map-1-town-extent.geojson` | `data/map-2-wide-extent.geojson` |
| Sketches on the map | 4 (02, 05, 07, 09) | 10 (all but 12) |
| Other sketches | 7 along the bottom beside the title, each with its distance from town | Upper Badger Creek (12) is outside the area |
| Mock-up | `map/draft1/salida-draft1-mockup.jpg` | `map/salida-draft2-mockup.jpg` |

## Sketches (11)

01 Christmas tree hunt · 02 Methodist Mountain trails (bike ride) · 03 Monarch Crest ride · 04 Golden aspens · 05 Christmas at the house · 06 Tubing at Monarch · 07 Above Salida · 08 O'Haver Lake paddle · 09 New Year's Eve on "S" Mountain · 11 Mt. Shavano hike · 12 Upper Badger Creek. (10, the Buena Vista hike, was dropped.)

## What is here

| Folder | Contents |
| --- | --- |
| `map/` | Map 2 mock-up (JPG), the same layout as layered SVG and PDF, and the stand-in base map. `map/draft1/` holds the map 1 mock-up in the same formats plus its pin positions. `designer-draft1-base.jpg` is Katie's map as received. `.jgw` and `.prj` files georeference the mock-up JPGs (EPSG:3857). |
| `data/` | `places.geojson`: all 11 pins, with titles, sketch file names and which map each falls on. `map-1-town-extent.geojson` and `map-2-wide-extent.geojson`: the two frames. `continental-divide-approx.geojson`: hand-traced line used on the map 2 mock-up. Also `places.csv`, `places.kml`, and `placement.csv` (map 2 pin positions as pixels and as a percentage of the map frame). |
| `sketches/` | The badges as SVG (masters), vector PDF and 1200 px PNG, in the map's colors. |
| `docs/` | Word document with both mock-ups, the coordinates and the sketches. |
| `src/` | The scripts that drew the sketches and composed the mock-ups. |

## Notes for Katie

- **The map 2 base is a stand-in**, built from Esri World Hillshade plus U.S. Census TIGER roads and streams, tinted to match your style. Please re-render your own map at the extent in `data/map-2-wide-extent.geojson`.
- All GeoJSON is WGS84 (EPSG:4326) and opens directly in QGIS, ArcGIS, Mapbox or similar.
- In the SVGs the layers are named groups: `base-map`, `map-labels`, `title`, `leader-lines`, `pins`, `badges` (`badge-01` ... `badge-12`) and, on map 1, `off-map-notes`. Everything except the base map is vector.
- The Continental Divide line is a rough hand trace. Replace it with authoritative data.
- Approximate pins: 04 golden aspens (a trail above Marshall Pass Road, just north of O'Haver Lake, within about 1 km) and 12 Upper Badger Creek (northeast of town, within about 2 miles). Pin 11 is the Mount Shavano summit; the photo was taken at the trailhead. Pin 02 is the Methodist Mountain trailhead.
- Lettering in the sketches is converted to outlines, so no fonts are needed.
