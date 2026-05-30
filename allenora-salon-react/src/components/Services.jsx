import { services } from '../data'

const icons = [
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2a5 5 0 100 10A5 5 0 0012 2z"/><path d="M20 21a8 8 0 10-16 0"/></svg>,
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="6"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/></svg>,
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 8C8 10 5.9 16.17 3.82 19.83 3 21.17 4.23 22 5.21 21.17c.84-.7 2-1.17 4-1.17 3 0 5 2 7 2s4-1 5-3"/></svg>,
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.5"/><line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.5"/></svg>,
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
]

const delays = ['', 'rd1', 'rd2', 'rd3', 'rd4', 'rd5']

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="sec-hdr reveal">
          <div className="sec-eye">What We Offer</div>
          <h2 className="sec-title">Signature <em>Services</em> For Every Occasion</h2>
          <div className="sec-line" />
        </div>

        <div className="svc-grid">
          {services.map((svc, i) => (
            <div key={svc.num} className={`svc-card reveal ${delays[i]}`}>
              <span className="svc-num">{svc.num}</span>
              <div className="svc-ico">{icons[i]}</div>
              <div className="svc-name">{svc.name}</div>
              <p className="svc-desc">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
