import { heroStats } from '../data'

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.7A2 2 0 012 0h3a2 2 0 012 1.72c.12 1 .37 1.97.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14z"/>
  </svg>
)

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Cinematic animated video background */}
      <div className="vbg">
        <div className="vbg-base" />
        <div className="vbg-orb1" />
        <div className="vbg-orb2" />
        <div className="vbg-orb3" />
        <div className="vbg-sweep" />
        <div className="vbg-overlay" />
        <div className="vbg-grain" />
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <div className="eyebrow">Faisalabad's Premier Beauty Destination</div>
          <h1 className="hero-title">
            Where Beauty
            <em>Meets Artistry</em>
          </h1>
          <p className="hero-sub">
            From bridal transformations to everyday elegance — experience signature beauty
            services crafted with expertise and care at Faisalabad's most trusted salon.
          </p>
          <div className="hero-btns">
            <a href="tel:03018666055" className="btn-p">
              <PhoneIcon /> Call Now
            </a>
            <a
              href="#booking"
              className="btn-o"
              onClick={(e) => { e.preventDefault(); document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              Book Appointment
            </a>
          </div>
        </div>

        <div className="stats-grid">
          {heroStats.map((s) => (
            <div key={s.label} className="stat-box">
              <div className="stat-num">{s.num}</div>
              <div className="stat-lbl">{s.label}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="scroll-ind">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
