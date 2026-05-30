const quickLinks = [
  ['#services','Services'],['#about','About Us'],['#offers','Current Offers'],
  ['#gallery','Gallery'],['#branches','Our Branches'],['#booking','Book Appointment'],
]
const contactLinks = [
  ['tel:03018666055','0301 8666055 (D Ground)'],
  ['tel:03178666055','0317 8666055 (D Ground)'],
  ['tel:03068666055','0306 8666055 (Canal)'],
]

const IgIcon  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/></svg>
const FbIcon  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
const WaIcon  = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id.replace('#',''))?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer>
      <div className="container">
        <div className="ft-grid">
          <div>
            <div className="ft-brand">Alle<span>'nora</span> Annie's<br/>Signature Salon</div>
            <p className="ft-tag">Faisalabad's most trusted beauty destination.<br/>Where artistry meets elegance.</p>
          </div>

          <div>
            <div className="ft-hdr">Quick Links</div>
            <div className="ft-links">
              {quickLinks.map(([href, label]) => (
                <a key={href} href={href} className="ft-lnk"
                  onClick={(e) => { e.preventDefault(); scrollTo(href) }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="ft-hdr">Contact Us</div>
            <div className="ft-links">
              {contactLinks.map(([href, label]) => (
                <a key={href} href={href} className="ft-lnk">{label}</a>
              ))}
              <span className="ft-lnk" style={{ cursor: 'default', marginTop: 6, display: 'block' }}>
                Mon–Sun: 10am – 8pm
              </span>
            </div>
          </div>
        </div>

        <div className="ft-btm">
          <div className="ft-copy">&copy; 2025 Alle'nora Annie's Signature Salon. All rights reserved.</div>
          <div className="ft-soc">
            <a href="https://www.instagram.com/allenora_annie_fsd/" target="_blank" rel="noreferrer" className="ft-sc" aria-label="Instagram"><IgIcon /></a>
            <a href="https://www.facebook.com/allenora.faisalabad/"  target="_blank" rel="noreferrer" className="ft-sc" aria-label="Facebook"><FbIcon /></a>
            <a href="https://wa.me/923018666055"                     target="_blank" rel="noreferrer" className="ft-sc" aria-label="WhatsApp"><WaIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
