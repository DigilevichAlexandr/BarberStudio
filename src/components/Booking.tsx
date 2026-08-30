import { useEffect, useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { barbers } from '../data/barbers'
import { services } from '../data/services'
import { useReveal } from '../hooks/useReveal'

export interface BookingDefaults {
  service?: string
  barber?: string
  note?: string
}

interface BookingProps {
  defaults?: BookingDefaults
}

const times = [
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
]

export default function Booking({ defaults }: BookingProps) {
  const ref = useReveal()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: defaults?.service || services[0]?.name || '',
    barber: defaults?.barber || 'Любой',
    date: '',
    time: times[2],
    note: defaults?.note || '',
  })

  useEffect(() => {
    if (!defaults) return
    setForm((prev) => ({
      ...prev,
      service: defaults.service || prev.service,
      barber: defaults.barber || prev.barber,
      note: defaults.note || prev.note,
    }))
  }, [defaults])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="booking" className="section-pad">
      <div ref={ref} className="container-x reveal">
        <div className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface via-surface-2 to-bg">
          <div className="grid lg:grid-cols-2">
            <div className="border-b border-border p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-accent">
                ЗАПИСЬ
              </p>
              <h2 className="heading-display text-4xl sm:text-5xl">
                ГОТОВ К НОВОМУ ОБРАЗУ?
              </h2>
              <p className="mt-4 text-muted sm:text-lg">
                Выбери удобное время и запишись на стрижку.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-white/70">
                <li>• Ответ в течение 15–30 минут</li>
                <li>• Можно выбрать барбера и стиль заранее</li>
                <li>• Работаем каждый день 10:00–22:00</li>
              </ul>
            </div>

            <div className="p-8 sm:p-10">
              {submitted ? (
                <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-14 w-14 text-accent" />
                  <h3 className="heading-display mt-4 text-3xl">
                    Заявка отправлена!
                  </h3>
                  <p className="mt-3 max-w-sm text-muted">
                    Мы свяжемся с вами для подтверждения записи.
                  </p>
                  <button
                    type="button"
                    className="btn-outline mt-8"
                    onClick={() => setSubmitted(false)}
                  >
                    Отправить ещё
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-4">
                  <label className="grid gap-2 text-sm">
                    <span className="text-white/60">Имя</span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="rounded-xl border border-border bg-bg px-4 py-3 outline-none transition focus:border-accent"
                      placeholder="Александр"
                    />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="text-white/60">Телефон</span>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="rounded-xl border border-border bg-bg px-4 py-3 outline-none transition focus:border-accent"
                      placeholder="+375 XX XXX XX XX"
                    />
                  </label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm">
                      <span className="text-white/60">Услуга</span>
                      <select
                        value={form.service}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, service: e.target.value }))
                        }
                        className="rounded-xl border border-border bg-bg px-4 py-3 outline-none transition focus:border-accent"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                        {form.note ? (
                          <option value={form.note}>{form.note}</option>
                        ) : null}
                      </select>
                    </label>
                    <label className="grid gap-2 text-sm">
                      <span className="text-white/60">Барбер</span>
                      <select
                        value={form.barber}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, barber: e.target.value }))
                        }
                        className="rounded-xl border border-border bg-bg px-4 py-3 outline-none transition focus:border-accent"
                      >
                        <option value="Любой">Любой</option>
                        {barbers.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm">
                      <span className="text-white/60">Дата</span>
                      <input
                        required
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, date: e.target.value }))
                        }
                        className="rounded-xl border border-border bg-bg px-4 py-3 outline-none transition focus:border-accent"
                      />
                    </label>
                    <label className="grid gap-2 text-sm">
                      <span className="text-white/60">Время</span>
                      <select
                        value={form.time}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, time: e.target.value }))
                        }
                        className="rounded-xl border border-border bg-bg px-4 py-3 outline-none transition focus:border-accent"
                      >
                        {times.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  {form.note ? (
                    <p className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent">
                      Выбранный стиль: {form.note}
                    </p>
                  ) : null}
                  <button type="submit" className="btn-primary mt-2 w-full">
                    ЗАПИСАТЬСЯ
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
