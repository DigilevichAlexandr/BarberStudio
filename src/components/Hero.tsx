import { MapPin, Clock } from 'lucide-react'
import { images } from '../data/images'
import { scrollToId } from '../hooks/useReveal'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden">
      <img
        src={images.hero}
        alt="Барбер за работой в Barber Studio"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.45)_100%)]" />

      <div className="relative container-x flex min-h-[100svh] flex-col justify-end pb-28 pt-28 sm:justify-center sm:pb-20">
        <p className="animate-fade-up mb-4 text-xs font-semibold tracking-[0.28em] text-accent sm:text-sm">
          PREMIUM BARBERSHOP · MINSK
        </p>
        <h1 className="heading-display animate-fade-up delay-100 max-w-4xl text-5xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
          YOUR STYLE.
          <br />
          YOUR BARBER.
        </h1>
        <p className="animate-fade-up delay-200 mt-5 max-w-xl text-base text-white/75 sm:text-lg">
          Мужские стрижки, борода и стиль в одном месте.
        </p>

        <div className="animate-fade-up delay-300 mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => scrollToId('booking')} className="btn-primary">
            ЗАПИСАТЬСЯ
          </button>
          <button type="button" onClick={() => scrollToId('gallery')} className="btn-outline">
            НАШИ РАБОТЫ
          </button>
        </div>

        <div className="animate-fade-up delay-400 mt-10 flex flex-wrap gap-5 text-sm text-white/70">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" />
            Minsk
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-accent" />
            Mon–Sun 10:00–22:00
          </span>
        </div>
      </div>
    </section>
  )
}
