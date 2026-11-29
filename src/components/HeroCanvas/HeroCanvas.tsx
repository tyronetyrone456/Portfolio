import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { hasFinePointer, reducedMotion } from '@/lib/env'

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

/**
 * A dot lattice that bulges and warms toward the accent colour around the pointer.
 * Everything is computed per fragment, so the whole field is one draw call.
 */
const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uSpeed;
uniform float uCell;
uniform vec3 uFg;
uniform vec3 uAccent;

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 baseId = floor(p / uCell);
  float reach = uCell * (6.0 + uSpeed * 0.8);
  float push = uCell * (0.5 + min(uSpeed, 3.0) * 0.12);

  // Each dot can be pushed into a neighbouring cell, so test the surrounding 5x5 cells.
  float best = 0.0;
  float heat = 0.0;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 id = baseId + vec2(float(i), float(j));
      vec2 center = (id + 0.5) * uCell;
      vec2 d = center - uMouse;
      float dist = length(d);
      float f = exp(-(dist * dist) / (reach * reach));
      vec2 pos = center + (d / (dist + 0.001)) * f * push;
      float wave = sin(id.x * 0.33 + uTime * 0.7) * sin(id.y * 0.27 - uTime * 0.55);
      float radius = uCell * (0.06 + 0.028 * wave + 0.21 * f);
      float a = 1.0 - smoothstep(radius - 0.9, radius + 0.9, length(p - pos));
      a *= 0.3 + 0.7 * f;
      if (a > best) {
        best = a;
        heat = f;
      }
    }
  }

  // Fade toward the bottom so the type stays legible.
  float fade = mix(1.0, 0.4, smoothstep(0.45, 1.0, p.y / uRes.y));
  float alpha = best * fade;
  vec3 color = mix(uFg, uAccent, smoothstep(0.12, 0.75, heat));
  gl_FragColor = vec4(color * alpha, alpha);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function parseColor(value: string): [number, number, number] {
  const hex = value.trim().replace('#', '')
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex
  const n = parseInt(full, 16)
  if (Number.isNaN(n)) return [1, 1, 1]
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: 'low-power',
    })
    if (!gl) {
      setSupported(false)
      return
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
    const program = gl.createProgram()
    if (!vs || !fs || !program) {
      setSupported(false)
      return
    }
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setSupported(false)
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const u = {
      res: gl.getUniformLocation(program, 'uRes'),
      time: gl.getUniformLocation(program, 'uTime'),
      mouse: gl.getUniformLocation(program, 'uMouse'),
      speed: gl.getUniformLocation(program, 'uSpeed'),
      cell: gl.getUniformLocation(program, 'uCell'),
      fg: gl.getUniformLocation(program, 'uFg'),
      accent: gl.getUniformLocation(program, 'uAccent'),
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const still = reducedMotion()
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, speed: 0, seen: false }
    let width = 0
    let height = 0
    let visible = true

    const readColors = () => {
      const style = getComputedStyle(document.documentElement)
      gl.uniform3fv(u.fg, parseColor(style.getPropertyValue('--fg')))
      gl.uniform3fv(u.accent, parseColor(style.getPropertyValue('--accent')))
    }
    readColors()
    const themeObserver = new MutationObserver(readColors)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width * dpr))
      height = Math.max(1, Math.round(rect.height * dpr))
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
      gl.uniform2f(u.res, width, height)
      gl.uniform1f(u.cell, (rect.width < 700 ? 22 : 28) * dpr)
      if (!pointer.seen) {
        pointer.x = pointer.tx = width * 0.7
        pointer.y = pointer.ty = height * 0.35
      }
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = (event.clientX - rect.left) * dpr
      pointer.ty = (event.clientY - rect.top) * dpr
      pointer.seen = true
    }
    const fine = hasFinePointer()
    if (fine) window.addEventListener('pointermove', onMove, { passive: true })

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(canvas)

    const draw = (time: number) => {
      // Touch devices have no pointer: let a slow Lissajous drift stand in for one.
      if (!fine && !still) {
        pointer.tx = width * (0.5 + 0.38 * Math.sin(time * 0.35))
        pointer.ty = height * (0.4 + 0.28 * Math.sin(time * 0.52 + 1.3))
      }
      const dx = pointer.tx - pointer.x
      const dy = pointer.ty - pointer.y
      pointer.x += dx * 0.12
      pointer.y += dy * 0.12
      const speed = Math.min(Math.hypot(dx, dy) / (40 * dpr), 6)
      pointer.speed += (speed - pointer.speed) * 0.1

      gl.uniform1f(u.time, still ? 0 : time)
      gl.uniform2f(u.mouse, pointer.x, pointer.y)
      gl.uniform1f(u.speed, pointer.speed)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const tick = (time: number) => {
      if (!visible || document.hidden) return
      draw(time)
    }

    if (still) draw(0)
    else gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('pointermove', onMove)
      resizeObserver.disconnect()
      themeObserver.disconnect()
      io.disconnect()
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return supported ? (
    <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
  ) : (
    <div aria-hidden className="dot-grid absolute inset-0" />
  )
}
