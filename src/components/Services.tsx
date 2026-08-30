import { Clock } from 'lucide-react'
import { services } from '../data/services'
import { scrollToId, useReveal } from '../hooks/useReveal'

export default function Services() {
  const ref = useReveal()

  return (
    <section id="services" className="section-pad bg-surface">
      <div ref={ref} className="container-x reveal">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-accent">
            ЧТО МЫ ДЕЛАЕМ
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl">
            УСЛУГИ
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-border bg-surface-2 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="heading-display text-2xl">{service.name}</h3>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent">
                  {service.price} BYN
                </span>
              </div>
              <p className="mt-3 text-muted">{service.description}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/50">
                <Clock className="h-4 w-4" />
                {service.duration}
              </p>
              <button
                type="button"
                onClick={() => scrollToId('booking')}
                className="btn-outline mt-6 w-full border-white/15 group-hover:border-accent group-hover:text-accent"
              >
                Записаться
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
