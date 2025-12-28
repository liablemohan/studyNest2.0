'use client'

import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial, OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Detect mobile for LOD optimization
function useIsMobile() {
    const [isMobile, setIsMobile] = useState(false)
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768)
        check()
        window.addEventListener('resize', check)
        return () => window.removeEventListener('resize', check)
    }, [])
    return isMobile
}

// ============================================
// PARTICLE RING SYSTEM (Antigravity-style)
// ============================================

interface ParticleRingProps {
    radius?: number
    particleCount?: number
    color?: string
    speed?: number
    thickness?: number
}

function ParticleRing({
    radius = 3,
    particleCount = 2000,
    color = '#D4AF37',
    speed = 0.2,
    thickness = 0.15
}: ParticleRingProps) {
    const ref = useRef<THREE.Points>(null)
    const isMobile = useIsMobile()

    // Reduce particles on mobile for 60fps
    const count = isMobile ? Math.floor(particleCount * 0.4) : particleCount

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2
            const r = radius + (Math.random() - 0.5) * thickness
            const yOffset = (Math.random() - 0.5) * thickness * 0.5

            pos[i * 3] = Math.cos(angle) * r
            pos[i * 3 + 1] = yOffset
            pos[i * 3 + 2] = Math.sin(angle) * r
        }
        return pos
    }, [count, radius, thickness])

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y += speed * 0.01
            ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
        }
    })

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color={color}
                size={isMobile ? 0.015 : 0.02}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </Points>
    )
}

// Multiple concentric rings
function ParticleRings() {
    return (
        <group>
            <ParticleRing radius={2.5} particleCount={1500} color="#D4AF37" speed={0.3} />
            <ParticleRing radius={3.2} particleCount={2000} color="#E6D2B1" speed={-0.2} />
            <ParticleRing radius={4} particleCount={1000} color="#1E3A5F" speed={0.15} />
        </group>
    )
}

// ============================================
// 3D INTERACTIVE GRID (Google X Moonshot-style)
// ============================================

interface GridNodeProps {
    position: [number, number, number]
    hovered: boolean
    onHover: () => void
    onUnhover: () => void
}

function GridNode({ position, hovered, onHover, onUnhover }: GridNodeProps) {
    const ref = useRef<THREE.Mesh>(null)
    const targetScale = hovered ? 1.5 : 1

    useFrame(() => {
        if (ref.current) {
            ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
        }
    })

    return (
        <mesh
            ref={ref}
            position={position}
            onPointerOver={onHover}
            onPointerOut={onUnhover}
        >
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial
                color={hovered ? '#D4AF37' : '#ffffff'}
                emissive={hovered ? '#D4AF37' : '#1E3A5F'}
                emissiveIntensity={hovered ? 0.8 : 0.2}
                metalness={0.8}
                roughness={0.2}
            />
        </mesh>
    )
}

function GridConnections({ nodes, hoveredIndex }: { nodes: [number, number, number][]; hoveredIndex: number }) {
    const linesRef = useRef<THREE.LineSegments>(null)

    const geometry = useMemo(() => {
        const positions: number[] = []
        const gridSize = Math.cbrt(nodes.length)

        nodes.forEach((node, i) => {
            // Connect to neighbors in 3D grid
            const x = i % gridSize
            const y = Math.floor((i / gridSize) % gridSize)
            const z = Math.floor(i / (gridSize * gridSize))

            // Right neighbor
            if (x < gridSize - 1) {
                positions.push(...node, ...nodes[i + 1])
            }
            // Up neighbor
            if (y < gridSize - 1) {
                positions.push(...node, ...nodes[i + Math.floor(gridSize)])
            }
            // Forward neighbor
            if (z < gridSize - 1) {
                positions.push(...node, ...nodes[i + Math.floor(gridSize * gridSize)])
            }
        })

        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
        return geo
    }, [nodes])

    return (
        <lineSegments ref={linesRef} geometry={geometry}>
            <lineBasicMaterial color="#1E3A5F" opacity={0.3} transparent />
        </lineSegments>
    )
}

function InteractiveGrid() {
    const [hoveredIndex, setHoveredIndex] = useState(-1)
    const groupRef = useRef<THREE.Group>(null)
    const isMobile = useIsMobile()

    // Reduce grid size on mobile
    const gridSize = isMobile ? 3 : 4
    const spacing = 0.8
    const offset = ((gridSize - 1) * spacing) / 2

    const nodes = useMemo(() => {
        const result: [number, number, number][] = []
        for (let z = 0; z < gridSize; z++) {
            for (let y = 0; y < gridSize; y++) {
                for (let x = 0; x < gridSize; x++) {
                    result.push([
                        x * spacing - offset,
                        y * spacing - offset,
                        z * spacing - offset
                    ])
                }
            }
        }
        return result
    }, [gridSize, spacing, offset])

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1
        }
    })

    return (
        <group ref={groupRef}>
            <GridConnections nodes={nodes} hoveredIndex={hoveredIndex} />
            {nodes.map((pos, i) => (
                <GridNode
                    key={i}
                    position={pos}
                    hovered={hoveredIndex === i}
                    onHover={() => setHoveredIndex(i)}
                    onUnhover={() => setHoveredIndex(-1)}
                />
            ))}
        </group>
    )
}

// ============================================
// FLOATING 3D OBJECTS WITH PBR
// ============================================

function FloatingOrb({ position, color, size = 0.5 }: {
    position: [number, number, number]
    color: string
    size?: number
}) {
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere args={[size, 32, 32]} position={position}>
                <MeshDistortMaterial
                    color={color}
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0.1}
                    metalness={0.8}
                />
            </Sphere>
        </Float>
    )
}

function FloatingObjects() {
    return (
        <group>
            <FloatingOrb position={[-2, 1, -1]} color="#D4AF37" size={0.3} />
            <FloatingOrb position={[2.5, -0.5, 0]} color="#1E3A5F" size={0.4} />
            <FloatingOrb position={[0, 2, -2]} color="#E6D2B1" size={0.25} />
            <FloatingOrb position={[-1.5, -1.5, 1]} color="#D4AF37" size={0.35} />
        </group>
    )
}

// ============================================
// MAIN SCENE COMPONENTS
// ============================================

function Scene({ variant = 'rings' }: { variant?: 'rings' | 'grid' | 'orbs' | 'combined' }) {
    const { viewport } = useThree()

    return (
        <>
            {/* Lighting */}
            <ambientLight intensity={0.3} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#D4AF37" />

            {/* Render based on variant */}
            {(variant === 'rings' || variant === 'combined') && <ParticleRings />}
            {(variant === 'grid' || variant === 'combined') && <InteractiveGrid />}
            {(variant === 'orbs' || variant === 'combined') && <FloatingObjects />}
        </>
    )
}

// ============================================
// EXPORTED CANVAS COMPONENTS
// ============================================

interface ThreeSceneProps {
    variant?: 'rings' | 'grid' | 'orbs' | 'combined'
    className?: string
    style?: React.CSSProperties
}

export function ThreeScene({ variant = 'rings', className = '', style }: ThreeSceneProps) {
    const isMobile = useIsMobile()

    return (
        <div className={`w-full h-full ${className}`} style={style}>
            <Canvas
                camera={{ position: [0, 0, 8], fov: 45 }}
                dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 2)} // Limit DPR for performance
                performance={{ min: 0.5 }} // Allow frame rate to drop to maintain quality
                gl={{
                    antialias: !isMobile, // Disable antialiasing on mobile
                    alpha: true,
                    powerPreference: 'high-performance'
                }}
            >
                <Scene variant={variant} />
            </Canvas>
        </div>
    )
}

// Particle Ring Canvas (standalone)
export function ParticleRingScene({ className = '' }: { className?: string }) {
    return <ThreeScene variant="rings" className={className} />
}

// Interactive Grid Canvas (standalone)
export function InteractiveGridScene({ className = '' }: { className?: string }) {
    return <ThreeScene variant="grid" className={className} />
}

// Floating Orbs Canvas (standalone)
export function FloatingOrbsScene({ className = '' }: { className?: string }) {
    return <ThreeScene variant="orbs" className={className} />
}

// Combined Scene for Hero
export function HeroThreeScene({ className = '' }: { className?: string }) {
    return <ThreeScene variant="combined" className={className} />
}
