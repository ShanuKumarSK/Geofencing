import * as turf from "@turf/turf";

export function isInsideCircle(point, center, radius) {
  const dx = point.lat - center.lat;
  const dy = point.lng - center.lng;

  const distance = Math.sqrt(dx * dx + dy * dy) * 111000;

  return distance <= radius;
}

export function isInsidePolygon(point, polygon) {
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0];
    const yi = polygon[i][1];

    const xj = polygon[j][0];
    const yj = polygon[j][1];

    const intersect =
      yi > point.lng !== yj > point.lng &&
      point.lat <
        ((xj - xi) * (point.lng - yi)) / (yj - yi) + xi;

    if (intersect) inside = !inside;
  }

  return inside;
}

export function createPolygonBuffer(points, bufferMeters) {

  const polygon = turf.polygon([
    points.map(p => [p[1], p[0]])
  ]);

  const buffered = turf.buffer(polygon, bufferMeters, {
    units: "meters"
  });

  return buffered.geometry.coordinates[0].map(
    c => [c[1], c[0]]
  );
}

export function createLineBuffer(points, bufferMeters) {

  const line = turf.lineString(
    points.map(p => [p[1], p[0]])
  );

  const buffered = turf.buffer(line, bufferMeters, {
    units: "meters"
  });

  return buffered.geometry.coordinates[0].map(
    c => [c[1], c[0]]
  );
}