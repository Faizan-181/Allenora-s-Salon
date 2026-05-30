import { branches } from '../data'

const PhoneIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.7A2 2 0 012 0h3a2 2 0 012 1.72c.12 1 .37 1.97.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14z"/>
  </svg>
)

export default function Branches() {
  return (
    <section id="branches">
      <div className="container">
        <div className="sec-hdr reveal">
          <div className="sec-eye">Find Us</div>
          <h2 className="sec-title">Two <em>Branches</em> Serving Faisalabad</h2>
          <div className="sec-line" />
        </div>

        <div className="br-grid">
          {branches.map((b, i) => (
            <div key={b.name} className={`br-card reveal ${i > 0 ? 'rd2' : ''}`}>
              <div className="br-tag">
                <span className="br-dot" />
                {b.tag}
              </div>
              <h3 className="br-name">{b.name}</h3>
              <p className="br-addr">
                {b.address.split('\n').map((line, j) => (
                  <span key={j}>{line}{j === 0 && <br/>}</span>
                ))}
              </p>
              <div className="br-phones">
                {b.phones.map((p) => (
                  <a key={p.href} href={p.href} className="ph-link">
                    <div className="ph-ico"><PhoneIcon /></div>
                    {p.number}
                  </a>
                ))}
              </div>
              <a href={b.callHref} className="br-btn">
                <PhoneIcon /> Call This Branch
              </a>
              <div className="br-hours">
                <span className="h-dot" />
                {b.hours}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
