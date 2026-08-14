'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FacialMesh() {
  const meshRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  // Create facial landmark points (simplified face mesh)
  const landmarks = []
  for (let i = 0; i < 68; i++) {
    const theta = (i / 68) * Math.PI * 2
    const phi = Math.acos(1 - 2 * (i / 68))
    const r = 1.5
    landmarks.push([
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta) * 0.8,
      r * Math.cos(phi),
    ])
  }

  return (
    <group ref={meshRef}>
      {/* Wireframe face mesh */}
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial
          color="#00FF87"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Facial landmark points */}
      {landmarks.map((point, i) => (
        <mesh key={i} position={point as [number, number, number]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#6366F1" />
        </mesh>
      ))}

      {/* Eye regions */}
      <mesh position={[-0.5, 0.3, 1.2]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial color="#00FF87" wireframe transparent opacity={0.5} />
      </mesh>
      <mesh position={[0.5, 0.3, 1.2]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial color="#00FF87" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Mouth region */}
      <mesh position={[0, -0.5, 1.1]}>
        <torusGeometry args={[0.3, 0.05, 16, 32]} />
        <meshBasicMaterial color="#6366F1" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

export default function FaceMeshCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <FacialMesh />
      </Canvas>
    </div>
  )
}
