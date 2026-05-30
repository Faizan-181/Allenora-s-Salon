# Alle'nora Annie's Signature Salon — React Website

A modern, fully animated, component-based React website built with **Vite + React 18**.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| React Context API | Mobile menu state |
| CSS (App.css) | Styling, animations, responsive |
| Intersection Observer | Scroll reveal animations |

---

## Project Structure

```
allenora-salon-react/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              ← React entry point
    ├── App.jsx               ← Root component, wires everything together
    ├── App.css               ← All styles + animations + responsive
    ├── context/
    │   └── MenuContext.jsx   ← Mobile menu open/close state (Context API)
    ├── data/
    │   └── index.js          ← All static content (services, offers, reviews, etc.)
    └── components/
        ├── Navbar.jsx        ← Sticky nav with scroll effect
        ├── MobileMenu.jsx    ← Full-screen mobile menu overlay
        ├── Hero.jsx          ← Cinematic animated video-style hero
        ├── MarqueeBar.jsx    ← Scrolling services ticker
        ├── Services.jsx      ← 6 service cards with hover effects
        ├── About.jsx         ← Brand story + stats
        ├── Offers.jsx        ← Current promotions grid
        ├── Branches.jsx      ← Two branch cards with call buttons
        ├── Reviews.jsx       ← Rating banner + 3 review cards
        ├── Gallery.jsx       ← Instagram-style photo grid
        ├── BookingForm.jsx   ← Controlled React form with validation
        ├── Footer.jsx        ← Links, contact, social icons
        └── FloatCTA.jsx      ← Fixed call + WhatsApp buttons
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser at
http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

---

## Adding Real Photos to Gallery

1. Place salon photos in `src/assets/gallery/` (e.g. `post-1.jpg`)
2. Import them in `src/data/index.js`:
   ```js
   import post1 from '../assets/gallery/post-1.jpg'
   ```
3. Update the gallery post entry:
   ```js
   { img: post1, tag: 'Bridal', ... }
   ```

---

## Customizing Content

All text content lives in **`src/data/index.js`**:
- `marqueeItems` — scrolling ticker text
- `heroStats` — 4 numbers on hero
- `services` — 6 service cards
- `aboutStats` — stats in about section
- `offers` — promotion cards
- `branches` — branch addresses & phone numbers
- `reviews` — customer testimonial cards
- `galleryPosts` — Instagram gallery tiles

---

## Connecting Form to Backend

In `src/components/BookingForm.jsx`, replace the `handleSubmit` function body with:

```js
const response = await fetch('/api/book', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
})
```

---

## Branches

| Branch | Address | Phone |
|--------|---------|-------|
| D Ground | 36-D Imam Hussain Road, People's Colony No. 1 | 0301-8666055, 0317-8666055 |
| Canal | P.5 Canal Park, East Canal Road, near FCCI | 0306-8666055 |

**Social:** [@allenora_annie_fsd](https://www.instagram.com/allenora_annie_fsd/)

---

*Built with React 18 + Vite. Zero external UI libraries.*
