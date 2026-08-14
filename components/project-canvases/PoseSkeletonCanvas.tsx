'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

function PoseSkeleton() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.5
    }
  })

  // Simplified pose skeleton keypoints
  const keypoints = {
    head: [0, 1.5, 0],
    neck: [0, 1, 0],
    leftShoulder: [-0.5, 0.8, 0],
    rightShoulder: [0.5, 0.8, 0],
    leftElbow: [-0.8, 0.3, 0.2],
    rightElbow: [0.8, 0.3, 0.2],
    leftWrist: [-1, -0.2, 0.3],
    rightWrist: [1, -0.2, 0.3],
    leftHip: [-0.3, -0.5, 0],
    rightHip: [0.3, -0.5, 0],
    leftKnee: [-0.35, -1.2, 0.1],
    rightKnee: [0.35, -1.2, 0.1],
    leftAnkle: [-0.4, -1.8, 0.2],
    rightAnkle: [0.4, -1.8, 0.2],
  }

  // Skeleton connections
  const connections = [
    ['head', 'neck'],
    ['neck', 'leftShoulder'],
    ['neck', 'rightShoulder'],
    ['leftShoulder', 'leftElbow'],
    ['leftElbow', 'leftWrist'],
    ['rightShoulder', 'rightElbow'],
    ['rightElbow', 'rightWrist'],
    ['neck', 'leftHip'],
    ['neck', 'rightHip'],
    ['leftHip', 'leftKnee'],
    ['leftKnee', 'leftAnkle'],
    ['rightHip', 'rightKnee'],
    ['rightKnee', 'rightAnkle'],
  ]

  const linePoints = connections.map(([start, end]) => [
    keypoints[start as keyof typeof keypoints],
    keypoints[end as keyof typeof keypoints],
  ]).flat()

  return (
    <group ref={groupRef}>
      {/* 3D Axis Prism */}
      <Line
        points={[
          [0, 0, 0], [1, 0, 0],
          [0, 0, 0], [0, 1, 0],
          [0, 0, 0], [0, 0, 1],
        ]}
        color="#6366F1"
        lineWidth={2}
      />

      {/* Skeleton lines */}
      <Line
        points={linePoints as any}
        color="#00FF87"
        lineWidth={2}
        transparent
        opacity={0.8}
      />

      {/* Keypoint spheres */}
      {Object.entries(keypoints).map(([name, pos]) => (
        <mesh key={name} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#00FF87" />
        </mesh>
      ))}
    </group>
  )
}

export default function PoseSkeletonCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <PoseSkeleton />
      </Canvas>
    </div>
  )
}
