import * as THREE from "three";

export const COUNT = 420;

function sampleSegments(segments, count) {
  const lengths = segments.map(([a, b]) =>
    new THREE.Vector3(...a).distanceTo(
      new THREE.Vector3(...b)
    )
  );

  const total = lengths.reduce((a, b) => a + b, 0);

  return Array.from({ length: count }, (_, i) => {
    let distance = ((i + 0.5) / count) * total;
    let index = 0;

    while (
      index < lengths.length - 1 &&
      distance > lengths[index]
    ) {
      distance -= lengths[index];
      index++;
    }

    const [a, b] = segments[index];

    return new THREE.Vector3(...a).lerp(
      new THREE.Vector3(...b),
      distance / lengths[index]
    );
  });
}

export function createOriginGeometry() {
  const monogram = sampleSegments([
    [[-2.4, -1.5, 0], [-1.3, 1.5, 0]],
    [[-1.3, 1.5, 0], [-0.2, -1.5, 0]],
    [[-1.95, -0.3, 0], [-0.65, -0.3, 0]],
    [[0.45, -1.5, 0], [0.45, 1.5, 0]],
    [[0.45, -0.05, 0], [2.3, 1.5, 0]],
    [[0.45, -0.05, 0], [2.3, -1.5, 0]]
  ], COUNT);

  const portalSegments = [];

  for (let layer = 0; layer < 7; layer++) {
    const s = 2.8 - layer * 0.23;
    const z = -layer * 1.25;

    portalSegments.push(
      [[-s, -s, z], [s, -s, z]],
      [[s, -s, z], [s, s, z]],
      [[s, s, z], [-s, s, z]],
      [[-s, s, z], [-s, -s, z]]
    );
  }

  const portal = sampleSegments(
    portalSegments,
    COUNT
  );

  return Array.from({ length: COUNT }, (_, i) => {
    const angle = i * 2.399963;
    const radius = 2.2 + Math.sin(i * 1.7) * 0.8;

    return {
      origin: new THREE.Vector3(0, 0, 0),

      scattered: new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        Math.sin(i * 2.31) * 1.8
      ),

      sculpture: new THREE.Vector3(
        Math.cos(angle) * 1.7,
        Math.sin(angle) * 1.7,
        Math.sin(angle * 2) * 0.9
      ),

      monogram: monogram[i],
      portal: portal[i],

      rotation: new THREE.Euler(
        Math.sin(i) * Math.PI,
        Math.cos(i * 2) * Math.PI,
        angle
      )
    };
  });
}
