import { useEffect, useRef } from 'react'

const COLORS = ['#F9B13E', '#FFFFFF', '#FFE0A8', '#C47F24', '#FFF4DE', '#8C5A16']

function rand(min, max) {
  return min + Math.random() * (max - min)
}

function makePiece(x, y, power, fromTop = false) {
  const angle = fromTop ? rand(-0.4, 0.4) : rand(0, Math.PI * 2)
  const speed = fromTop ? rand(1.4, 3.6) : rand(power * 0.25, power)
  return {
    x,
    y,
    vx: fromTop ? rand(-1.4, 1.4) : Math.cos(angle) * speed,
    vy: fromTop ? speed : Math.sin(angle) * speed - rand(2, 7),
    w: rand(7, 14),
    h: rand(12, 24),
    rot: rand(0, Math.PI),
    vr: rand(-0.18, 0.18),
    color: COLORS[(Math.random() * COLORS.length) | 0],
    gravity: fromTop ? rand(0.015, 0.04) : rand(0.1, 0.22),
    life: fromTop ? rand(320, 460) : rand(170, 280),
    age: 0,
    circle: Math.random() < 0.16,
    wobble: rand(0, Math.PI * 2),
  }
}

export default function Confetti() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const width = 1920
    const height = 1080
    canvas.width = width
    canvas.height = height

    const pieces = []
    const spawn = (x, y, count, power) => {
      for (let i = 0; i < count; i += 1) pieces.push(makePiece(x, y, power))
    }

    spawn(960, 480, 150, 18)
    const timers = [
      setTimeout(() => spawn(420, 260, 70, 14), 280),
      setTimeout(() => spawn(1500, 280, 70, 14), 520),
      setTimeout(() => spawn(960, 160, 100, 13), 980),
      setTimeout(() => spawn(700, 420, 50, 12), 1600),
      setTimeout(() => spawn(1220, 440, 50, 12), 2100),
    ]

    let frame = 0
    let raf = 0

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      frame += 1
      if (frame > 20 && frame % 7 === 0) {
        pieces.push(makePiece(rand(120, 1800), -24, 0, true))
      }

      for (let i = pieces.length - 1; i >= 0; i -= 1) {
        const piece = pieces[i]
        piece.age += 1
        piece.wobble += 0.08
        piece.vy += piece.gravity
        piece.vx += Math.sin(piece.wobble) * 0.02
        piece.vx *= 0.994
        piece.x += piece.vx
        piece.y += piece.vy
        piece.rot += piece.vr
        const alpha = Math.max(0, 1 - piece.age / piece.life)

        if (alpha <= 0 || piece.y > height + 50) {
          pieces.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(piece.x, piece.y)
        ctx.rotate(piece.rot)
        ctx.globalAlpha = alpha
        ctx.fillStyle = piece.color
        if (piece.circle) {
          ctx.beginPath()
          ctx.arc(0, 0, piece.w * 0.42, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h)
        }
        ctx.restore()
      }
    }

    for (let step = 0; step < 22; step += 1) draw()
    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
  }, [])

  return <canvas ref={ref} className="confetti" aria-hidden="true" />
}
