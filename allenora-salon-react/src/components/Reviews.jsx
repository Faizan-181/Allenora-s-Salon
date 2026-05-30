import { reviews } from '../data'

const Stars = ({ count, total = 5, size = 19 }) => (
  <div className="r-stars">
    {Array.from({ length: total }).map((_, i) => (
      <span key={i} className="star" style={{ opacity: i < count ? 1 : 0.35, fontSize: size }}>★</span>
    ))}
  </div>
)

const delays = ['', 'rd2', 'rd4']

export default function Reviews() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="reviews">
      <div className="container">
        <div className="sec-hdr reveal">
          <div className="sec-eye">Client Love</div>
          <h2 className="sec-title">What Our Clients <em>Say</em></h2>
          <div className="sec-line" />
        </div>

        {/* Rating Banner */}
        <div className="rating-bar reveal">
          <div className="rating-big">4.1</div>
          <div className="r-det">
            <Stars count={4} />
            <div className="r-title">Highly Rated on Google</div>
            <div className="r-cnt">Based on 405+ verified reviews</div>
          </div>
          <div className="rating-bar-cta">
            <button className="btn-p" onClick={() => scrollTo('booking')}>
              Book an Appointment
            </button>
          </div>
        </div>

        {/* Review Cards */}
        <div className="rev-grid">
          {reviews.map((r, i) => (
            <div key={r.author} className={`rev-card reveal ${delays[i]}`}>
              <div className="rev-q">"</div>
              <Stars count={r.stars} size={12} />
              <p className="rev-txt">{r.text}</p>
              <div className="rev-auth">{r.author}</div>
              <div className="rev-date">{r.service}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
