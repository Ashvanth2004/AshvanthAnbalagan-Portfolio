import { useEffect, useRef } from 'react'

const tokens = ['Java', 'Spring', 'REST', 'React', 'SQL', 'JPA', 'Docker', 'Git', 'API', 'JSON', 'HTTP', 'JWT', 'MVC', 'OOP', 'JUnit', 'Cloud']

const CanvasBackground = () => {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let nodes = []
    let tokenStreams = []
    let animationId = null
    const isMobile = window.innerWidth < 768

    const resizeCanvas = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * window.devicePixelRatio
      canvas.height = h * window.devicePixelRatio
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
      buildScene()
    }

    const buildScene = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const nodeCount = isMobile ? Math.min(30, Math.floor(w / 30)) : Math.min(90, Math.floor(w / 18))
      const streamCount = isMobile ? Math.min(12, Math.floor(w / 60)) : Math.min(38, Math.floor(w / 42))

      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1,
      }))

      tokenStreams = Array.from({ length: streamCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        speed: Math.random() * 0.55 + 0.18,
        token: tokens[Math.floor(Math.random() * tokens.length)],
        alpha: Math.random() * 0.24 + 0.08,
      }))
    }

    const drawGrid = (w, h, time) => {
      const spacing = 46
      const offset = (time * 0.015) % spacing
      ctx.strokeStyle = 'rgba(0, 209, 255, 0.055)'
      ctx.lineWidth = 1
      for (let x = -spacing + offset; x < w + spacing; x += spacing) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = -spacing + offset; y < h + spacing; y += spacing) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }
    }

    const drawNodes = (w, h) => {
      nodes.forEach((node) => {
        node.x += node.vx
        node.y += node.vy
        if (node.x < -20) node.x = w + 20
        if (node.x > w + 20) node.x = -20
        if (node.y < -20) node.y = h + 20
        if (node.y > h + 20) node.y = -20

        if (!isMobile) {
          const dist = Math.hypot(mouseRef.current.x - node.x, mouseRef.current.y - node.y)
          if (dist < 180) {
            node.x += (mouseRef.current.x - node.x) * 0.002
            node.y += (mouseRef.current.y - node.y) * 0.002
          }
        }

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0, 209, 255, 0.42)'
        ctx.fill()
      })

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
          if (d < 110) {
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(0, 209, 255, ${0.12 * (1 - d / 110)})`
            ctx.stroke()
          }
        }
      }
    }

    const drawTokenStreams = (w, h) => {
      ctx.font = '12px Courier New, monospace'
      tokenStreams.forEach((s) => {
        s.y += s.speed
        if (s.y > h + 30) {
          s.y = -30
          s.x = Math.random() * w
          s.token = tokens[Math.floor(Math.random() * tokens.length)]
          s.alpha = Math.random() * 0.24 + 0.08
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`
        ctx.fillText(`{ ${s.token} }`, s.x, s.y)
      })
    }

    const drawScanLine = (w, h, time) => {
      const y = (time * 0.045) % h
      const gradient = ctx.createLinearGradient(0, y - 40, 0, y + 40)
      gradient.addColorStop(0, 'rgba(0, 209, 255, 0)')
      gradient.addColorStop(0.5, 'rgba(0, 209, 255, 0.08)')
      gradient.addColorStop(1, 'rgba(0, 209, 255, 0)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, y - 40, w, 80)
    }

    const animate = (time) => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)
      drawGrid(w, h, time)
      drawTokenStreams(w, h)
      drawNodes(w, h)
      drawScanLine(w, h, time)
      animationId = requestAnimationFrame(animate)
    }

    const onMouseMove = (e) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()
    animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', resizeCanvas)
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} id="bgCanvas" aria-hidden="true" />
}

export default CanvasBackground