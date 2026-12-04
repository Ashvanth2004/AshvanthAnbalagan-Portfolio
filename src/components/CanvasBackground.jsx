import { useEffect, useRef } from 'react'

export default function CanvasBackground() {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let embers = []
    let nodes = []
    let animationId = null

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildScene()
    }

    function buildScene() {
      const width = window.innerWidth
      const height = window.innerHeight
      const isMobile = width < 640
      const nodeCount = isMobile ? 16 : Math.min(55, Math.max(24, Math.floor(width / 28)))
      const emberCount = isMobile ? 14 : Math.min(36, Math.max(16, Math.floor(width / 42)))

      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.4 + 0.6
      }))

      embers = Array.from({ length: emberCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(Math.random() * 0.35 + 0.12),
        vx: (Math.random() - 0.5) * 0.18,
        radius: Math.random() * 1.8 + 0.6,
        alpha: Math.random() * 0.45 + 0.12,
        phase: Math.random() * Math.PI * 2
      }))
    }

    function drawSubtleGrid(width, height) {
      const spacing = 72
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.018)'
      ctx.lineWidth = 1
      for (let x = 0; x < width; x += spacing) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y < height; y += spacing) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
    }

    function drawNodes(width, height) {
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i]
        node.x += node.vx
        node.y += node.vy

        if (node.x < -20) node.x = width + 20
        if (node.x > width + 20) node.x = -20
        if (node.y < -20) node.y = height + 20
        if (node.y > height + 20) node.y = -20

        const mouseDist = Math.hypot(mx - node.x, my - node.y)
        if (mouseDist < 190) {
          node.x += (mx - node.x) * 0.0025
          node.y += (my - node.y) * 0.0025
        }

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = mouseDist < 190
          ? 'rgba(239, 45, 52, 0.55)'
          : 'rgba(217, 35, 41, 0.22)'
        ctx.fill()
      }

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
          if (dist < 130) {
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(217, 35, 41, ${0.1 * (1 - dist / 130)})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }
    }

    function drawEmbers(width, height, time) {
      embers.forEach((ember) => {
        ember.y += ember.vy
        ember.x += ember.vx + Math.sin(time * 0.001 + ember.phase) * 0.12
        if (ember.y < -16) {
          ember.y = height + 16
          ember.x = Math.random() * width
        }
        const twinkle = 0.65 + 0.35 * Math.sin(time * 0.003 + ember.phase)
        ctx.beginPath()
        ctx.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(242, 44, 51, ${ember.alpha * twinkle})`
        ctx.fill()
      })
    }

    function animate(time) {
      const width = window.innerWidth
      const height = window.innerHeight
      ctx.clearRect(0, 0, width, height)
      drawSubtleGrid(width, height)
      drawNodes(width, height)
      drawEmbers(width, height, time)
      animationId = requestAnimationFrame(animate)
    }

    function onMouseMove(e) {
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
