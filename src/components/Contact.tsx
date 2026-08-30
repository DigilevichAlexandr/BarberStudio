import { MapPin, Phone, Send, Clock } from 'lucide-react'
import { images } from '../data/images'
import { useReveal } from '../hooks/useReveal'
import { InstagramIcon } from './icons'

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact" className="section-pad bg-surface">
      <div ref={ref} className="container-x reveal">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-accent">
            ЛОКАЦИЯ
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl">
            КАК НАС НАЙТИ
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-3xl border border-border bg-surface-2 p-6 sm:p-8">
            <p className="flex items-start gap-3 text-white/80">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              Минск, Беларусь
            </p>
            <a
              href="tel:+375291234567"
              className="flex items-center gap-3 text-white/80 transition hover:text-accent"
            >
              <Phone className="h-5 w-5 shrink-0 text-accent" />
              +375 29 123 45 67
            </a>
            <a
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/80 transition hover:text-accent"
            >
              <Send className="h-5 w-5 shrink-0 text-accent" />
              Telegram
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/80 transition hover:text-accent"
            >
              <InstagramIcon className="h-5 w-5 shrink-0 text-accent" />
              Instagram
            </a>
            <p className="flex items-center gap-3 text-white/80">
              <Clock className="h-5 w-5 shrink-0 text-accent" />
              Пн–Вс 10:00–22:00
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-border">
            <img
              src={images.map}
              alt="Карта района Минска"
              className="h-72 w-full object-cover sm:h-full min-h-72"
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <div className="rounded-2xl border border-white/20 bg-black/70 px-5 py-4 text-center backdrop-blur">
                <p className="heading-display text-xl tracking-wider">
                  BARBER STUDIO
                </p>
                <p className="mt-1 text-sm text-white/70">Минск, Беларусь</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
