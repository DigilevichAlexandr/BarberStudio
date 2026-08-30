import { useEffect, useState } from 'react'
import { Menu, X, Scissors } from 'lucide-react'
import { scrollToId } from '../hooks/useReveal'

const links = [
  { id: 'home', label: 'Главная' },
  { id: 'services', label: 'Услуги' },
  { id: 'gallery', label: 'Галерея' },
  { id: 'barbers', label: 'Барберы' },
  { id: 'reviews', label: 'Отзывы' },
  { id: 'contact', label: 'Контакты' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-bg/95 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-2 text-left"
          aria-label="Barber Studio — на главную"
        >
          <Scissors className="h-5 w-5 text-accent" />
          <span className="heading-display text-lg tracking-[0.12em]">
            BARBER STUDIO
          </span>
        </button>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => go(link.id)}
              className="text-sm text-white/70 transition hover:text-accent"
            >
              {link.label}
            </button>
          ))}
          <button type="button" onClick={() => go('booking')} className="btn-primary">
            ЗАПИСАТЬСЯ
          </button>
        </nav>

        <button
          type="button"
          className="rounded-full border border-white/15 p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="animate-fade-in border-t border-white/10 bg-bg lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-4">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className="rounded-xl px-3 py-3 text-left text-base text-white/80 hover:bg-white/5 hover:text-accent"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go('booking')}
              className="btn-primary mt-2 w-full"
            >
              ЗАПИСАТЬСЯ
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
