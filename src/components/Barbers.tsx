import { barbers } from '../data/barbers'
import { scrollToId, useReveal } from '../hooks/useReveal'

interface BarbersProps {
  onChooseBarber: (barberName: string) => void
}

export default function Barbers({ onChooseBarber }: BarbersProps) {
  const ref = useReveal()

  return (
    <section id="barbers" className="section-pad bg-surface">
      <div ref={ref} className="container-x reveal">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-accent">
            КОМАНДА
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl">
            НАШИ БАРБЕРЫ
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {barbers.map((barber) => (
            <article
              key={barber.id}
              className="group overflow-hidden rounded-2xl border border-border bg-surface-2 transition duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <div className="overflow-hidden">
                <img
                  src={barber.image}
                  alt={barber.name}
                  className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="heading-display text-2xl">{barber.name}</h3>
                <p className="mt-1 text-sm text-accent">{barber.role}</p>
                <p className="mt-3 text-sm text-muted">{barber.experience}</p>
                <p className="mt-1 text-sm text-white/60">{barber.specialty}</p>
                <button
                  type="button"
                  onClick={() => {
                    onChooseBarber(barber.name)
                    scrollToId('booking')
                  }}
                  className="btn-outline mt-5 w-full border-white/15"
                >
                  ВЫБРАТЬ БАРБЕРА
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
