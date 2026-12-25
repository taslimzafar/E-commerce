import React, { useRef, useState, useMemo, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei/core/OrbitControls.js'
import { useGLTF } from '@react-three/drei/core/Gltf.js'
import { AdaptiveDpr } from '@react-three/drei/core/AdaptiveDpr.js'
import * as THREE from 'three'
import {
  RotateCcw,
  Play,
  Pause,
  Plus,
  Minus,
  Maximize,
  Minimize,
} from 'lucide-react'

function brocade(color) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1536
  const c = canvas.getContext('2d')
  c.fillStyle = color === 'Garnet' ? '#84182d' : '#00605b'
  c.fillRect(0, 0, 1536, 1536)
  c.fillStyle = '#ffffff0c'
  for (let i = 0; i < 1536; i += 3) c.fillRect(i, 0, 1, 1536)
  c.fillStyle = '#edbd70'
  c.strokeStyle = '#c78d47'
  function flower(x, y, r) {
    c.save()
    c.translate(x, y)
    for (let i = 0; i < 8; i++) {
      c.rotate(Math.PI / 4)
      c.beginPath()
      c.ellipse(0, r * 0.58, r * 0.135, r * 0.39, 0, 0, Math.PI * 2)
      c.fill()
      c.stroke()
    }
    c.beginPath()
    c.arc(0, 0, r * 0.19, 0, Math.PI * 2)
    c.fill()
    c.restore()
  }
  for (let j = 0; j < 16; j++) {
    let n = j < 5 ? 12 : 24
    for (let i = 0; i < n; i++)
      flower(((i + (j % 2) * 0.5) * 1536) / n, 78 + j * 84, j < 5 ? 15 : 8)
  }
  for (const [y, h, n] of [
    [0, 32, 48],
    [433, 48, 36],
    [1400, 110, 32],
    [1520, 15, 64],
  ]) {
    for (let d of [0, 6, h - 6, h]) c.fillRect(0, y + d, 1536, 2)
    for (let i = 0; i < n; i++) {
      let x = ((i + 0.5) * 1536) / n
      flower(x, y + h * 0.5, Math.min(18, h * 0.39))
      if (h > 60) {
        c.beginPath()
        c.moveTo(x - 24, y + 55)
        c.lineTo(x, y + 9)
        c.lineTo(x + 24, y + 55)
        c.lineTo(x, y + 101)
        c.closePath()
        c.stroke()
      }
    }
  }
  for (let y = 45; y < 432; y += 32) flower(768, y, 8)
  const map = new THREE.CanvasTexture(canvas)
  map.flipY = false
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 4
  return map
}
function Dress({ product, form, ready }) {
  const { scene } = useGLTF(product.model, false, true)
  const group = useRef()
  const model = useMemo(() => {
    const root = scene.clone(true)
    const box = new THREE.Box3().setFromObject(root),
      scale = 2.65 / Math.max(...box.getSize(new THREE.Vector3()).toArray())
    root.position.sub(box.getCenter(new THREE.Vector3()))
    const parent = new THREE.Group()
    parent.add(root)
    parent.scale.setScalar(scale)
    root.traverse((o) => {
      if (!o.isMesh) return
      if (
        o.name === 'Nila' &&
        product.studio &&
        product.model === '/nila.glb'
      ) {
        const map = brocade(product.color)
        o.material = new THREE.MeshStandardMaterial({
          map,
          bumpMap: map,
          bumpScale: 0.003,
          roughness: 0.54,
          metalness: 0.13,
          side: THREE.DoubleSide,
        })
        o.geometry = o.geometry.clone()
        const attr = o.geometry.attributes.position
        const pos = new THREE.BufferAttribute(
          new Float32Array(attr.count * 3),
          3,
        )
        for (let i = 0; i < attr.count; i++)
          pos.setXYZ(i, attr.getX(i), attr.getY(i), attr.getZ(i))
        o.geometry.setAttribute('position', pos)
        o.userData.base = pos.array.slice()
      }
    })
    return parent
  }, [scene, product.color])
  useEffect(() => {
    model.traverse((o) => {
      if (/^(Mannequin|Finial)/i.test(o.name)) o.visible = form
    })
    ready()
  }, [model, form])
  useEffect(
    () => () =>
      model.traverse((o) => {
        if (o.userData.base) {
          o.material.map.dispose()
          o.material.dispose()
          o.geometry.dispose()
        }
      }),
    [model],
  )
  const wave = useRef([0, 0])
  useFrame(({ clock }, dt) => {
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !product.studio
    )
      return
    const t = clock.elapsedTime,
      d = Math.min(dt, 0.04),
      a = wave.current
    a[1] += (0.75 * Math.sin(t * 1.55) - 6 * a[0] - 2 * a[1]) * d
    a[0] += a[1] * d
    model.traverse((o) => {
      const base = o.userData.base
      if (!base) return
      const pos = o.geometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const j = i * 3,
          x = base[j],
          y = base[j + 1],
          z = base[j + 2]
        pos.array[j] =
          x +
          Math.pow(Math.max(0, -y), 2) *
            (0.048 * a[0] + 0.003 * Math.sin(t * 1.7 + z * 5))
      }
      pos.needsUpdate = true
    })
  })
  return <primitive object={model} ref={group} />
}
export default function Viewer({ product, form, t }) {
  const orbit = useRef(),
    stage = useRef(),
    [spin, setSpin] = useState(false),
    [full, setFull] = useState(false),
    [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const change = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', change)
    return () => document.removeEventListener('fullscreenchange', change)
  }, [])
  const frame = useRef()
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  function zoom(f) {
    let o = orbit.current
    if (!o) return
    cancelAnimationFrame(frame.current)
    const start = performance.now(),
      offset = o.object.position.clone().sub(o.target)
    function move(t) {
      const progress = Math.min(1, (t - start) / 220)
      o.object.position
        .copy(offset)
        .multiplyScalar(1 + (f - 1) * (1 - (1 - progress) ** 3))
        .add(o.target)
      o.update()
      if (progress < 1) frame.current = requestAnimationFrame(move)
    }
    frame.current = requestAnimationFrame(move)
  }
  return (
    <div ref={stage} className={'stage ' + (full ? 'expanded' : '')}>
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.08, 5.32], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
        fallback={
          <p>
            {t('3D unavailable. Select Photos.', '3D उपलब्ध नहीं है। फ़ोटो चुनें।')}
          </p>
        }
      >
        <hemisphereLight intensity={1.45} groundColor="#96745f" />
        <directionalLight position={[3, 4, 4]} intensity={2.25} />
        <directionalLight
          position={[-3, 2, -3]}
          intensity={2.8}
          color="#ffdfb7"
        />
        <Suspense fallback={null}>
          <Dress product={product} form={form} ready={() => setLoaded(true)} />
        </Suspense>
        <AdaptiveDpr />
        <OrbitControls
          regress
          target={[0, -0.095, 0]}
          ref={orbit}
          makeDefault
          autoRotate={spin}
          autoRotateSpeed={1.7}
          enableDamping
          minDistance={1.05}
          maxDistance={7}
          minPolarAngle={0.45}
          maxPolarAngle={2.65}
          onStart={() => setSpin(false)}
        />
      </Canvas>
      {!loaded && <small>{t('Preparing 3D…', '3D लोड हो रहा है…')}</small>}
      <div className="tools">
        {[
          [
            RotateCcw,
            t('Reset', 'रीसेट'),
            () => {
              cancelAnimationFrame(frame.current)
              orbit.current?.reset()
              setSpin(false)
            },
          ],
          [
            spin ? Pause : Play,
            spin ? t('Pause rotation', 'रोकें') : t('Rotate', 'घुमाएँ'),
            () => setSpin(!spin),
          ],
          [Minus, t('Zoom out', 'छोटा करें'), () => zoom(1.22)],
          [Plus, t('Zoom in', 'बड़ा करें'), () => zoom(0.82)],
          [
            full ? Minimize : Maximize,
            t('Fullscreen', 'पूरी स्क्रीन'),
            async () => {
              if (document.fullscreenElement) return document.exitFullscreen()
              if (full) return setFull(false)
              try {
                await stage.current.requestFullscreen()
              } catch {
                setFull(true)
              }
            },
          ],
        ].map(([Icon, label, click]) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            title={label}
            onClick={click}
          >
            <Icon />
          </button>
        ))}
      </div>
    </div>
  )
}
