import { useState } from 'react'

const serviceOptions = [
  'Bridal Makeup', 'Party Makeup', 'Hairstyling & Blowdry', 'Hair Cut',
  'Nano Plastia Treatment', 'Protein Hair Treatment',
  'Eyelash Extensions', 'Spa & Facial', 'Artistic Coloring / Highlights', 'Other',
]

const LocationIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)
const PhoneIcon = ({ color = 'rgba(255,255,255,0.55)' }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.7A2 2 0 012 0h3a2 2 0 012 1.72c.12 1 .37 1.97.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14z"/>
  </svg>
)

export default function BookingForm() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', branch: '', date: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.name.trim() || !form.phone.trim() || !form.service) {
      setError('Please fill in your name, phone number and desired service.')
      return
    }
    setSubmitted(true)
    setForm({ name: '', phone: '', service: '', branch: '', date: '', notes: '' })
    setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <section id="booking">
      <div className="container">
        <div className="bk-grid">
          {/* Left: Info */}
          <div className="reveal">
            <div className="sec-eye" style={{ color: 'var(--gold)' }}>Get In Touch</div>
            <h2 className="sec-title bk-title">Book Your <em>Appointment</em> Today</h2>
            <div className="sec-line" />
            <p className="bk-body">
              Ready to transform your look? Fill in the form and our team will contact you
              promptly to confirm your appointment. Or call us directly for immediate booking.
            </p>
            <div className="bk-contacts">
              {[
                { label: 'D Ground Branch', info: '0301-8666055 / 0317-8666055', Icon: PhoneIcon },
                { label: 'Canal Branch',    info: '0306-8666055',                 Icon: PhoneIcon },
                { label: 'Hours',           info: 'Open Daily — 10:00 AM to 8:00 PM', Icon: LocationIcon },
              ].map(({ label, info, Icon }) => (
                <div key={label} className="bk-ci">
                  <div className="bk-ico"><Icon /></div>
                  <div>
                    <div className="bk-ci-lbl">{label}</div>
                    <div>{info}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal rd2">
            <div className="form-card">
              <div className="form-ttl">Request an Appointment</div>
              <form onSubmit={handleSubmit} noValidate>
                <div className="f-row">
                  <div className="f-grp">
                    <label className="f-lbl" htmlFor="fname">Full Name</label>
                    <input id="fname" className="f-inp" type="text" placeholder="Your name" value={form.name} onChange={update('name')} />
                  </div>
                  <div className="f-grp">
                    <label className="f-lbl" htmlFor="fphone">Phone Number</label>
                    <input id="fphone" className="f-inp" type="tel" placeholder="03XX XXXXXXX" value={form.phone} onChange={update('phone')} />
                  </div>
                </div>

                <div className="f-grp">
                  <label className="f-lbl" htmlFor="fservice">Service Required</label>
                  <select id="fservice" className="f-inp f-sel" value={form.service} onChange={update('service')}>
                    <option value="">Select a service...</option>
                    {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="f-row">
                  <div className="f-grp">
                    <label className="f-lbl" htmlFor="fbranch">Preferred Branch</label>
                    <select id="fbranch" className="f-inp f-sel" value={form.branch} onChange={update('branch')}>
                      <option value="">Any branch</option>
                      <option>D Ground Branch</option>
                      <option>Canal Branch</option>
                    </select>
                  </div>
                  <div className="f-grp">
                    <label className="f-lbl" htmlFor="fdate">Preferred Date</label>
                    <input id="fdate" className="f-inp" type="date" value={form.date} onChange={update('date')} />
                  </div>
                </div>

                <div className="f-grp">
                  <label className="f-lbl" htmlFor="fnotes">Additional Notes</label>
                  <textarea id="fnotes" className="f-inp f-ta" placeholder="Any specific requirements or questions..." value={form.notes} onChange={update('notes')} />
                </div>

                {error && <p className="f-err">{error}</p>}
                <button type="submit" className="f-sub">Submit Appointment Request</button>
                {submitted && (
                  <div className="f-ok">
                    Your request has been received. Our team will contact you shortly to confirm your booking.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
