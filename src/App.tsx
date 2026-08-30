import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Barbers from './components/Barbers'
import BeforeAfter from './components/BeforeAfter'
import Reviews from './components/Reviews'
import Booking, { type BookingDefaults } from './components/Booking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StickyBookButton from './components/StickyBookButton'
import { scrollToId } from './hooks/useReveal'

export default function App() {
  const [bookingDefaults, setBookingDefaults] = useState<BookingDefaults>({})

  const bookStyle = (styleName: string) => {
    setBookingDefaults({
      service: 'Мужская стрижка',
      note: styleName,
    })
    scrollToId('booking')
  }

  const chooseBarber = (barberName: string) => {
    setBookingDefaults((prev) => ({
      ...prev,
      barber: barberName,
    }))
  }

  return (
    <div className="min-h-svh bg-bg pb-20 lg:pb-0">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery onBookStyle={bookStyle} />
        <Barbers onChooseBarber={chooseBarber} />
        <BeforeAfter />
        <Reviews />
        <Booking defaults={bookingDefaults} />
        <Contact />
      </main>
      <Footer />
      <StickyBookButton />
    </div>
  )
}
