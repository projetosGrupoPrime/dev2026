import { useCallback, useEffect, useState } from 'react'
import { consumeStep, slides } from './slides'

export default function Deck() {
  const [index, setIndex] = useState(0)
  const [scale, setScale] = useState(1)
  const total = slides.length

  const go = useCallback((next) => {
    setIndex((current) => {
      const value = typeof next === 'number' ? next : current
      return Math.max(0, Math.min(total - 1, value))
    })
  }, [total])

  const next = useCallback(() => {
    if (consumeStep(1)) return
    go(index + 1)
  }, [go, index])
  const prev = useCallback(() => {
    if (consumeStep(-1)) return
    go(index - 1)
  }, [go, index])

  useEffect(() => {
    const fit = () => {
      const nextScale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080)
      setScale(nextScale)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      const forward = ['ArrowRight', 'ArrowDown', 'PageDown', ' ']
      const back = ['ArrowLeft', 'ArrowUp', 'PageUp']
      if (forward.includes(event.key)) {
        event.preventDefault()
        next()
      } else if (back.includes(event.key)) {
        event.preventDefault()
        prev()
      } else if (event.key === 'Home') {
        go(0)
      } else if (event.key === 'End') {
        go(total - 1)
      } else if (event.key === 'f' || event.key === 'F') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.()
        else document.exitFullscreen?.()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, next, prev, total])

  useEffect(() => {
    let startX = 0
    let tracking = false
    const down = (event) => {
      if (event.target.closest('button')) return
      tracking = true
      startX = event.clientX
    }
    const up = (event) => {
      if (!tracking) return
      tracking = false
      const delta = event.clientX - startX
      if (delta < -80) next()
      else if (delta > 80) prev()
    }
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [next, prev])

  const Slide = slides[index]

  return (
    <div className="viewport">
      <div className="progress" style={{ transform: `scaleX(${(index + 1) / total})` }} />
      <div className="stage-wrap">
        <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
          <div key={index} className="slide-frame">
            <Slide />
          </div>
        </div>
      </div>

      <button className="nav nav-prev" type="button" onClick={prev} disabled={index === 0} aria-label="Slide anterior">
        <span />
      </button>
      <button className="nav nav-next" type="button" onClick={next} disabled={index === total - 1} aria-label="Próximo slide">
        <span />
      </button>

      <footer className="chrome">
        <span className="chrome-count">
          {String(index + 1).padStart(2, '0')} <em>/ {String(total).padStart(2, '0')}</em>
        </span>
        <div className="dots" role="tablist" aria-label="Slides">
          {slides.map((_, dot) => (
            <button
              key={dot}
              type="button"
              role="tab"
              aria-selected={dot === index}
              aria-label={`Ir para o slide ${dot + 1}`}
              className={dot === index ? 'is-active' : undefined}
              onClick={() => go(dot)}
            />
          ))}
        </div>
        <span className="chrome-hint">{Slide.hint || 'setas para navegar · F tela cheia'}</span>
      </footer>
    </div>
  )
}
