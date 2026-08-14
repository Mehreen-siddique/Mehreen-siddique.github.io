'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function WaveGrid() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry as THREE.BufferGeometry
      const positions = geometry.attributes.position as THREE.BufferAttribute
      
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i)
        const y = positions.getY(i)
        const z = Math.sin(x * 2 + state.clock.elapsedTime) * 0.3 +
                  Math.cos(y * 2 + state.clock.elapsedTime * 0.8) * 0.3
        positions.setZ(i, z)
      }
      
      positions.needsUpdate = true
      geometry.computeVertexNormals()
    }
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 4, 0, 0]}>
      <planeGeometry args={[3, 3, 30, 30]} />
      <meshBasicMaterial
        color="#00FF87"
        wireframe
        transparent
        opacity={0.6}
      />
    </mesh>
  )
}

export default function WaveGridCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 2, 3], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <WaveGrid />
      </Canvas>
    </div>
  )
}
