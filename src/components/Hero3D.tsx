import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Stylised OPAL platform scale with a pole indicator.
 * Built procedurally from primitives, so there is no model file (well under the 300 KB geometry budget).
 * The display counts up to TARGET and settles. Lazy-loaded from Home, and only mounted when
 * the viewport is wide enough and the user has not asked for reduced motion (see HeroScene).
 *
 * img2threejs: the brief asks for a model generated from ref/flyer-1.jpg. That reference
 * was not available when this was built, so this procedural version stands in until it is.
 */

const TARGET = 12.5
const COUNT_SECONDS = 2.6
const DISPLAY_W = 512
const DISPLAY_H = 230

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

function paintDisplay(ctx: CanvasRenderingContext2D, value: string) {
  ctx.fillStyle = '#05140b'
  ctx.fillRect(0, 0, DISPLAY_W, DISPLAY_H)
  // faint segment grid to suggest an LED panel
  ctx.fillStyle = 'rgba(57,255,120,0.05)'
  for (let x = 0; x < DISPLAY_W; x += 8) ctx.fillRect(x, 0, 1, DISPLAY_H)
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'right'
  ctx.font = 'bold 128px ui-monospace, Menlo, Consolas, monospace'
  ctx.shadowColor = '#39ff78'
  ctx.shadowBlur = 22
  ctx.fillStyle = '#5dff96'
  ctx.fillText(value, DISPLAY_W - 110, DISPLAY_H / 2 + 6)
  ctx.shadowBlur = 0
  ctx.font = 'bold 44px ui-monospace, Menlo, Consolas, monospace'
  ctx.fillStyle = '#2bd66b'
  ctx.textAlign = 'left'
  ctx.fillText('kg', 28, DISPLAY_H - 40)
}

function Scale() {
  const canvas = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = DISPLAY_W
    c.height = DISPLAY_H
    return c
  }, [])
  const texture = useMemo(() => new THREE.CanvasTexture(canvas), [canvas])
  const start = useRef<number | null>(null)
  const lastShown = useRef('')

  useEffect(() => () => texture.dispose(), [texture])

  useFrame((state) => {
    if (start.current === null) start.current = state.clock.elapsedTime
    const t = Math.min((state.clock.elapsedTime - start.current) / COUNT_SECONDS, 1)
    const shown = (easeOutCubic(t) * TARGET).toFixed(2)
    if (shown !== lastShown.current) {
      lastShown.current = shown
      const ctx = canvas.getContext('2d')
      if (ctx) {
        paintDisplay(ctx, shown)
        texture.needsUpdate = true
      }
    }
  })

  return (
    <group position={[0, -0.6, 0]}>
      {/* base */}
      <RoundedBox args={[2.4, 0.3, 2]} radius={0.05} smoothness={4} position={[0, 0.15, 0]}>
        <meshStandardMaterial color="#0b2a7a" roughness={0.45} metalness={0.25} />
      </RoundedBox>
      {/* platform */}
      <RoundedBox args={[2.7, 0.14, 2.3]} radius={0.03} smoothness={4} position={[0, 0.37, 0]}>
        <meshStandardMaterial color="#d5dce8" roughness={0.3} metalness={0.7} />
      </RoundedBox>
      {/* red accent stripe on the front edge */}
      <mesh position={[0, 0.3, 1.01]}>
        <boxGeometry args={[2.4, 0.04, 0.02]} />
        <meshStandardMaterial color="#e3141b" roughness={0.4} />
      </mesh>
      {/* pole */}
      <mesh position={[-1.1, 1.5, -0.85]}>
        <cylinderGeometry args={[0.05, 0.05, 2.3, 24]} />
        <meshStandardMaterial color="#c5cedd" roughness={0.25} metalness={0.8} />
      </mesh>
      {/* indicator head with the display facing the camera */}
      <RoundedBox args={[1.0, 0.56, 0.14]} radius={0.06} smoothness={4} position={[-1.1, 2.85, -0.85]}>
        <meshStandardMaterial color="#0e1726" roughness={0.5} />
      </RoundedBox>
      <mesh position={[-1.1, 2.85, -0.77]}>
        <planeGeometry args={[0.86, 0.39]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {/* yellow badge on the head */}
      <mesh position={[-1.1, 3.12, -0.77]}>
        <circleGeometry args={[0.05, 24]} />
        <meshBasicMaterial color="#ffd400" />
      </mesh>
    </group>
  )
}

function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [3.4, 2.4, 5.4], fov: 34 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      aria-label="Interactive 3D model of an OPAL platform scale with a pole indicator. Drag to rotate."
      role="img"
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} />
      <directionalLight position={[-5, 3, -2]} intensity={0.35} color="#9fb8ff" />
      <Scale />
      <ContactShadows position={[0, -0.6, 0]} opacity={0.45} scale={8} blur={2.6} far={2.5} />
      <OrbitControls
        autoRotate
        autoRotateSpeed={0.7}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 1.1, 0]}
      />
    </Canvas>
  )
}

export default HeroCanvas
