'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function BarChart() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  // Generate bar chart data
  const bars = []
  const numBars = 8
  for (let i = 0; i < numBars; i++) {
    const height = 0.5 + Math.random() * 1.5
    bars.push({
      position: [(i - numBars / 2 + 0.5) * 0.4, height / 2, 0],
      height,
      color: i % 2 === 0 ? '#00FF87' : '#6366F1',
    })
  }

  return (
    <group ref={groupRef}>
      {/* Base platform */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 4, 0, 0]}>
        <boxGeometry args={[3.5, 0.1, 3.5]} />
        <meshBasicMaterial color="#1E222A" transparent opacity={0.5} />
      </mesh>

      {/* Bars */}
      {bars.map((bar, i) => (
        <mesh key={i} position={bar.position as [number, number, number]}>
          <boxGeometry args={[0.3, bar.height, 0.3]} />
          <meshBasicMaterial color={bar.color} transparent opacity={0.8} />
        </mesh>
      ))}

      {/* Axis lines */}
      <Line
        points={[
          [-2, 0, 0], [2, 0, 0],
          [-2, 0, 0], [-2, 0, 2],
          [-2, 0, 0], [-2, 2, 0],
        ]}
        color="#6366F1"
        lineWidth={2}
      />
    </group>
  )
}

import { Line } from '@react-three/drei'

export default function BarChartCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 2, 4], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <BarChart />
      </Canvas>
    </div>
  )
}
