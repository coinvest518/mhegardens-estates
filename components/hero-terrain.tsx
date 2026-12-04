"use client"

import { useEffect, useRef, useState } from "react"

/**
 * The hero's 3D piece: rolling Upstate terrain drawn as survey ridge lines, with a parcel grid and one
 * highlighted lot. Three.js loads after the page, only in the browser. With reduced motion it draws one still
 * frame; without WebGL it shows nothing and the panel keeps its plain background.
 */
export function HeroTerrain({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let disposed = false
    let cleanup = () => {}

    ;(async () => {
      const THREE = await import("three")
      if (disposed) return

      let renderer: import("three").WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
      } catch {
        return
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
      renderer.setClearColor(0x000000, 0)
      host.appendChild(renderer.domElement)
      renderer.domElement.setAttribute("aria-hidden", "true")

      const scene = new THREE.Scene()
      scene.fog = new THREE.Fog(0x10302a, 14, 34)
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
      camera.position.set(0, 7.2, 15)
      camera.lookAt(0, 0, -2)

      // Smooth value noise, enough for soft hills.
      const hash = (x: number, z: number) => {
        const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453
        return s - Math.floor(s)
      }
      const smooth = (t: number) => t * t * (3 - 2 * t)
      const noise = (x: number, z: number) => {
        const xi = Math.floor(x)
        const zi = Math.floor(z)
        const xf = smooth(x - xi)
        const zf = smooth(z - zi)
        const a = hash(xi, zi)
        const b = hash(xi + 1, zi)
        const c = hash(xi, zi + 1)
        const d = hash(xi + 1, zi + 1)
        return a + (b - a) * xf + (c - a) * zf + (a - b - c + d) * xf * zf
      }
      const height = (x: number, z: number) =>
        (noise(x * 0.18, z * 0.18) * 2.4 + noise(x * 0.42 + 9, z * 0.42) * 0.7 - 1.5) * 1.15

      // Ridge lines: one polyline per row, front rows brighter.
      const ROWS = 46
      const COLS = 140
      const W = 30
      const DEPTH = 30
      const gold = new THREE.Color(0xedba2f)
      const mist = new THREE.Color(0x9fb8ac)
      const rows: { geo: import("three").BufferGeometry; z: number }[] = []
      const group = new THREE.Group()
      for (let r = 0; r < ROWS; r++) {
        const z = 6 - (r / (ROWS - 1)) * DEPTH
        const pos = new Float32Array(COLS * 3)
        const col = new Float32Array(COLS * 3)
        const c = mist.clone().lerp(gold, r % 6 === 0 ? 0.85 : 0.15)
        for (let i = 0; i < COLS; i++) {
          pos[i * 3] = -W / 2 + (i / (COLS - 1)) * W
          col.set([c.r, c.g, c.b], i * 3)
        }
        const geo = new THREE.BufferGeometry()
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3))
        geo.setAttribute("color", new THREE.BufferAttribute(col, 3))
        const mat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: r % 6 === 0 ? 0.85 : 0.42 })
        group.add(new THREE.Line(geo, mat))
        rows.push({ geo, z })
      }
      scene.add(group)

      // The highlighted lot: a gold outline that sits on the hills, with a pin.
      const lotGeo = new THREE.BufferGeometry()
      const lotPos = new Float32Array(5 * 3)
      lotGeo.setAttribute("position", new THREE.BufferAttribute(lotPos, 3))
      const lot = new THREE.Line(lotGeo, new THREE.LineBasicMaterial({ color: 0xedba2f }))
      scene.add(lot)
      const pinGeo = new THREE.BufferGeometry()
      const pinPos = new Float32Array(2 * 3)
      pinGeo.setAttribute("position", new THREE.BufferAttribute(pinPos, 3))
      const pin = new THREE.Line(pinGeo, new THREE.LineBasicMaterial({ color: 0xedba2f, transparent: true, opacity: 0.8 }))
      scene.add(pin)
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshBasicMaterial({ color: 0xedba2f }))
      scene.add(dot)
      const LOT = { x: 2.6, z: -1.5, w: 2.2, d: 1.6 }

      let t = 0
      let mx = 0
      let my = 0
      const draw = () => {
        for (const { geo, z } of rows) {
          const p = geo.attributes.position as import("three").BufferAttribute
          for (let i = 0; i < COLS; i++) {
            const x = p.getX(i)
            p.setXYZ(i, x, height(x, z - t), z)
          }
          p.needsUpdate = true
        }
        const corners = [
          [LOT.x, LOT.z],
          [LOT.x + LOT.w, LOT.z],
          [LOT.x + LOT.w, LOT.z - LOT.d],
          [LOT.x, LOT.z - LOT.d],
          [LOT.x, LOT.z],
        ]
        corners.forEach(([x, z], i) => lotPos.set([x, height(x, z - t) + 0.04, z], i * 3))
        lotGeo.attributes.position.needsUpdate = true
        const cx = LOT.x + LOT.w / 2
        const cz = LOT.z - LOT.d / 2
        const ground = height(cx, cz - t)
        const bob = reduce ? 0 : Math.sin(t * 2.2) * 0.12
        pinPos.set([cx, ground, cz, cx, ground + 1.7 + bob, cz])
        pinGeo.attributes.position.needsUpdate = true
        dot.position.set(cx, ground + 1.7 + bob, cz)

        camera.position.x += (mx * 1.2 - camera.position.x) * 0.04
        camera.position.y += (7.2 - my * 0.8 - camera.position.y) * 0.04
        camera.lookAt(0, 0, -2)
        renderer.render(scene, camera)
      }

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = host
        if (!w || !h) return
        renderer.setSize(w, h, false)
        renderer.domElement.style.width = "100%"
        renderer.domElement.style.height = "100%"
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        draw()
      }
      const ro = new ResizeObserver(resize)
      ro.observe(host)
      resize()

      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect()
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2
        my = ((e.clientY - r.top) / r.height - 0.5) * 2
      }

      // Only animate while the panel is on screen.
      let raf = 0
      let visible = true
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible && !reduce && !raf) raf = requestAnimationFrame(loop)
      })
      io.observe(host)
      let last = performance.now()
      const loop = (now: number) => {
        raf = 0
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        t += dt * 0.55
        draw()
        if (visible) raf = requestAnimationFrame(loop)
      }
      if (!reduce) {
        host.addEventListener("pointermove", onMove)
        raf = requestAnimationFrame(loop)
      }
      setReady(true)

      cleanup = () => {
        cancelAnimationFrame(raf)
        ro.disconnect()
        io.disconnect()
        host.removeEventListener("pointermove", onMove)
        scene.traverse((o) => {
          const m = o as import("three").Mesh
          m.geometry?.dispose()
          const mat = m.material as import("three").Material | undefined
          mat?.dispose()
        })
        renderer.dispose()
        renderer.domElement.remove()
      }
    })()

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <div
      ref={hostRef}
      className={`transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"} ${className}`}
      aria-hidden
    />
  )
}
