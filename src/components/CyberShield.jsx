
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Shield() {
  const group = useRef();

  const shape = useMemo(() => {
    const s = new THREE.Shape();

    s.moveTo(0, 1.8);
    s.lineTo(1.5, 1.2);
    s.lineTo(1.3, -0.4);
    s.quadraticCurveTo(1, -1.4, 0, -2);
    s.quadraticCurveTo(-1, -1.4, -1.3, -0.4);
    s.lineTo(-1.5, 1.2);
    s.closePath();

    return s;
  }, []);

  useFrame((state) => {
    group.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.7) * 0.45;
  });

  return (
    <Float speed={1.5} floatIntensity={0.6}>
      <group ref={group}>

        {/* Shield Body */}

        <mesh>
          <extrudeGeometry
            args={[
              shape,
              {
                depth: 0.25,
                bevelEnabled: true,
                bevelThickness: 0.08,
                bevelSize: 0.08,
                bevelSegments: 3
              }
            ]}
          />

          <meshStandardMaterial
            color="#180008"
            metalness={0.8}
            roughness={0.25}
            emissive="#8b5cf6"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Glowing Shield Outline */}

        <mesh position={[0, 0, 0.35]}>
          <shapeGeometry args={[shape]} />

          <meshBasicMaterial
            color="#a78bfa"
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Lock Body */}

        <mesh position={[0, -0.3, 0.5]}>
          <boxGeometry args={[0.95, 0.8, 0.2]} />

          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={1}
          />
        </mesh>

        {/* Lock Handle */}

        <mesh position={[0, 0.25, 0.5]}>
          <torusGeometry
            args={[0.35, 0.08, 12, 40, Math.PI]}
          />

          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={1}
          />
        </mesh>

        {/* Keyhole */}

        <mesh position={[0, -0.25, 0.62]}>
          <circleGeometry args={[0.09, 24]} />
          <meshBasicMaterial color="#050305" />
        </mesh>

        <mesh position={[0, -0.4, 0.62]}>
          <planeGeometry args={[0.08, 0.25]} />
          <meshBasicMaterial color="#050305" />
        </mesh>

        {/* Energy Rings */}

        {[2.2, 2.5, 2.8].map((radius, i) => (
          <mesh
            key={radius}
            rotation={[i * 0.8, i * 0.5, 0]}
          >
            <torusGeometry args={[radius, 0.012, 8, 80]} />

            <meshBasicMaterial
              color="#8b5cf6"
              transparent
              opacity={0.3}
            />
          </mesh>
        ))}

      </group>
    </Float>
  );
}

export default function CyberShield() {
  return (
    <div className="w-full h-[350px] md:h-[480px]">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 45 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.8} />

        <pointLight
          position={[4, 4, 5]}
          color="#8b5cf6"
          intensity={35}
        />

        <pointLight
          position={[-4, 2, 4]}
          color="#ffffff"
          intensity={15}
        />

        <Shield />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
        />
      </Canvas>
    </div>
  );
}

