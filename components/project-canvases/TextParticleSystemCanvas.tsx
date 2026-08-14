'use client'

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function TextParticles() {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
      if (!hovered) {
        groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
      }
    }
  })

  // Generate particles representing text
  const particles = []
  const numParticles = 50
  for (let i = 0; i < numParticles; i++) {
    const isPositive = Math.random() > 0.5
    particles.push({
      position: [
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 2.5,
      ] as [number, number, number],
      color: isPositive ? '#00FF87' : '#6366F1',
      targetSphere: isPositive ? 0 : 1,
    })
  }

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Green sphere for positive sentiment */}
      <mesh position={[-0.8, 0, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial
          color="#00FF87"
          transparent
          opacity={hovered ? 0.8 : 0.3}
        />
      </mesh>

      {/* Purple sphere for negative sentiment */}
      <mesh position={[0.8, 0, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial
          color="#6366F1"
          transparent
          opacity={hovered ? 0.8 : 0.3}
        />
      </mesh>

      {/* Text particles */}
      {particles.map((particle, i) => (
        <mesh
          key={i}
          position={particle.position}
          scale={hovered ? 1.2 : 1}
        >
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color={particle.color} />
        </mesh>
      ))}
    </group>
  )
}

export default function TextParticleSystemCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <TextParticles />
      </Canvas>
    </div>
  )
}
