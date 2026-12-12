import * as THREE from "three";

export function createGlassGeometry() {
  const fragments = [];
  const spokes = 26;
  const rings = 5;

  const width = 14;
  const height = 9;

  const points = [];

  for (let ring = 0; ring < rings; ring++) {
    const layer = [];

    for (let i = 0; i < spokes; i++) {
      const angle =
        (i / spokes) * Math.PI * 2 +
        Math.sin(i * 8.37) * 0.065;

      const radius =
        ((ring + 1) / rings) *
        (1 + Math.sin(i * 3.7 + ring * 2.1) * 0.13);

      const dx = Math.cos(angle);
      const dy = Math.sin(angle);

      const boundary = Math.min(
        width / 2 / Math.max(Math.abs(dx), 0.0001),
        height / 2 / Math.max(Math.abs(dy), 0.0001)
      );

      const distance =
        ring === rings - 1
          ? boundary
          : boundary * radius;

      layer.push(
        new THREE.Vector2(
          dx * distance,
          dy * distance
        )
      );
    }

    points.push(layer);
  }

  function makeShard(vertices, index) {
    const center = new THREE.Vector2();

    vertices.forEach(v => center.add(v));
    center.divideScalar(vertices.length);

    const shape = new THREE.Shape();

    vertices.forEach((v, i) => {
      const x = v.x - center.x;
      const y = v.y - center.y;

      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });

    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(
      shape,
      {
        depth: 0.035,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 1,
        steps: 1
      }
    );

    geometry.computeVertexNormals();

    const distance = center.length();

    const direction = new THREE.Vector3(
      center.x,
      center.y,
      0
    ).normalize();

    return {
      geometry,

      origin: new THREE.Vector3(
        center.x,
        center.y,
        0
      ),

      velocity: new THREE.Vector3(
        direction.x * (1.8 + Math.abs(Math.sin(index)) * 3),
        direction.y * 2.8 + Math.cos(index * 1.7),
        1.2 + Math.abs(Math.sin(index * 2.1)) * 3
      ),

      spin: new THREE.Vector3(
        Math.sin(index * 1.8) * 2.5,
        Math.cos(index * 2.4) * 3.2,
        Math.sin(index * 0.9) * 1.5
      ),

      crackDelay: distance * 0.09,
      breakDelay: distance * 0.025
    };
  }

  const center = new THREE.Vector2(0, 0);

  for (let i = 0; i < spokes; i++) {
    const next = (i + 1) % spokes;

    fragments.push(
      makeShard(
        [center, points[0][i], points[0][next]],
        fragments.length
      )
    );

    for (let ring = 1; ring < rings; ring++) {
      fragments.push(
        makeShard(
          [
            points[ring - 1][i],
            points[ring][i],
            points[ring][next],
            points[ring - 1][next]
          ],
          fragments.length
        )
      );
    }
  }

  return fragments;
}
