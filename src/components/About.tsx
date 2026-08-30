import { images } from '../data/images'
import { useReveal } from '../hooks/useReveal'

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="section-pad">
      <div ref={ref} className="container-x reveal">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-accent">
              О НАС
            </p>
            <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl">
              БОЛЬШЕ, ЧЕМ
              <br />
              ПРОСТО СТРИЖКА
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Мы создаём не просто стрижки. Мы создаём стиль, который подходит
              именно вам.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <img
              src={images.aboutInterior}
              alt="Интерьер барбершопа"
              className="h-44 w-full rounded-2xl object-cover sm:h-56 lg:h-64"
            />
            <img
              src={images.aboutBarber}
              alt="Барбер за работой"
              className="mt-8 h-44 w-full rounded-2xl object-cover sm:mt-10 sm:h-56 lg:h-64"
            />
            <img
              src={images.aboutHaircut}
              alt="Крупный план стрижки"
              className="-mt-4 h-44 w-full rounded-2xl object-cover sm:h-56 lg:h-64"
            />
            <img
              src={images.aboutTools}
              alt="Инструменты барбера"
              className="mt-4 h-44 w-full rounded-2xl object-cover sm:mt-6 sm:h-56 lg:h-64"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
