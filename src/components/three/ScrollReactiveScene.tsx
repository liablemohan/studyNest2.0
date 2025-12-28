'use client'

import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber'
import { Points, PointMaterial, shaderMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'

// ============================================
// CUSTOM SHADER MATERIALS
// ============================================

// Glow shader for ethereal effects
const GlowMaterial = shaderMaterial(
    {
        time: 0,
        color: new THREE.Color('#D4AF37'),
        opacity: 0.5,
    },
    // Vertex shader
    `
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      vUv = uv;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    // Fragment shader
    `
    uniform float time;
    uniform vec3 color;
    uniform float opacity;
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      float glow = sin(time + vPosition.x * 2.0) * 0.5 + 0.5;
      glow *= sin(time * 0.5 + vPosition.y * 2.0) * 0.5 + 0.5;
      
      vec3 finalColor = color * (0.5 + glow * 0.5);
      float alpha = opacity * (0.3 + glow * 0.7);
      
      gl_FragColor = vec4(finalColor, alpha);
    }
  `
)

extend({ GlowMaterial })

// ============================================
// SCROLL-REACTIVE 3D SCENE
// ============================================

interface ScrollReactiveParticlesProps {
    scrollProgress: number
    mouseX: number
    mouseY: number
}

function ScrollReactiveParticles({ scrollProgress, mouseX, mouseY }: ScrollReactiveParticlesProps) {
    const ref = useRef<THREE.Points>(null)
    const materialRef = useRef<THREE.PointsMaterial>(null)

    const count = 5000

    const [positions, initialPositions] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const initial = new Float32Array(count * 3)

        for (let i = 0; i < count; i++) {
            // Sphere distribution
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)
            const r = 3 + Math.random() * 2

            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            pos[i * 3 + 2] = r * Math.cos(phi)

            initial[i * 3] = pos[i * 3]
            initial[i * 3 + 1] = pos[i * 3 + 1]
            initial[i * 3 + 2] = pos[i * 3 + 2]
        }
        return [pos, initial]
    }, [count])

    useFrame((state) => {
        if (!ref.current) return

        const geometry = ref.current.geometry
        const positionAttr = geometry.getAttribute('position') as THREE.BufferAttribute

        // React to scroll - particles expand
        const scrollScale = 1 + scrollProgress * 0.5

        for (let i = 0; i < count; i++) {
            const i3 = i * 3

            // Base position with scroll scaling
            positionAttr.array[i3] = initialPositions[i3] * scrollScale
            positionAttr.array[i3 + 1] = initialPositions[i3 + 1] * scrollScale
            positionAttr.array[i3 + 2] = initialPositions[i3 + 2] * scrollScale

            // Add wave motion
            const wave = Math.sin(state.clock.elapsedTime * 0.5 + i * 0.01) * 0.1
            positionAttr.array[i3 + 1] += wave
        }

        positionAttr.needsUpdate = true

        // Rotate based on mouse
        ref.current.rotation.y = mouseX * 0.3
        ref.current.rotation.x = mouseY * 0.2

        // Subtle auto-rotation
        ref.current.rotation.z += 0.001
    })

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                ref={materialRef}
                transparent
                color="#D4AF37"
                size={0.015}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                opacity={0.8}
            />
        </Points>
    )
}

// ============================================
// ENERGY RINGS (Antigravity-style)
// ============================================

function EnergyRing({ radius, speed, color, particleCount = 1000 }: {
    radius: number
    speed: number
    color: string
    particleCount?: number
}) {
    const ref = useRef<THREE.Points>(null)

    const positions = useMemo(() => {
        const pos = new Float32Array(particleCount * 3)
        for (let i = 0; i < particleCount; i++) {
            const angle = (i / particleCount) * Math.PI * 2
            const r = radius + (Math.random() - 0.5) * 0.2
            const z = (Math.random() - 0.5) * 0.1

            pos[i * 3] = Math.cos(angle) * r
            pos[i * 3 + 1] = (Math.random() - 0.5) * 0.05
            pos[i * 3 + 2] = Math.sin(angle) * r + z
        }
        return pos
    }, [radius, particleCount])

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y = state.clock.elapsedTime * speed
            ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
        }
    })

    return (
        <Points ref={ref} positions={positions} stride={3}>
            <PointMaterial
                transparent
                color={color}
                size={0.02}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                opacity={0.9}
            />
        </Points>
    )
}

function EnergyRingsGroup() {
    return (
        <group>
            <EnergyRing radius={2} speed={0.3} color="#D4AF37" particleCount={800} />
            <EnergyRing radius={2.8} speed={-0.2} color="#E6D2B1" particleCount={1000} />
            <EnergyRing radius={3.5} speed={0.15} color="#1E3A5F" particleCount={600} />
            <EnergyRing radius={4.2} speed={-0.1} color="#D4AF37" particleCount={400} />
        </group>
    )
}

// ============================================
// MAIN SCROLL-REACTIVE SCENE
// ============================================

interface ScrollSceneInnerProps {
    scrollProgress: number
    mousePosition: { x: number; y: number }
}

function ScrollSceneInner({ scrollProgress, mousePosition }: ScrollSceneInnerProps) {
    const groupRef = useRef<THREE.Group>(null)

    useFrame(() => {
        if (groupRef.current) {
            // Rotate based on scroll
            groupRef.current.rotation.y = scrollProgress * Math.PI * 0.5
            // Scale based on scroll
            const scale = 1 - scrollProgress * 0.3
            groupRef.current.scale.setScalar(scale)
        }
    })

    return (
        <>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
            <pointLight position={[-10, -5, -10]} intensity={0.5} color="#D4AF37" />

            <group ref={groupRef}>
                <EnergyRingsGroup />
                <ScrollReactiveParticles
                    scrollProgress={scrollProgress}
                    mouseX={mousePosition.x}
                    mouseY={mousePosition.y}
                />
            </group>
        </>
    )
}

// ============================================
// EXPORTED SCROLL-REACTIVE CANVAS
// ============================================

export function ScrollReactiveScene({
    className = '',
    scrollContainerRef
}: {
    className?: string
    scrollContainerRef?: React.RefObject<HTMLElement>
}) {
    const [scrollProgress, setScrollProgress] = useState(0)
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY
            const docHeight = document.documentElement.scrollHeight - window.innerHeight
            setScrollProgress(scrollTop / docHeight)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: (e.clientY / window.innerHeight) * 2 - 1
            })
        }

        if (!isMobile) {
            window.addEventListener('mousemove', handleMouseMove, { passive: true })
            return () => window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [isMobile])

    return (
        <div className={`w-full h-full ${className}`}>
            <Canvas
                camera={{ position: [0, 0, 10], fov: 50 }}
                dpr={isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2)}
                performance={{ min: 0.5 }}
                gl={{
                    antialias: !isMobile,
                    alpha: true,
                    powerPreference: 'high-performance'
                }}
            >
                <ScrollSceneInner
                    scrollProgress={scrollProgress}
                    mousePosition={mousePosition}
                />
            </Canvas>
        </div>
    )
}

// ============================================
// MOUSE-REACTIVE HERO SCENE
// ============================================

function MouseReactiveScene() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const groupRef = useRef<THREE.Group>(null)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: (e.clientY / window.innerHeight) * 2 - 1
            })
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y = THREE.MathUtils.lerp(
                groupRef.current.rotation.y,
                mousePosition.x * 0.3,
                0.05
            )
            groupRef.current.rotation.x = THREE.MathUtils.lerp(
                groupRef.current.rotation.x,
                mousePosition.y * 0.2,
                0.05
            )
        }
    })

    return (
        <group ref={groupRef}>
            <EnergyRingsGroup />
        </group>
    )
}

export function HeroParticleScene({ className = '' }: { className?: string }) {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        setIsMobile(window.innerWidth < 768)
    }, [])

    return (
        <div className={`w-full h-full ${className}`}>
            <Canvas
                camera={{ position: [0, 0, 8], fov: 50 }}
                dpr={isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2)}
                performance={{ min: 0.5 }}
                gl={{
                    antialias: !isMobile,
                    alpha: true,
                    powerPreference: 'high-performance'
                }}
            >
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -5, -10]} intensity={0.5} color="#D4AF37" />
                <MouseReactiveScene />
            </Canvas>
        </div>
    )
}
