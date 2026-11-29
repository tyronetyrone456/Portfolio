import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { hasFinePointer, reducedMotion } from '@/lib/env'

const CELL = 46 // grid pitch in CSS px
const STEP = 12 // sample spacing along each line
const REACH = 230 // radius of influence in CSS px
const PUSH = 24 // max outward displacement in CSS px

/**
 * A survey grid drawn in hairlines. Around the pointer the grid swells outward like paper
 * pressed from beneath, and the intersections nearest it are marked in the accent colour.
 * Canvas 2D; redraws only while the pointer is moving or the field is still settling.
 */
export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const fine = hasFinePointer()
    const still = reducedMotion()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pointer = { x: -1000, y: -1000, tx: -1000, ty: -1000 }
    let width = 0
    let height = 0
    let inkRgb = '237,234,228'
    let inkAlpha = 0.15
    let accent = '#d9381e'
    let visible = true
    let dirty = true

    const readColors = () => {
      const style = getComputedStyle(document.documentElement)
      const fg = style.getPropertyValue('--fg').trim()
      accent = style.getPropertyValue('--accent').trim() || accent
      const n = parseInt(fg.replace('#', ''), 16)
      if (!Number.isNaN(n)) inkRgb = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`
      dirty = true
    }
    readColors()
    const themeObserver = new MutationObserver(readColors)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      inkAlpha = width < 700 ? 0.085 : 0.15
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dirty = true
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = event.clientX - rect.left
      pointer.ty = event.clientY - rect.top
    }
    if (fine && !still) window.addEventListener('pointermove', onMove, { passive: true })

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(canvas)

    // Returns the displaced position of a grid vertex and how strongly the pointer affects it.
    const warp = (x: number, y: number): [number, number, number] => {
      const dx = x - pointer.x
      const dy = y - pointer.y
      const dist = Math.hypot(dx, dy) || 1
      const f = Math.exp(-((dist / REACH) ** 2))
      const push = f * PUSH
      return [x + (dx / dist) * push, y + (dy / dist) * push, f]
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1
      ctx.strokeStyle = `rgba(${inkRgb},${inkAlpha})`
      ctx.beginPath()
      for (let x = 0; x <= width + CELL; x += CELL) {
        for (let y = 0; y <= height + STEP; y += STEP) {
          const [px, py] = warp(x, y)
          if (y === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
      }
      for (let y = 0; y <= height + CELL; y += CELL) {
        for (let x = 0; x <= width + STEP; x += STEP) {
          const [px, py] = warp(x, y)
          if (x === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
      }
      ctx.stroke()

      // Registration marks where the pointer is leaning on the grid.
      ctx.strokeStyle = accent
      ctx.beginPath()
      for (let x = 0; x <= width + CELL; x += CELL) {
        for (let y = 0; y <= height + CELL; y += CELL) {
          const [px, py, f] = warp(x, y)
          if (f < 0.1) continue
          const r = 2 + f * 5
          ctx.moveTo(px - r, py)
          ctx.lineTo(px + r, py)
          ctx.moveTo(px, py - r)
          ctx.lineTo(px, py + r)
        }
      }
      ctx.stroke()
    }

    const tick = (time: number) => {
      if (!visible || document.hidden) return
      // Touch devices have no pointer: a slow Lissajous drift stands in for one.
      if (!fine) {
        pointer.tx = width * (0.5 + 0.34 * Math.sin(time * 0.3))
        pointer.ty = height * (0.42 + 0.26 * Math.sin(time * 0.43 + 1.2))
      }
      const dx = pointer.tx - pointer.x
      const dy = pointer.ty - pointer.y
      if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08 || dirty || !fine) {
        pointer.x += dx * 0.085
        pointer.y += dy * 0.085
        draw()
        dirty = false
      }
    }

    if (still) draw()
    else gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('pointermove', onMove)
      resizeObserver.disconnect()
      themeObserver.disconnect()
      io.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
}
