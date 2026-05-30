import { offers } from '../data'

const delays = ['', 'rd1', 'rd2', 'rd3']

export default function Offers() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="offers">
      <div className="container">
        <div className="sec-hdr reveal">
          <div className="sec-eye">Current Promotions</div>
          <h2 className="sec-title">Exclusive <em>Offers</em> Running Now</h2>
          <div className="sec-line" />
        </div>

        <div className="off-grid">
          {offers.map((o, i) => (
            <div key={o.title} className={`off-card reveal ${delays[i]}`}>
              <span className="off-badge">{o.badge}</span>
              <h3 className="off-title">{o.title}</h3>
              <p className="off-desc">{o.desc}</p>
              {o.href.startsWith('#') ? (
                <button
                  className="off-cta"
                  onClick={() => scrollTo(o.href.slice(1))}
                >
                  {o.cta}
                </button>
              ) : (
                <a href={o.href} className="off-cta">{o.cta}</a>
              )}
              <span className="off-bg" style={o.bgSize ? { fontSize: o.bgSize } : {}}>{o.bg}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
