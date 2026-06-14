import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll, Float, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';
import { createNoise2D } from 'simplex-noise';

function Terrain() {
  const meshRef = useRef();
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(200, 600, 100, 300);
    const pos = geo.attributes.position;
    const noise2D = createNoise2D();
    
    // Create a path down the middle by flattening x near 0
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      
      // Base noise
      let z = noise2D(x * 0.03, y * 0.03) * 15;
      z += noise2D(x * 0.1, y * 0.1) * 3;
      
      // Carve a valley in the center (x between -20 and 20)
      const distFromCenter = Math.abs(x);
      const valleyFactor = Math.min(Math.max((distFromCenter - 10) / 30, 0), 1);
      
      z *= valleyFactor; // Flattens the center path
      
      // Raise the outer edges drastically to make mountains
      z += Math.pow(Math.max(distFromCenter - 40, 0) / 15, 2) * 5;
      
      pos.setZ(i, z);
    }
    
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -10, -100]}>
      {/* Solid mesh */}
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial 
          color="#f5f1eb" 
          roughness={0.8}
          metalness={0.1}
          flatShading
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh geometry={geometry}>
        <meshBasicMaterial 
          color="#2563eb" 
          wireframe 
          transparent 
          opacity={0.15} 
        />
      </mesh>
    </group>
  );
}

function Monolith({ position, color = "#0891b2" }) {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
      meshRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh position={position} ref={meshRef} castShadow>
        <octahedronGeometry args={[4, 0]} />
        <meshPhysicalMaterial 
          color={color}
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.5}
          transmission={0.9}
          thickness={2}
        />
        {/* Inner glowing core */}
        <mesh scale={0.5}>
          <icosahedronGeometry args={[4, 1]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </mesh>
    </Float>
  );
}

function CameraRig() {
  const { camera } = useThree();
  const scroll = useScroll();

  useFrame(() => {
    // Scroll progress 0 to 1
    const p = scroll.offset;
    
    // Camera travels down the Z axis through the valley
    // Start at Z = 150, end at Z = -350
    const startZ = 150;
    const endZ = -350;
    
    const targetZ = THREE.MathUtils.lerp(startZ, endZ, p);
    
    // Smoothly interpolate camera position
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    
    // Camera looks slightly down and forward
    camera.position.y = 5;
    camera.position.x = 0;
    camera.lookAt(0, 0, camera.position.z - 50);
  });

  return null;
}

export default function Scene() {
  return (
    <>
      {/* Soft sunrise background color */}
      <color attach="background" args={['#faf8f5']} />
      
      {/* Deep atmospheric fog */}
      <fog attach="fog" args={['#faf8f5', 20, 150]} />
      
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[50, 100, -50]} 
        intensity={1.5} 
        color="#fff5e6" 
        castShadow
      />
      <pointLight position={[0, 20, 100]} intensity={2} color="#2563eb" distance={100} />
      <pointLight position={[0, 20, -100]} intensity={2} color="#0891b2" distance={100} />
      <pointLight position={[0, 20, -300]} intensity={2} color="#7c3aed" distance={100} />

      <Terrain />
      
      {/* Floating data elements scattered in the valley */}
      <Monolith position={[-15, 5, 80]} color="#2563eb" />
      <Monolith position={[15, 8, -20]} color="#0891b2" />
      <Monolith position={[-20, 15, -150]} color="#7c3aed" />
      <Monolith position={[10, 5, -280]} color="#2563eb" />

      {/* Very faint stars/particles for data atmosphere */}
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      
      <CameraRig />
    </>
  );
}
