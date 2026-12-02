const test = require('node:test');
const assert = require('node:assert');
const { polygonSmooth } = require('./');

test('one pass keeps the mark and lengthens the ring', () => {
  const poly = { type: 'Feature', properties: { name: 'mark' }, geometry: { type: 'Polygon', coordinates: [[[0, 0], [2, 0], [1, 2], [0, 0]]] } };
  const out = polygonSmooth(poly);
  const ring = out.features[0].geometry.coordinates[0];
  assert.equal(out.features[0].properties.name, 'mark');
  assert.ok(ring.length > 4);
  assert.deepEqual(ring[0], ring[ring.length - 1]);
  assert.deepEqual(poly.geometry.coordinates[0][0], [0, 0]);
});
