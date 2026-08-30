import { useMemo, useState } from 'react'
import {
  categoryLabels,
  galleryCategories,
  hairstyles,
  type Hairstyle,
  type HairstyleCategory,
} from '../data/hairstyles'
import { useReveal } from '../hooks/useReveal'
import HairstyleModal from './HairstyleModal'

interface GalleryProps {
  onBookStyle: (styleName: string) => void
}

export default function Gallery({ onBookStyle }: GalleryProps) {
  const ref = useReveal()
  const [category, setCategory] = useState<HairstyleCategory>('all')
  const [selected, setSelected] = useState<Hairstyle | null>(null)

  const filtered = useMemo(() => {
    if (category === 'all') return hairstyles
    return hairstyles.filter((item) => item.category === category)
  }, [category])

  return (
    <section id="gallery" className="section-pad">
      <div ref={ref} className="container-x reveal">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-accent">
            ГАЛЕРЕЯ
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl">
            НАЙДИ СВОЙ СТИЛЬ
          </h2>
          <p className="mt-4 text-muted sm:text-lg">
            Выбери стиль. Покажи фото барберу. Мы сделаем остальное.
          </p>
        </div>

        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {galleryCategories.map((item) => {
            const active = category === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition ${
                  active
                    ? 'bg-accent text-black'
                    : 'border border-white/15 text-white/70 hover:border-accent hover:text-accent'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((style) => (
            <article
              key={style.id}
              className="group overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <button
                type="button"
                className="relative block w-full overflow-hidden"
                onClick={() => setSelected(style)}
              >
                <img
                  src={style.image}
                  alt={style.name}
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                  <p className="text-xs uppercase tracking-[0.2em] text-accent">
                    {categoryLabels[style.category]}
                  </p>
                  <h3 className="heading-display mt-1 text-2xl">{style.name}</h3>
                </div>
              </button>
              <div className="flex items-center justify-between gap-3 p-4">
                <span className="text-sm text-muted">{style.price} BYN</span>
                <button
                  type="button"
                  onClick={() => onBookStyle(style.name)}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
                >
                  Хочу такую
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <HairstyleModal
          style={selected}
          onClose={() => setSelected(null)}
          onBook={() => {
            onBookStyle(selected.name)
            setSelected(null)
          }}
        />
      )}
    </section>
  )
}
