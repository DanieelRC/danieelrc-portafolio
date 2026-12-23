import { useEffect, useRef } from 'react'
import { lite } from '../lib/prefs'

/**
 * <NeuralBackground> — espacio de recuperación sobre <canvas>.
 *
 * Cada nodo es un artículo. Cada pocos segundos aparece una consulta, se
 * encienden los nodos más cercanos y surge la cita; si no hay evidencia, el
 * sistema se abstiene. Es lo que hace ArticulIA, dibujado. El cursor atrae a
 * los nodos cercanos.
 *
 * Rendimiento:
 *  • Los enlaces se agrupan en pocos trazos según su opacidad.
 *  • Sin `shadowBlur`: el halo es un círculo mayor y tenue.
 *  • Los vecinos de una consulta se buscan una vez, no en cada cuadro.
 *  • Se detiene fuera de pantalla, en segundo plano y en modo ligero, y va a
 *    30 fps en pantallas táctiles.
 */
const CONFIG = {
  density: 16000, // 1 nodo por cada ~16000 px² de superficie
  maxNodes: 80,
  maxSpeed: 0.28,
  linkDistance: 148,
  mouseRadius: 190,
  mousePull: 0.022, // negativo = el cursor empuja los nodos
  neighbors: 5, // nodos que enciende cada consulta
  cycle: 6500, // ms que dura cada consulta
  labelsFrom: 1024, // ancho mínimo para escribir el texto de la consulta
}
const LEVELS = 4 // tonos de opacidad de los enlaces

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const easeOut = (v) => 1 - (1 - clamp01(v)) ** 3

export default function NeuralBackground({ queries, noEvidence }) {
  const canvasRef = useRef(null)
  const texts = useRef({ queries, noEvidence })
  useEffect(() => {
    texts.current = { queries, noEvidence }
  }, [queries, noEvidence])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = matchMedia('(pointer: coarse)').matches
    const css = getComputedStyle(document.documentElement)
    const accent = css.getPropertyValue('--color-accent').trim() || '#27bef5'
    const bone = css.getPropertyValue('--color-bone').trim() || '#ededea'

    let nodes = []
    let width = 0
    let height = 0
    let raf = 0
    let last = 0
    let onScreen = true
    let resizeTimer
    let query = null
    let turn = 0
    const mouse = { x: 0, y: 0, active: false }
    const rand = (min, max) => Math.random() * (max - min) + min

    function resize() {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(CONFIG.maxNodes, Math.floor((width * height) / CONFIG.density))
      nodes = Array.from({ length: count }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-CONFIG.maxSpeed, CONFIG.maxSpeed),
        vy: rand(-CONFIG.maxSpeed, CONFIG.maxSpeed),
        r: rand(1, 2.2),
      }))
      query = null
    }

    /** Coloca la siguiente consulta y busca sus vecinos (una sola vez). */
    function ask(time) {
      const x = width * (turn % 2 ? 0.66 : 0.72)
      const y = height * (turn % 2 ? 0.44 : 0.32)
      const hits = nodes
        .map((n) => [n, (n.x - x) ** 2 + (n.y - y) ** 2])
        .sort((a, b) => a[1] - b[1])
        .slice(0, CONFIG.neighbors)
        .map(([n]) => n)
      query = { x, y, hits, start: time, index: turn++ }
    }

    function move() {
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
        n.x = Math.min(width, Math.max(0, n.x))
        n.y = Math.min(height, Math.max(0, n.y))
        if (!mouse.active) continue
        const dx = mouse.x - n.x
        const dy = mouse.y - n.y
        const dist = Math.hypot(dx, dy)
        if (dist < CONFIG.mouseRadius && dist > 1) {
          const force = (1 - dist / CONFIG.mouseRadius) * CONFIG.mousePull
          n.vx = Math.min(0.9, Math.max(-0.9, (n.vx + (dx / dist) * force) * 0.995))
          n.vy = Math.min(0.9, Math.max(-0.9, (n.vy + (dy / dist) * force) * 0.995))
        }
      }
    }

    function drawField() {
      const reach = CONFIG.linkDistance
      const paths = Array.from({ length: LEVELS }, () => new Path2D())
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > reach * reach) continue
          const near = 1 - Math.sqrt(d2) / reach
          const path = paths[Math.min(LEVELS - 1, (near * LEVELS) | 0)]
          path.moveTo(a.x, a.y)
          path.lineTo(b.x, b.y)
        }
      }
      ctx.strokeStyle = bone
      ctx.lineWidth = 0.7
      paths.forEach((path, i) => {
        ctx.globalAlpha = ((i + 0.5) / LEVELS) * 0.26
        ctx.stroke(path)
      })

      ctx.globalAlpha = 0.5
      ctx.fillStyle = bone
      ctx.beginPath()
      for (const n of nodes) {
        ctx.moveTo(n.x + n.r, n.y)
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
      }
      ctx.fill()
    }

    function drawQuery(time) {
      const { queries: list, noEvidence: none } = texts.current
      const { q, a } = list[query.index % list.length]
      const t = time - query.start
      const small = width < CONFIG.labelsFrom
      // En pantallas chicas queda detrás del nombre: va más tenue y sin textos.
      const fade =
        Math.min(easeOut(t / 500), clamp01((CONFIG.cycle - t) / 600)) * (small ? 0.55 : 1)
      const color = a ? accent : bone

      // Líneas que salen de la consulta hacia los artículos más cercanos.
      ctx.strokeStyle = color
      ctx.fillStyle = color
      ctx.lineWidth = 1
      query.hits.forEach((n, i) => {
        const p = easeOut((t - 500 - i * 90) / 700)
        if (!p) return
        ctx.globalAlpha = fade * (a ? 0.75 : 0.35)
        ctx.beginPath()
        ctx.moveTo(query.x, query.y)
        ctx.lineTo(query.x + (n.x - query.x) * p, query.y + (n.y - query.y) * p)
        ctx.stroke()
        if (p < 0.98) return
        ctx.globalAlpha = fade * 0.16
        ctx.beginPath()
        ctx.arc(n.x, n.y, 11, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = fade
        ctx.beginPath()
        ctx.arc(n.x, n.y, 3, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalAlpha = fade
      ctx.beginPath()
      ctx.arc(query.x, query.y, 4.5, 0, Math.PI * 2)
      ctx.fill()

      if (small) return
      ctx.font = '500 13px "JetBrains Mono", monospace'
      ctx.textBaseline = 'middle'
      chip(q, query.x + 16, query.y, bone, false)
      const verdict = easeOut((t - 1500) / 400)
      if (verdict) {
        ctx.globalAlpha = fade * verdict
        chip(a ?? none, query.x + 16, query.y + 32, color, true)
      }
    }

    function chip(text, x, y, color, filled) {
      const w = ctx.measureText(text).width + 16
      ctx.fillStyle = filled ? color : '#141414'
      ctx.fillRect(x, y - 13, w, 26)
      ctx.fillStyle = filled ? '#0a0a0a' : color
      ctx.fillText(text, x + 8, y + 1)
    }

    function paint(time) {
      ctx.clearRect(0, 0, width, height)
      drawField()
      if (query) drawQuery(time)
      ctx.globalAlpha = 1
    }

    /** Un solo fotograma: consulta resuelta y nada en movimiento. */
    function still() {
      ask(0)
      paint(CONFIG.cycle / 2)
    }

    function step(time) {
      raf = requestAnimationFrame(step)
      if (coarse && time - last < 30) return
      last = time
      move()
      if (!query || time - query.start > CONFIG.cycle) ask(time)
      paint(time)
    }

    function sync() {
      const run = onScreen && !document.hidden && !reduced && !lite.get()
      if (run && !raf) raf = requestAnimationFrame(step)
      if (!run && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    function onPointerMove(e) {
      if (!raf || e.pointerType === 'touch') return
      mouse.x = e.clientX
      mouse.y = e.clientY + window.scrollY // el canvas empieza en lo alto de la página
      mouse.active = mouse.y < height
    }
    const onLeave = () => (mouse.active = false)

    resize()
    if (reduced || lite.get()) still()
    sync()

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      sync()
    })
    io.observe(canvas)

    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        if (Math.round(canvas.getBoundingClientRect().width) === Math.round(width)) return
        resize()
        if (reduced || lite.get()) still()
      }, 150)
    })
    ro.observe(canvas)

    const offLite = lite.subscribe(sync)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', sync)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      io.disconnect()
      ro.disconnect()
      offLite()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />
}
