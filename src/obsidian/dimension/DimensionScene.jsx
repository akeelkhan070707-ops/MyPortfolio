import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer
} from "@react-three/drei";

import * as THREE from "three";

import {
  vertices,
  edges,
  project4D,
  smooth
} from "./DimensionMath";

export default function DimensionScene({ onReady }) {
  const beams = useRef([]);
  const joints = useRef([]);
  const sculpture = useRef();
  const started = useRef(null);

  const up = useMemo(
    () => new THREE.Vector3(0, 1, 0),
    []
  );

  const direction = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const material = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: "#b7c9dc",
      metalness: 0.95,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.6
    }),
    []
  );

  const jointMaterial = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: "#dde7f3",
      metalness: 0.9,
      roughness: 0.15,
      clearcoat: 1,
      envMapIntensity: 1.4
    }),
    []
  );

  useFrame((state) => {
    if (started.current === null) {
      started.current = performance.now();
      onReady?.();
    }

    const t =
      (performance.now() - started.current) / 1000;

    const entrance = smooth(t / 0.9);
    const expansion = smooth((t - 2.6) / 1.2);

    const rotationTime = t * 0.95 + 0.25;

    const points = vertices.map(vertex =>
      project4D(vertex, rotationTime)
    );

    const size =
      (0.25 + entrance * 0.75) *
      (1 + expansion * 3.5);

    edges.forEach(([a, b], index) => {
      const beam = beams.current[index];

      if (!beam) return;

      const start = points[a];
      const end = points[b];

      direction.subVectors(end, start);

      beam.position
        .addVectors(start, end)
        .multiplyScalar(0.5);

      beam.quaternion.setFromUnitVectors(
        up,
        direction.clone().normalize()
      );

      beam.scale.set(
        1,
        direction.length(),
        1
      );
    });

    points.forEach((point, index) => {
      if (joints.current[index]) {
        joints.current[index].position.copy(point);
      }
    });

    if (sculpture.current) {
      sculpture.current.scale.setScalar(size);

      sculpture.current.rotation.set(
        0.18 + Math.sin(t * 0.5) * 0.12,
        t * 0.23,
        Math.sin(t * 0.4) * 0.1
      );
    }

    const aspect =
      state.size.width / state.size.height;

    const distance = Math.max(
      9,
      8 / aspect
    );

    state.camera.position.set(
      Math.sin(t * 0.4) * 0.65,
      0.5 - expansion * 0.5,
      distance - expansion * 2.5
    );

    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.45} />

      <directionalLight
        position={[5, 6, 7]}
        intensity={2.5}
        color="#dde7f3"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={5}
          position={[0, 5, 3]}
          scale={[12, 2, 1]}
        />

        <Lightformer
          intensity={3}
          position={[-6, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[3, 8, 1]}
        />

        <Lightformer
          intensity={2}
          position={[6, 2, -3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 8, 1]}
          color="#b7c9e5"
        />
      </Environment>

      <group ref={sculpture}>
        {edges.map((edge, index) => (
          <mesh
            key={`edge-${index}`}
            ref={element => {
              beams.current[index] = element;
            }}
            material={material}
          >
            <boxGeometry
              args={[0.14, 1, 0.14]}
            />
          </mesh>
        ))}

        {vertices.map((vertex, index) => (
          <mesh
            key={`joint-${index}`}
            ref={element => {
              joints.current[index] = element;
            }}
            material={jointMaterial}
          >
            <sphereGeometry
              args={[0.075, 16, 12]}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

