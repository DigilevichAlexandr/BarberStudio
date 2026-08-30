import { useCallback, useEffect, useRef, useState } from 'react'
import { images } from '../data/images'
import { useReveal } from '../hooks/useReveal'

export default function BeforeAfter() {
  const ref = useReveal()
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(96, Math.max(4, next)))
  }, [])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return
      updateFromClientX(e.clientX)
    }
    const onUp = () => {
      dragging.current = false
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [updateFromClientX])

  return (
    <section className="section-pad">
      <div ref={ref} className="container-x reveal">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-accent">
            RESULTS
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl">
            THE DIFFERENCE
          </h2>
          <p className="mt-4 text-muted">
            Потяни слайдер — увидишь разницу до и после.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative mx-auto aspect-[4/5] max-w-3xl touch-none overflow-hidden rounded-3xl border border-border select-none sm:aspect-[16/10]"
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            updateFromClientX(e.clientX)
          }}
        >
          <img
            src={images.after}
            alt="After haircut"
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={images.before}
              alt="Before haircut"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>

          <div
            className="absolute inset-y-0 z-10 w-0.5 bg-accent"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-bg shadow-lg">
              <span className="text-xs font-bold text-accent">⟷</span>
            </div>
          </div>

          <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tracking-wider backdrop-blur">
            BEFORE
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold tracking-wider text-black">
            AFTER
          </span>
        </div>
      </div>
    </section>
  )
}
