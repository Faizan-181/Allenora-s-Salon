import { galleryPosts } from '../data'

const HeartIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
  </svg>
)

const CommentIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
  </svg>
)

const IgIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="white"/>
  </svg>
)

export default function Gallery() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="gal-hdr reveal">
          <div>
            <div className="sec-eye">Instagram Feed</div>
            <h2 className="sec-title" style={{ maxWidth: 'none' }}>Our Latest <em>Work</em></h2>
            <div className="gal-note">
              <span className="ig-dot" />
              Gallery from @allenora_annie_fsd &nbsp;·&nbsp; Add real photos in /src/assets/gallery/
            </div>
          </div>
          <a
            href="https://www.instagram.com/allenora_annie_fsd/"
            target="_blank"
            rel="noreferrer"
            className="ig-btn"
          >
            <IgIcon /> Follow @allenora_annie_fsd
          </a>
        </div>
      </div>

      <div className="ig-grid">
        {galleryPosts.map((p, i) => {
          const bgStyle = p.img
            ? { backgroundImage: `url(${p.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : { background: p.bg }

          return (
            <div key={i} className="ig-tile reveal">
              <div className="ig-photo" style={bgStyle} />
              <div className="ig-type">{p.type}</div>
              <div className="ig-ov">
                <div className="ig-tag">{p.tag}</div>
                <div className="ig-cap">{p.caption}</div>
                <div className="ig-meta">
                  <div className="ig-m"><HeartIcon />{p.likes}</div>
                  <div className="ig-m"><CommentIcon />{p.comments}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="container ig-footer">
        <a
          href="https://www.instagram.com/allenora_annie_fsd/"
          target="_blank"
          rel="noreferrer"
          className="ig-view-all"
        >
          View All 762+ Posts on Instagram &rarr;
        </a>
      </div>
    </section>
  )
}
