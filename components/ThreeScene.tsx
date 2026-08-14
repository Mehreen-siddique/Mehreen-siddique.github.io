'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Icosahedron, Line } from '@react-three/drei'
import * as THREE from 'three'

function WireframeSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = -(event.clientY / window.innerHeight) * 2 + 1
      setMousePosition({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3
      meshRef.current.rotation.x += delta * 0.15
    }

    if (groupRef.current) {
      // Smooth tilt based on mouse position
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mousePosition.y * 0.3,
        0.05
      )
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mousePosition.x * 0.3,
        0.05
      )
    }
  })

  return (
    <group ref={groupRef}>
      {/* Main wireframe icosahedron */}
      <Icosahedron
        ref={meshRef}
        args={[2, 2]}
        position={[0, 0, 0]}
      >
        <meshBasicMaterial
          color="#00FF87"
          wireframe
          transparent
          opacity={0.6}
        />
      </Icosahedron>

      {/* Inner glowing sphere */}
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#6366F1"
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Glowing nodes at vertices */}
      {Array.from({ length: 12 }).map((_, i) => {
        const phi = Math.acos(-1 + (2 * i) / 12)
        const theta = Math.sqrt(12 * Math.PI) * phi
        const x = 2.2 * Math.cos(theta) * Math.sin(phi)
        const y = 2.2 * Math.sin(theta) * Math.sin(phi)
        const z = 2.2 * Math.cos(phi)

        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#00FF87" />
          </mesh>
        )
      })}

      {/* Scanning bounding box lines */}
      <Line
        points={[
          [-3, -3, -3], [3, -3, -3],
          [3, -3, -3], [3, 3, -3],
          [3, 3, -3], [-3, 3, -3],
          [-3, 3, -3], [-3, -3, -3],
          [-3, -3, 3], [3, -3, 3],
          [3, -3, 3], [3, 3, 3],
          [3, 3, 3], [-3, 3, 3],
          [-3, 3, 3], [-3, -3, 3],
          [-3, -3, -3], [-3, -3, 3],
          [3, -3, -3], [3, -3, 3],
          [3, 3, -3], [3, 3, 3],
          [-3, 3, -3], [-3, 3, 3],
        ]}
        color="#6366F1"
        lineWidth={1}
        transparent
        opacity={0.3}
      />
    </group>
  )
}

function ScanningPlane() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 2
    }
  })

  return (
    <mesh ref={meshRef} rotation={[0, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[6, 6]} />
      <meshBasicMaterial
        color="#00FF87"
        transparent
        opacity={0.05}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

export default function ThreeScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <WireframeSphere />
        <ScanningPlane />
      </Canvas>
    </div>
  )
}
