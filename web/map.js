// Interactive farm map: hover pop-ups, swipe comparison and style switching.
// Requires config.js (copied from config.example.js) defining MAPBOX_TOKEN.

if (typeof MAPBOX_TOKEN === 'undefined') {
  alert('Missing config.js: copy config.example.js to config.js and add your Mapbox token.');
}
mapboxgl.accessToken = MAPBOX_TOKEN;

const CENTER = [139.0364, 37.9161]; // TODO: set to your study farm [longitude, latitude]
const ZOOM = 16;
const DATA_URL = '../data/example_plots.geojson';

// Two attributes to compare side by side (edit to match your GeoJSON properties).
const LEFT_FIELD = 'ndvi_date1';
const RIGHT_FIELD = 'ndvi_date2';

function makeMap(container, style) {
  return new mapboxgl.Map({ container, style, center: CENTER, zoom: ZOOM });
}

function addPlots(map, field) {
  if (!map.getSource('plots')) {
    map.addSource('plots', { type: 'geojson', data: DATA_URL });
  }
  map.addLayer({
    id: 'plots-fill',
    type: 'fill',
    source: 'plots',
    paint: {
      'fill-color': [
        'interpolate', ['linear'], ['get', field],
        0.2, '#d7191c', 0.4, '#fdae61', 0.6, '#a6d96a', 0.8, '#1a9641'
      ],
      'fill-opacity': 0.7
    }
  });
  map.addLayer({
    id: 'plots-line', type: 'line', source: 'plots',
    paint: { 'line-color': '#ffffff', 'line-width': 1 }
  });

  // "Display popup on hover"
  const popup = new mapboxgl.Popup({ closeButton: false, closeOnClick: false });
  map.on('mousemove', 'plots-fill', (e) => {
    map.getCanvas().style.cursor = 'pointer';
    const p = e.features[0].properties;
    popup.setLngLat(e.lngLat)
      .setHTML(`<strong>Plot ${p.plot_id}</strong><br>Crop: ${p.crop}<br>${field}: ${Number(p[field]).toFixed(2)}`)
      .addTo(map);
  });
  map.on('mouseleave', 'plots-fill', () => {
    map.getCanvas().style.cursor = '';
    popup.remove();
  });
}

const startStyle = document.getElementById('style-select').value;
const before = makeMap('before', startStyle);
const after = makeMap('after', startStyle);

before.on('style.load', () => addPlots(before, LEFT_FIELD));
after.on('style.load', () => addPlots(after, RIGHT_FIELD));

// "Swipe between maps"
new mapboxgl.Compare(before, after, '#comparison-container', { orientation: 'vertical' });

// "Change a map's style" (layers are re-added on style.load above)
document.getElementById('style-select').addEventListener('change', (e) => {
  before.setStyle(e.target.value);
  after.setStyle(e.target.value);
});
