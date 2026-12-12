
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";

function Globe() {
  const globe = useRef();

  useFrame((state, delta) => {
    if (globe.current) {
      globe.current.rotation.y += delta * 0.15;
    }
  });

  const points = Array.from({ length: 30 }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 30);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;

    return [
      2.03 * Math.sin(phi) * Math.cos(theta),
      2.03 * Math.cos(phi),
      2.03 * Math.sin(phi) * Math.sin(theta)
    ];
  });

  return (
    <Float speed={1.5} floatIntensity={0.4}>

      <group ref={globe}>

        {/* Globe Surface */}

        <mesh>
          <sphereGeometry args={[1.98, 40, 40]} />
          <meshStandardMaterial
            color="#100008"
            emissive="#8b5cf6"
            emissiveIntensity={0.08}
            roughness={0.5}
            metalness={0.6}
          />
        </mesh>

        {/* Digital Grid */}

        <mesh>
          <sphereGeometry args={[2, 32, 24]} />
          <meshBasicMaterial
            color="#a78bfa"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Connection Points */}

        {points.map((position, index) => (
          <mesh key={index} position={position}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#ff6688" />
          </mesh>
        ))}

      </group>

      {/* Orbital Rings */}

      {[0, 1, 2].map((ring) => (
        <mesh
          key={ring}
          rotation={[ring * 0.8, ring * 0.6, 0.3]}
        >
          <torusGeometry
            args={[2.4 + ring * 0.25, 0.012, 8, 100]}
          />
          <meshBasicMaterial
            color="#8b5cf6"
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}

    </Float>
  );
}

export default function ContactGlobe() {
  return (
    <div className="w-full h-[350px] md:h-[520px]">

      <Canvas
        camera={{ position: [0, 0, 9], fov: 45 }}
        dpr={[1, 1.5]}
      >

        <ambientLight intensity={0.7} />

        <pointLight
          position={[4, 4, 5]}
          color="#8b5cf6"
          intensity={30}
        />

        <Globe />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          rotateSpeed={0.5}
        />

      </Canvas>

    </div>
  );
}

