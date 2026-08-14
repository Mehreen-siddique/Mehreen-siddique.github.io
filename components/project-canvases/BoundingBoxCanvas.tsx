'use client'

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

function BoundingBoxScene() {
  const groupRef = useRef<THREE.Group>(null)
  const boxRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (boxRef.current) {
      // Animate bounding box scanning effect
      const scanY = (Math.sin(state.clock.elapsedTime * 2) + 1) / 2
      boxRef.current.position.y = THREE.MathUtils.lerp(boxRef.current.position.y, (scanY - 0.5) * 0.5, 0.1)
    }
  })

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Image frame */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[2.5, 1.8]} />
        <meshBasicMaterial color="#1E222A" transparent opacity={0.5} />
      </mesh>

      {/* Animated bounding box */}
      <group ref={boxRef}>
        <Line
          points={[
            [-0.8, -0.5, 0], [0.8, -0.5, 0],
            [0.8, -0.5, 0], [0.8, 0.5, 0],
            [0.8, 0.5, 0], [-0.8, 0.5, 0],
            [-0.8, 0.5, 0], [-0.8, -0.5, 0],
          ]}
          color="#00FF87"
          lineWidth={2}
        />

        {/* Corner markers */}
        {[
          [-0.8, -0.5], [0.8, -0.5],
          [0.8, 0.5], [-0.8, 0.5],
        ].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0]}>
            <boxGeometry args={[0.1, 0.1, 0.05]} />
            <meshBasicMaterial color="#00FF87" />
          </mesh>
        ))}

        {/* Scanning line */}
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[1.6, 0.02]} />
          <meshBasicMaterial color="#6366F1" transparent opacity={0.8} />
        </mesh>
      </group>

      {/* Confidence tag */}
      <mesh position={[0.9, 0.6, 0.1]}>
        <planeGeometry args={[0.8, 0.2]} />
        <meshBasicMaterial color="#00FF87" transparent opacity={hovered ? 0.9 : 0.7} />
      </mesh>
    </group>
  )
}

export default function BoundingBoxCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <BoundingBoxScene />
      </Canvas>
    </div>
  )
}
