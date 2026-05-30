import { aboutStats } from '../data'

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="abt-grid">
          <div className="reveal">
            <div className="abt-lbl">Our Story</div>
            <h2 className="abt-title">
              The Art of Making Women Feel <em>Beautiful</em>
            </h2>
            <p className="abt-body">
              Alle'nora Annie's Signature Salon was founded on a singular belief — that every
              woman deserves to feel extraordinary. Under the artistry of Annie Mansoor, we have
              built Faisalabad's most trusted beauty destination.
            </p>
            <p className="abt-body">
              From our first chair to two thriving branches, our journey has been shaped by
              thousands of transformations — bridal moments, celebrations, and everyday rituals
              that make our clients feel seen, styled, and celebrated.
            </p>
            <div className="abt-stats">
              {aboutStats.map((s) => (
                <div key={s.label} className="abt-stat">
                  <div className="abt-stat-v">{s.val}</div>
                  <div className="abt-stat-l">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="abt-visual reveal rd2">
            <div className="abt-placeholder">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(201,169,110,0.25)" strokeWidth="0.7">
                <path d="M12 2a5 5 0 100 10A5 5 0 0012 2zM4 20a8 8 0 0116 0"/>
              </svg>
              <div className="abt-placeholder-text">
                ALLE'NORA ANNIE'S<br/>SIGNATURE SALON
              </div>
              <p className="abt-placeholder-note">Replace with a professional salon photo</p>
            </div>
            <div className="abt-badge">
              <div className="abt-badge-n">4.1★</div>
              <div className="abt-badge-t">Google Rated</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
