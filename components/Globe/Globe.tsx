'use client'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { feature } from 'topojson-client'
import styles from './Globe.module.css'

// eslint-disable-next-line @typescript-eslint/no-require-imports
const worldData = require('world-atlas/countries-110m.json')

const RADIUS = 1.8

const locations = [
  { name: 'Kathmandu, Nepal', lat: 27.7172, lng: 85.324, desc: 'Born & raised' },
  { name: 'Ottawa, Canada', lat: 45.4215, lng: -75.6972, desc: 'Where I grew up' },
  { name: 'McLean, Virginia', lat: 38.9339, lng: -77.1773, desc: 'Current home base' },
  { name: 'Edmond, Oklahoma', lat: 35.6529, lng: -97.4781, desc: 'Oklahoma Christian University' },
]

function latLngToVec3(lat: number, lng: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  )
}

interface ActiveLoc { name: string; desc: string }

export default function Globe() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<ActiveLoc | null>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const W = mount.clientWidth
    const H = mount.clientHeight

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100)
    camera.position.z = 5.5

    // Stars
    const starPos = new Float32Array(1800 * 3)
    for (let i = 0; i < starPos.length; i++) starPos[i] = (Math.random() - 0.5) * 70
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x88ddee, size: 0.04, transparent: true, opacity: 0.35 })))

    const group = new THREE.Group()
    scene.add(group)

    // Ocean sphere
    group.add(new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS, 64, 64),
      new THREE.MeshPhongMaterial({ color: 0x020d14, emissive: 0x020d14, shininess: 30 }),
    ))

    // Continent outlines from TopoJSON
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const countries = feature(worldData, worldData.objects.countries) as any
    const landMat = new THREE.LineBasicMaterial({ color: 0x0e6677, transparent: true, opacity: 0.55 })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    countries.features.forEach((f: any) => {
      const geom = f.geometry
      if (!geom) return
      const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      polys.forEach((poly: any) => {
        const ring: [number, number][] = poly[0]
        const pts = ring.map(([lng, lat]) => latLngToVec3(lat, lng, RADIUS + 0.003))
        group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), landMat))
      })
    })

    // Graticule lines (lat/lng grid — subtle)
    const gridMat = new THREE.LineBasicMaterial({ color: 0x062838, transparent: true, opacity: 0.3 })
    for (let lat = -80; lat <= 80; lat += 20) {
      const pts = Array.from({ length: 73 }, (_, i) => latLngToVec3(lat, i * 5 - 180, RADIUS + 0.001))
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat))
    }
    for (let lng = -180; lng < 180; lng += 30) {
      const pts = Array.from({ length: 37 }, (_, i) => latLngToVec3(i * 5 - 90, lng, RADIUS + 0.001))
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat))
    }

    // Lights
    scene.add(new THREE.AmbientLight(0x88ccdd, 0.3))
    const keyLight = new THREE.PointLight(0x06b6d4, 3, 25)
    keyLight.position.set(6, 4, 6)
    scene.add(keyLight)
    const fillLight = new THREE.PointLight(0xf59e0b, 1.2, 25)
    fillLight.position.set(-4, -3, -4)
    scene.add(fillLight)

    // Location markers (gold) + rings
    const markerMeshes: THREE.Mesh[] = []
    const ringMeshes: THREE.Mesh[] = []

    locations.forEach((loc) => {
      const pos = latLngToVec3(loc.lat, loc.lng, RADIUS + 0.045)
      const outward = pos.clone().normalize()

      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b }),
      )
      marker.position.copy(pos)
      marker.userData = { loc }
      group.add(marker)
      markerMeshes.push(marker)

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.095, 0.14, 24),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.5, side: THREE.DoubleSide }),
      )
      ring.position.copy(pos)
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), outward)
      group.add(ring)
      ringMeshes.push(ring)
    })

    // Interaction
    let isDragging = false
    let prevMouse = { x: 0, y: 0 }
    let velX = 0
    let autoRotate = true
    let autoTimer: ReturnType<typeof setTimeout>

    const pauseAutoRotate = () => {
      autoRotate = false
      clearTimeout(autoTimer)
      autoTimer = setTimeout(() => { autoRotate = true }, 2200)
    }

    const onMouseDown = (e: MouseEvent) => {
      isDragging = false
      prevMouse = { x: e.clientX, y: e.clientY }
      pauseAutoRotate()
    }

    const onMouseMove = (e: MouseEvent) => {
      if (e.buttons !== 1) return
      const dx = e.clientX - prevMouse.x
      const dy = e.clientY - prevMouse.y
      if (Math.abs(dx) + Math.abs(dy) > 3) isDragging = true
      group.rotation.y += dx * 0.006
      group.rotation.x += dy * 0.004
      group.rotation.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, group.rotation.x))
      velX = dx * 0.006
      prevMouse = { x: e.clientX, y: e.clientY }
    }

    const raycaster = new THREE.Raycaster()
    const ndc = new THREE.Vector2()

    const onClick = (e: MouseEvent) => {
      if (isDragging) return
      const rect = mount.getBoundingClientRect()
      ndc.x = ((e.clientX - rect.left) / mount.clientWidth) * 2 - 1
      ndc.y = -((e.clientY - rect.top) / mount.clientHeight) * 2 + 1
      raycaster.setFromCamera(ndc, camera)
      const hits = raycaster.intersectObjects(markerMeshes)
      if (hits.length > 0) {
        const { loc } = hits[0].object.userData as { loc: typeof locations[0] }
        setActive(prev => prev?.name === loc.name ? null : { name: loc.name, desc: loc.desc })
      } else {
        setActive(null)
      }
    }

    const onTouchStart = (e: TouchEvent) => {
      prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      isDragging = false
      pauseAutoRotate()
    }

    const onTouchMove = (e: TouchEvent) => {
      const dx = e.touches[0].clientX - prevMouse.x
      const dy = e.touches[0].clientY - prevMouse.y
      if (Math.abs(dx) + Math.abs(dy) > 3) isDragging = true
      group.rotation.y += dx * 0.006
      velX = dx * 0.006
      prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    }

    mount.addEventListener('mousedown', onMouseDown)
    mount.addEventListener('mousemove', onMouseMove)
    mount.addEventListener('click', onClick)
    mount.addEventListener('touchstart', onTouchStart, { passive: true })
    mount.addEventListener('touchmove', onTouchMove, { passive: true })

    const onResize = () => {
      const W2 = mount.clientWidth
      const H2 = mount.clientHeight
      camera.aspect = W2 / H2
      camera.updateProjectionMatrix()
      renderer.setSize(W2, H2)
    }
    window.addEventListener('resize', onResize)

    let animId: number
    const tick = () => {
      animId = requestAnimationFrame(tick)
      if (autoRotate) {
        group.rotation.y += 0.0025
      } else {
        velX *= 0.92
        group.rotation.y += velX
      }
      const t = Date.now() * 0.0018
      ringMeshes.forEach((ring, i) => {
        const s = 1 + Math.sin(t + i * 1.4) * 0.2
        ring.scale.set(s, s, 1)
        ;(ring.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.sin(t + i * 1.4) * 0.2
      })
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(animId)
      clearTimeout(autoTimer)
      mount.removeEventListener('mousedown', onMouseDown)
      mount.removeEventListener('mousemove', onMouseMove)
      mount.removeEventListener('click', onClick)
      mount.removeEventListener('touchstart', onTouchStart)
      mount.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div className={styles.wrapper}>
      <div ref={mountRef} className={styles.canvas} />
      {active && (
        <div className={styles.popup}>
          <button className={styles.close} onClick={() => setActive(null)} aria-label="Close">×</button>
          <p className={styles.locName}>{active.name}</p>
          <p className={styles.locDesc}>{active.desc}</p>
        </div>
      )}
      <p className={styles.hint}>Click a marker · Drag to rotate</p>
    </div>
  )
}
