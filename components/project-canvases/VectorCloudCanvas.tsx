'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

function VectorCloud() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  // Generate random vector points
  const points: Array<{ position: [number, number, number]; connections: number[] }> = []
  const numPoints = 30
  for (let i = 0; i < numPoints; i++) {
    points.push({
      position: [
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3,
      ] as [number, number, number],
      connections: [],
    })
  }

  // Create random connections between nearby points
  const linePoints: [number, number, number][] = []
  points.forEach((point, i) => {
    points.forEach((otherPoint, j) => {
      if (i !== j) {
        const dist = Math.sqrt(
          Math.pow(point.position[0] - otherPoint.position[0], 2) +
          Math.pow(point.position[1] - otherPoint.position[1], 2) +
          Math.pow(point.position[2] - otherPoint.position[2], 2)
        )
        if (dist < 1.2 && Math.random() > 0.7) {
          linePoints.push(point.position, otherPoint.position)
        }
      }
    })
  })

  return (
    <group ref={groupRef}>
      {/* Vector points */}
      {points.map((point, i) => (
        <mesh key={i} position={point.position}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#6366F1" />
        </mesh>
      ))}

      {/* Glowing connection lines */}
      {linePoints.length > 0 && (
        <Line
          points={linePoints as any}
          color="#00FF87"
          lineWidth={1}
          transparent
          opacity={0.4}
        />
      )}

      {/* Central node */}
      <mesh>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshBasicMaterial color="#00FF87" />
      </mesh>
    </group>
  )
}

export default function VectorCloudCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <VectorCloud />
      </Canvas>
    </div>
  )
}
