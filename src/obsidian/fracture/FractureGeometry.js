import * as THREE from "three";

export function createFractureGeometry() {
  const columns = 7;
  const rows = 5;
  const width = 12;
  const height = 7.5;

  const points = [];

  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= columns; x++) {
      const edge =
        x === 0 ||
        x === columns ||
        y === 0 ||
        y === rows;

      const jitterX = edge
        ? 0
        : Math.sin(x * 17.3 + y * 8.7) * 0.48;

      const jitterY = edge
        ? 0
        : Math.cos(x * 9.1 + y * 13.4) * 0.48;

      points.push(
        new THREE.Vector2(
          (x / columns - 0.5) * width + jitterX,
          (y / rows - 0.5) * height + jitterY
        )
      );
    }
  }

  const fragments = [];

  function createFragment(vertices, index) {
    const center = new THREE.Vector2();

    vertices.forEach(v => center.add(v));
    center.divideScalar(vertices.length);

    const positions = [];
    const uv = [];

    vertices.forEach(v => {
      positions.push(
        v.x - center.x,
        v.y - center.y,
        0
      );

      uv.push(
        v.x / width + 0.5,
        v.y / height + 0.5
      );
    });

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
      "uv",
      new THREE.Float32BufferAttribute(uv, 2)
    );

    geometry.computeVertexNormals();

    return {
      geometry,

      origin: new THREE.Vector3(
        center.x,
        center.y,
        0
      ),

      destination: new THREE.Vector3(
        center.x * 1.65,
        center.y * 1.65,
        Math.sin(index * 2.4) * 3
      ),

      rotation: new THREE.Euler(
        Math.sin(index * 1.7) * 0.8,
        Math.cos(index * 2.3) * 1.2,
        Math.sin(index * 0.8) * 0.5
      ),

      delay: (index % 9) * 0.045,

      textureIndex: index % 5
    };
  }

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const a = points[y * (columns + 1) + x];
      const b = points[y * (columns + 1) + x + 1];
      const c = points[(y + 1) * (columns + 1) + x];
      const d = points[(y + 1) * (columns + 1) + x + 1];

      if ((x + y) % 2 === 0) {
        fragments.push(
          createFragment([a, b, d], fragments.length)
        );

        fragments.push(
          createFragment([a, d, c], fragments.length)
        );
      } else {
        fragments.push(
          createFragment([a, b, c], fragments.length)
        );

        fragments.push(
          createFragment([b, d, c], fragments.length)
        );
      }
    }
  }

  return fragments;
}
