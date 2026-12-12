import * as THREE from "three";

export function createGravityArchitecture() {
  const structures = [];
  const layers = 12;
  const size = 5.3;
  const thickness = 0.28;

  for (let layer = 0; layer < layers; layer++) {
    const depth = 3 - layer * 3;

    const beams = [
      {
        position: [-size / 2, 0, depth],
        dimensions: [thickness, size, 0.55]
      },
      {
        position: [size / 2, 0, depth],
        dimensions: [thickness, size, 0.55]
      },
      {
        position: [0, size / 2, depth],
        dimensions: [size, thickness, 0.55]
      },
      {
        position: [0, -size / 2, depth],
        dimensions: [size, thickness, 0.55]
      }
    ];

    beams.forEach((beam, side) => {
      const index = layer * 4 + side;

      const target = new THREE.Vector3(
        ...beam.position
      );

      const initial = target.clone().add(
        new THREE.Vector3(
          Math.sin(index * 2.17) * 5,
          Math.cos(index * 1.83) * 4,
          Math.sin(index * 0.73) * 5
        )
      );

      const initialRotation = new THREE.Quaternion()
        .setFromEuler(
          new THREE.Euler(
            Math.sin(index * 1.71) * Math.PI / 2,
            Math.cos(index * 2.37) * Math.PI / 2,
            Math.sin(index * 0.91) * Math.PI
          )
        );

      structures.push({
        id: index,
        layer,
        side,
        dimensions: beam.dimensions,
        initial,
        target,
        initialRotation,
        targetRotation: new THREE.Quaternion(),
        delay: layer * 0.035,
        metallic: side % 2 === 0
      });
    });
  }

  return structures;
}

export function createGravitySteps() {
  const steps = [];

  for (let i = 0; i < 16; i++) {
    steps.push({
      position: [
        0,
        i * 0.24 - 2.4,
        -i * 0.42
      ],
      dimensions: [3.5, 0.2, 0.4]
    });
  }

  return steps;
}

export function smooth(value) {
  const t = THREE.MathUtils.clamp(value, 0, 1);

  return t * t * (3 - 2 * t);
}

export function cinematicEase(value) {
  const t = THREE.MathUtils.clamp(value, 0, 1);

  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
