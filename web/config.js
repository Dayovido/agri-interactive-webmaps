// Mapbox settings for the web map.
//
// TOKEN: a PUBLIC token (starts with "pk."), restricted in your Mapbox account
//   (Access tokens -> URL restrictions) to https://dayovido.github.io/*
//   Never put a secret "sk." token here.
// LAYERS: Mapbox Studio style IDs. The first layer loads first; the first two
//   are used on the swipe-compare page. Edit the labels to match each style.
const CONFIG = {
  token: 'pk.eyJ1IjoiZGF5b3ZpZG8iLCJhIjoiY214bWJmdG82MDE2cDMwcHBzenJnbmxuOCJ9.L2zV-pQeCN9HklCvLTZkTQ',
  center: [139.1938, 37.6925],   // Niigata University Muramatsu Station
  zoom: 16.8,
  layers: [
    { label: 'True colour', style: 'mapbox://styles/dayovido/cl9gg7lgl000v15l9sxosgbg1' },
    { label: 'NDVI (1)', style: 'mapbox://styles/dayovido/cl8y73z9q000h15ljlazazvm9' },
    { label: 'NDVI (2)', style: 'mapbox://styles/dayovido/cl8y7bc86001l15mzf8idrw2l' }
  ],
  plots: '../data/muramatsu.geojson'   // field boundaries with a "description" property
};
