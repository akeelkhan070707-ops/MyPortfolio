import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import {
  COUNT,
  createOriginGeometry
} from "./OriginGeometry";

const ease = (x) => {
  const t = THREE.MathUtils.clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

export default function OriginScene() {
  const mesh = useRef();
  const group = useRef();
  const elapsed = useRef(0);

  const fragments = useMemo(
    createOriginGeometry,
    []
  );

  const dummy = useMemo(
    () => new THREE.Object3D(),
    []
  );

  const position = useMemo(
    () => new THREE.Vector3(),
    []
  );

  useFrame((state, delta) => {
    if (!mesh.current || !group.current) return;

    elapsed.current += delta;
    const t = elapsed.current / 1.4;

    fragments.forEach((fragment, i) => {
      let scale = 0.16;

      if (t < 0.9) {
        position.lerpVectors(
          fragment.origin,
          fragment.scattered,
          ease(t / 0.9)
        );

        scale *= ease(t / 0.4);
      } else if (t < 1.8) {
        position.lerpVectors(
          fragment.scattered,
          fragment.sculpture,
          ease((t - 0.9) / 0.9)
        );
      } else if (t < 2.8) {
        position.lerpVectors(
          fragment.sculpture,
          fragment.monogram,
          ease((t - 1.8) / 1)
        );
      } else if (t < 3.4) {
        position.copy(fragment.monogram);
      } else {
        position.lerpVectors(
          fragment.monogram,
          fragment.portal,
          ease((t - 3.4) / 0.9)
        );
      }

      dummy.position.copy(position);

      const spin = 1 - ease((t - 1.8) / 1);

      dummy.rotation.set(
        fragment.rotation.x * spin,
        fragment.rotation.y * spin,
        fragment.rotation.z * spin
      );

      dummy.scale.set(
        scale,
        scale,
        scale * 0.85
      );

      dummy.updateMatrix();

      mesh.current.setMatrixAt(
        i,
        dummy.matrix
      );
    });

    mesh.current.instanceMatrix.needsUpdate = true;

    group.current.rotation.y =
      Math.sin(t * 1.4) *
      0.65 *
      (1 - ease((t - 1.8) / 1));

    group.current.rotation.z =
      Math.sin(t) *
      0.15 *
      (1 - ease((t - 1.8) / 1));

    state.camera.position.z =
      10 - ease((t - 4.05) / 0.65) * 12;

    state.camera.lookAt(
      0,
      0,
      state.camera.position.z - 10
    );
  });

  return (
    <>
      <ambientLight intensity={0.65} />

      <directionalLight
        position={[4, 5, 6]}
        intensity={2}
        color="#dde7f3"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={3.5}
          position={[0, 5, 2]}
          scale={[8, 2, 1]}
        />

        <Lightformer
          intensity={2.5}
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[3, 6, 1]}
        />

        <Lightformer
          intensity={2}
          color="#b7c9e5"
          position={[5, 2, -3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 6, 1]}
        />
      </Environment>

      <group ref={group}>
        <instancedMesh
          ref={mesh}
          args={[undefined, undefined, COUNT]}
          frustumCulled={false}
        >
          <boxGeometry args={[1, 1, 1]} />

          <meshPhysicalMaterial
            color="#a9b7c9"
            metalness={0.92}
            roughness={0.26}
            clearcoat={0.35}
            envMapIntensity={1.2}
          />
        </instancedMesh>
      </group>
    </>
  );
}

