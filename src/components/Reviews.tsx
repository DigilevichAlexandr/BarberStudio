import { Star } from 'lucide-react'
import { reviews } from '../data/reviews'
import { useReveal } from '../hooks/useReveal'

export default function Reviews() {
  const ref = useReveal()

  return (
    <section id="reviews" className="section-pad bg-surface">
      <div ref={ref} className="container-x reveal">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-accent">
            TESTIMONIALS
          </p>
          <h2 className="heading-display text-4xl sm:text-5xl lg:text-6xl">
            WHAT OUR CLIENTS SAY
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-2xl border border-border bg-surface-2 p-6 transition duration-300 hover:border-accent/30"
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-white/80">
                «{review.text}»
              </p>
              <p className="mt-6 heading-display text-lg tracking-wider">
                {review.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
