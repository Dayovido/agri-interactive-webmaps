# Agricultural interactive web maps from drone imagery

Code and example data for building interactive farm maps from UAV (drone) imagery with the **Mapbox API**, **Java** and standard web tools, as described in:

> Ajayi, A.D., Boiarskii, B., Aoyagi, K., Hasegawa, H. (2024). Utilizing MapBox API, Java, and ICT in the creation of agricultural interactive maps for improved farm management and decision-making. *AIMS Agriculture and Food*, 9(2), 393–410. https://doi.org/10.3934/agrfood.2024023

The maps let a farm manager:

- **see field values on hover** (pop-ups showing plot attributes),
- **swipe between two maps** (for example, two dates or two indices),
- **change the map style** (satellite, streets, outdoor).

<!-- Replace with a screenshot of your map: save it as docs/figures/demo.png -->
![Demo of the interactive map](docs/figures/demo.png)

## Live demo

<!-- After enabling GitHub Pages (see the START_HERE guide, step 7), the map is served here: -->
https://Dayovido.github.io/agri-interactive-webmaps/web/

## Workflow

```
Drone flight ──► orthomosaic / index rasters ──► vector plots (GeoJSON)
                                                     │
                     Java tools (src/) ──────────────┤  convert, attach attributes
                                                     ▼
                             web/ (Mapbox GL JS) ──► interactive map in the browser
```

## Repository layout

| Path | Contents |
|---|---|
| `web/` | The web map: `index.html`, `map.js`, `style.css`, `config.example.js` |
| `src/` | Java source used to prepare map layers |
| `data/` | Small example GeoJSON layers (no raw imagery; see *Data*) |
| `docs/figures/` | Screenshots and figures |

## Run it locally

1. Get a free **public** Mapbox access token at <https://account.mapbox.com/>.
2. Copy `web/config.example.js` to `web/config.js` and paste your token there.
   `config.js` is listed in `.gitignore`, so your token is never uploaded.
3. From the `web/` folder start a small local server and open the page:
   ```bash
   cd web
   python3 -m http.server 8000
   # open http://localhost:8000
   ```

> **About tokens:** never commit a Mapbox *secret* token (starts with `sk.`). For a public demo on GitHub Pages, use a *public* token (`pk.`) restricted to your Pages URL in the Mapbox account settings.

## Data

Raw drone imagery is not included because of size. `data/example_plots.geojson` is a small illustrative layer so the map runs out of the box. <!-- If you can share processed layers from the study, add them here and describe the source, date and processing. -->

## Citation

If you use this code, please cite the paper above. GitHub shows a **"Cite this repository"** button generated from [`CITATION.cff`](CITATION.cff).

## Licence

Code: MIT ([LICENSE](LICENSE)). Figures and text: CC BY 4.0.
