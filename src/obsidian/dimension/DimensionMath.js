import * as THREE from "three";

export const vertices = Array.from(
  { length: 16 },
  (_, i) => [
    i & 1 ? 1 : -1,
    i & 2 ? 1 : -1,
    i & 4 ? 1 : -1,
    i & 8 ? 1 : -1
  ]
);

export const edges = [];

for (let i = 0; i < 16; i++) {
  for (let axis = 0; axis < 4; axis++) {
    const j = i ^ (1 << axis);

    if (i < j) {
      edges.push([i, j]);
    }
  }
}

export const faces = [];

for (let a = 0; a < 4; a++) {
  for (let b = a + 1; b < 4; b++) {
    for (let i = 0; i < 16; i++) {
      if ((i & (1 << a)) || (i & (1 << b))) {
        continue;
      }

      faces.push([
        i,
        i ^ (1 << a),
        i ^ (1 << a) ^ (1 << b),
        i ^ (1 << b)
      ]);
    }
  }
}

function rotatePlane(point, a, b, angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);

  const x = point[a];
  const y = point[b];

  point[a] = x * c - y * s;
  point[b] = x * s + y * c;
}

export function project4D(vertex, time) {
  const point = [...vertex];

  rotatePlane(point, 0, 3, time * 0.85);
  rotatePlane(point, 1, 3, time * 0.55);
  rotatePlane(point, 2, 3, time * 0.35);
  rotatePlane(point, 0, 1, time * 0.20);

  const distance = 3.5;
  const perspective = distance / (distance - point[3]);

  return new THREE.Vector3(
    point[0] * perspective,
    point[1] * perspective,
    point[2] * perspective
  );
}

export function smooth(value) {
  const t = THREE.MathUtils.clamp(value, 0, 1);

  return t * t * (3 - 2 * t);
}
