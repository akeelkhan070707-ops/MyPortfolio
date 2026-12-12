import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  useTexture
} from "@react-three/drei";
import * as THREE from "three";
import { createFractureGeometry } from "./FractureGeometry";

const clamp = value => Math.max(0, Math.min(1, value));

function ease(value) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

export default function FractureScene({ onReady, playing, startedAt }) {
  const fragments = useMemo(
    () => createFractureGeometry(),
    []
  );

  const textures = useTexture([
    "/fracture/home.jpg",
    "/fracture/about.jpg",
    "/fracture/skills.jpg",
    "/fracture/projects.jpg",
    "/fracture/contact.jpg"
  ]);

  const meshes = useRef([]);
  const edges = useRef([]);
  const notified = useRef(false);
  const group = useRef();

  const outlines = useMemo(
    () => fragments.map(
      fragment => new THREE.EdgesGeometry(fragment.geometry)
    ),
    [fragments]
  );

  useFrame((state, delta) => {
    if (!notified.current) {
      notified.current = true;
      onReady?.();
    }
    

    const t = playing
      ? Math.max(0, (performance.now() - startedAt) / 1000)
      : 0;

    const reveal = ease((t - 2.0) / 1.5);
    const exit = ease((t - 4.9) / 1.6);

    fragments.forEach((fragment, index) => {
      const mesh = meshes.current[index];

      if (!mesh) return;

      const impact = clamp(
        (t - 2.0 - fragment.delay * 0.4) / 1.7
      );

      const separation = 1 - Math.pow(1 - impact, 4);

      mesh.position.lerpVectors(
        fragment.origin,
        fragment.destination,
        separation
      );

      mesh.position.x += fragment.origin.x * exit * 3.5;
      mesh.position.y += fragment.origin.y * exit * 3.5;

      mesh.position.z +=
        Math.sin(t * 1.5 + index) * separation * 0.15;

      mesh.rotation.set(
        fragment.rotation.x * separation * 1.8 + exit * 1.2,
        fragment.rotation.y * separation * 1.6 + exit * 1.8,
        fragment.rotation.z * separation
      );

      mesh.scale.setScalar(
        1 - separation * 0.06 - exit * 0.12
      );

      const material = mesh.material;

      material.color.setRGB(
        0.12 + reveal * 0.88,
        0.14 + reveal * 0.86,
        0.17 + reveal * 0.83
      );

      material.metalness = 0.95 - reveal * 0.8;
      material.roughness = 0.22 + reveal * 0.25;
      material.opacity = 1 - exit;

      if (edges.current[index]) {
        edges.current[index].material.opacity =
          ease((t - 0.7 - fragment.delay * 2) / 0.5) *
          (1 - exit) * 0.55;
      }
    });

    if (group.current) {
      group.current.rotation.y =
        Math.sin(t * 0.7) * 0.08 * reveal;
    }

    const aspect = state.size.width / state.size.height;
    const distance = Math.max(9.5, 14.5 / aspect);

    state.camera.position.z =
      distance - ease((t - 4.9) / 1.6) * 2;

    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[4, 6, 8]}
        intensity={2}
        color="#dde7f3"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={4}
          position={[0, 5, 3]}
          scale={[12, 2, 1]}
        />

        <Lightformer
          intensity={2.5}
          position={[-6, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[3, 8, 1]}
        />

        <Lightformer
          intensity={2}
          position={[6, 2, -3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 6, 1]}
          color="#b7c9e5"
        />
      </Environment>

      <group ref={group}>
        {fragments.map((fragment, index) => (
          <mesh
            key={index}
            ref={element => {
              meshes.current[index] = element;
            }}
            geometry={fragment.geometry}
            position={fragment.origin}
          >
            <meshPhysicalMaterial
              map={textures[fragment.textureIndex]}
              color="#20252c"
              metalness={0.95}
              roughness={0.22}
              clearcoat={0.6}
              envMapIntensity={1.2}
              side={THREE.DoubleSide}
              transparent
            />

            <lineSegments
              ref={element => {
                edges.current[index] = element;
              }}
              geometry={outlines[index]}
            >
              <lineBasicMaterial
                color="#dde7f3"
                transparent
                opacity={0}
              />
            </lineSegments>
          </mesh>
        ))}
      </group>
    </>
  );
}



