import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { createGlassGeometry } from "./GlassGeometry";

export default function GlassScene({ onReady }) {
  const fragments = useMemo(
    () => createGlassGeometry(),
    []
  );

  const meshes = useRef([]);
  const cracks = useRef([]);
  const glass = useRef();
  const group = useRef();
  const started = useRef(null);

  const outlines = useMemo(
    () => fragments.map(
      fragment => new THREE.EdgesGeometry(fragment.geometry)
    ),
    [fragments]
  );

  useFrame((state) => {
    if (started.current === null) {
      started.current = performance.now();
      onReady?.();
    }

    const t = (performance.now() - started.current) / 1000;

    const aspect = state.size.width / state.size.height;

    const distance = Math.min(
      9 / (2 * Math.tan(THREE.MathUtils.degToRad(24))),
      14 / (2 * aspect * Math.tan(THREE.MathUtils.degToRad(24)))
    );

    state.camera.position.set(0, 0, distance * 0.96);
    state.camera.lookAt(0, 0, 0);

    if (glass.current) {
      glass.current.material.opacity =
        t < 2 ? 1 : 0;

      glass.current.visible = t < 2;
    }

    fragments.forEach((fragment, index) => {
      const mesh = meshes.current[index];
      const crack = cracks.current[index];

      if (!mesh || !crack) return;

      const crackProgress = THREE.MathUtils.clamp(
        (t - 0.8 - fragment.crackDelay) / 0.22,
        0,
        1
      );

      const age = Math.max(
        0,
        t - 2 - fragment.breakDelay
      );

      mesh.visible = t >= 2;

      mesh.position.set(
        fragment.origin.x + fragment.velocity.x * age,
        fragment.origin.y +
          fragment.velocity.y * age -
          2.1 * age * age,
        fragment.velocity.z * age
      );

      mesh.rotation.set(
        fragment.spin.x * age,
        fragment.spin.y * age,
        fragment.spin.z * age
      );

      const fade = 1 - THREE.MathUtils.smoothstep(
        t,
        4.2,
        5.5
      );

      mesh.material.opacity = fade * 0.78;

      crack.position.copy(mesh.position);
      crack.rotation.copy(mesh.rotation);

      crack.material.opacity =
        t < 2
          ? crackProgress * 0.85
          : fade * 0.45;

      mesh.visible =
        mesh.visible &&
        fade > 0 &&
        mesh.position.z < distance - 0.4;
    });
  });

  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[3, 6, 5]}
        intensity={3}
        color="#e4efff"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={5}
          position={[0, 5, 3]}
          scale={[14, 1.5, 1]}
        />

        <Lightformer
          intensity={3}
          position={[-6, 0, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[2, 10, 1]}
        />

        <Lightformer
          intensity={2}
          position={[6, 2, -3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[3, 8, 1]}
          color="#b7c9e5"
        />
      </Environment>

      <mesh ref={glass} position={[0, 0, -0.025]}>
        <planeGeometry args={[14, 9]} />

        <meshPhysicalMaterial
          color="#080b10"
          metalness={0.65}
          roughness={0.13}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={0.85}
          transparent
        />
      </mesh>

      <group ref={group}>
        {fragments.map((fragment, index) => (
          <mesh
            key={`glass-${index}`}
            ref={element => {
              meshes.current[index] = element;
            }}
            geometry={fragment.geometry}
            position={fragment.origin}
            visible={false}
          >
            <meshPhysicalMaterial
              color="#b7c9dc"
              metalness={0.18}
              roughness={0.055}
              transmission={0.85}
              thickness={0.08}
              ior={1.5}
              clearcoat={1}
              clearcoatRoughness={0.025}
              envMapIntensity={1.6}
              transparent
              opacity={0.78}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}

        {fragments.map((fragment, index) => (
          <lineSegments
            key={`crack-${index}`}
            ref={element => {
              cracks.current[index] = element;
            }}
            geometry={outlines[index]}
            position={fragment.origin}
          >
            <lineBasicMaterial
              color="#e0edff"
              transparent
              opacity={0}
              depthWrite={false}
            />
          </lineSegments>
        ))}
      </group>
    </>
  );
}
