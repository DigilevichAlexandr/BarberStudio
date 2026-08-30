import { useEffect } from 'react'
import { X } from 'lucide-react'
import { categoryLabels, type Hairstyle } from '../data/hairstyles'

interface HairstyleModalProps {
  style: Hairstyle
  onClose: () => void
  onBook: () => void
}

export default function HairstyleModal({
  style,
  onClose,
  onBook,
}: HairstyleModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex items-end justify-center bg-black/80 p-0 sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="animate-scale-in max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-border bg-surface sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={style.name}
      >
        <div className="relative">
          <img
            src={style.image}
            alt={style.name}
            className="h-64 w-full object-cover sm:h-80"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white backdrop-blur"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">
            {categoryLabels[style.category]}
          </p>
          <h3 className="heading-display mt-2 text-3xl sm:text-4xl">
            {style.name.toUpperCase()}
          </h3>
          <p className="mt-4 text-muted">{style.description}</p>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface-2 p-4">
              <dt className="text-xs uppercase tracking-wider text-white/40">
                Подходит
              </dt>
              <dd className="mt-1 text-sm">{style.suitableFor}</dd>
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-4">
              <dt className="text-xs uppercase tracking-wider text-white/40">
                Длина волос
              </dt>
              <dd className="mt-1 text-sm">{style.hairLength}</dd>
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-4">
              <dt className="text-xs uppercase tracking-wider text-white/40">
                Время
              </dt>
              <dd className="mt-1 text-sm">{style.duration}</dd>
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-4">
              <dt className="text-xs uppercase tracking-wider text-white/40">
                Цена
              </dt>
              <dd className="mt-1 text-sm font-semibold text-accent">
                {style.price} BYN
              </dd>
            </div>
          </dl>

          <button type="button" onClick={onBook} className="btn-primary mt-8 w-full">
            ЗАПИСАТЬСЯ
          </button>
        </div>
      </div>
    </div>
  )
}
