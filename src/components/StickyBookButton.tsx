import { scrollToId } from '../hooks/useReveal'

export default function StickyBookButton() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-4 lg:hidden">
      <button
        type="button"
        onClick={() => scrollToId('booking')}
        className="btn-primary w-full shadow-[0_10px_40px_rgba(201,162,39,0.35)]"
      >
        ЗАПИСАТЬСЯ
      </button>
    </div>
  )
}
