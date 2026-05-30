import { useEffect } from 'react'
import { MenuProvider } from './context/MenuContext'
import Navbar from './components/Navbar'
import MobileMenu from './components/MobileMenu'
import Hero from './components/Hero'
import MarqueeBar from './components/MarqueeBar'
import Services from './components/Services'
import About from './components/About'
import Offers from './components/Offers'
import Branches from './components/Branches'
import Reviews from './components/Reviews'
import Gallery from './components/Gallery'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'
import FloatCTA from './components/FloatCTA'

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.07, rootMargin: '0px 0px -28px 0px' }
    )
    const observe = () => document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    observe()
    const mo = new MutationObserver(observe)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { observer.disconnect(); mo.disconnect() }
  }, [])

  return (
    <MenuProvider>
      <MobileMenu />
      <Navbar />
      <main>
        <Hero />
        <MarqueeBar />
        <Services />
        <About />
        <Offers />
        <Branches />
        <Reviews />
        <Gallery />
        <BookingForm />
      </main>
      <Footer />
      <FloatCTA />
    </MenuProvider>
  )
}
