import { Send, Scissors } from 'lucide-react'
import { scrollToId } from '../hooks/useReveal'
import { InstagramIcon, TikTokIcon } from './icons'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'barbers', label: 'Barbers' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contacts' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg px-4 py-12 sm:px-6 lg:px-8">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <button
              type="button"
              onClick={() => scrollToId('home')}
              className="flex items-center gap-2"
            >
              <Scissors className="h-5 w-5 text-accent" />
              <span className="heading-display text-xl tracking-[0.12em]">
                BARBER STUDIO
              </span>
            </button>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Modern men&apos;s barbershop in Minsk. Style, precision, attitude.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToId(link.id)}
                className="text-sm text-white/70 transition hover:text-accent"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex gap-3">
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 p-3 text-white/80 transition hover:border-accent hover:text-accent"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 p-3 text-white/80 transition hover:border-accent hover:text-accent"
              aria-label="Telegram"
            >
              <Send className="h-5 w-5" />
            </a>
            <a
              href="https://tiktok.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 p-3 text-white/80 transition hover:border-accent hover:text-accent"
              aria-label="TikTok"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <p className="mt-10 border-t border-border pt-6 text-sm text-white/40">
          © 2026 Barber Studio. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
