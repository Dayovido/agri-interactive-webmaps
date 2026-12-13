# Interactive farm maps from drone imagery (Mapbox GL JS)

Web maps for Niigata University's Muramatsu Station farm, built from UAV multispectral imagery and Mapbox, from:

> Ajayi, A.D., Boiarskii, B., Aoyagi, K., Hasegawa, H. (2024). Utilizing MapBox API, Java, and ICT in the creation of agricultural interactive maps for improved farm management and decision-making. *AIMS Agriculture and Food*, 9(2), 393–410. https://doi.org/10.3934/agrfood.2024023

![Drone true-colour layer with field outlines](docs/figures/truecolor_plots.png)

The maps let a farm manager:

- **see field details on hover** (plot number, size, crop, test schedule),
- **switch between drone layers**: true colour and NDVI from two flights (2 and 24 August 2022),
- **swipe between the two NDVI dates** to see how the crops changed.

## Live demo

https://dayovido.github.io/agri-interactive-webmaps/web/ <!-- active once GitHub Pages and the Mapbox token are set up -->

## Workflow

```
DJI Matrice 100 + MicaSense RedEdge ─► Agisoft Metashape ─► orthomosaic, DEM
                                                          │
                                              QGIS: NDVI, true colour, field polygons (GeoJSON)
                                                          │
                                  Mapbox Studio: tilesets + styles ─► Mapbox GL JS web map
```

## Repository layout

| Path | Contents |
|---|---|
| `web/` | Rebuilt web map: `index.html` (hover pop-ups + layer switch), `compare.html` (swipe), `style.css`, `config.example.js` |
| `original/` | The three code examples exactly as published in the paper (JSFiddle), kept for the record |
| `data/` | Field boundaries for the station's 19 fields (`muramatsu.geojson`) and data notes |
| `docs/figures/` | Map screenshots |

### Original vs rebuilt code

The paper's code was published as three JSFiddle examples ([pop-up on hover](https://jsfiddle.net/moooris/m8a7bet9/47/), [swipe between maps](https://jsfiddle.net/moooris/vjk0mxsn/2/), [change map style](https://jsfiddle.net/moooris/zjpwtuv5/25/)). Copies are in `original/` with the Mapbox token removed. They load map styles from the original Mapbox account used for the paper.

`web/` combines the same three functions into one small site that runs from my own Mapbox account, on Mapbox GL JS v3. Changes from the original: hover highlighting now works for any GeoJSON (`generateId`), the field layer survives style switches, and the access token, style IDs and layer names live in one config file.

The implementation is client-side **JavaScript** (Mapbox GL JS), HTML and CSS.

## Run it locally

```bash
python3 -m http.server 8000      # from the repository root
# open http://localhost:8000/web/
```

Map settings (Mapbox token, style IDs, layer names, start position) are in `web/config.js`. The token there is a **public** Mapbox token restricted to `https://dayovido.github.io/*`, so it only works on the live site. To run locally, add `http://localhost:*` to its allowed URLs, or put your own public token in the file. Never use a secret (`sk.`) token.

## Credits

| Contribution | People |
|---|---|
| Conceptualisation | H. Hasegawa, B. Boiarskii |
| Methodology | A.D. Ajayi, B. Boiarskii |
| Software | A.D. Ajayi, K. Aoyagi, B. Boiarskii |
| Drone data and curation | B. Boiarskii; Laboratory for Bioproduction and Machinery, Niigata University |
| Supervision | H. Hasegawa |

Original code and lab page: https://www.agr.niigata-u.ac.jp/~bpm/muramatsu.html

## Citation

Please cite the paper above. GitHub's **"Cite this repository"** button uses [`CITATION.cff`](CITATION.cff).

## Licence

Code in `web/`: MIT ([LICENSE](LICENSE)). Code in `original/` is reproduced from the openly shared examples cited in the article; rights stay with its authors. Map screenshots include Mapbox basemap imagery (© Mapbox, © Maxar) and are shown for illustration only.
