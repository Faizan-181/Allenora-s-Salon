// ─── MARQUEE ────────────────────────────────────────────────
export const marqueeItems = [
  'Bridal Makeup', 'Hair Treatments', 'Party Makeup',
  'Eyelash Extensions', 'Hairstyling', 'Spa and Skincare',
  'Nano Plastia', 'Artistic Coloring', 'Signature Salon',
]

// ─── HERO STATS ─────────────────────────────────────────────
export const heroStats = [
  { num: '4.1★', label: 'Google Rating', sub: '405+ Reviews' },
  { num: '2',    label: 'Locations',     sub: 'Across Faisalabad' },
  { num: '14K',  label: 'Instagram',     sub: '@allenora_annie_fsd' },
  { num: '133K', label: 'Facebook',      sub: 'Most Loved Salon' },
]

// ─── SERVICES ───────────────────────────────────────────────
export const services = [
  {
    num: '01',
    name: 'Bridal Makeup',
    desc: 'Look radiant on your most special day with our signature bridal packages crafted by expert artists using premium products.',
  },
  {
    num: '02',
    name: 'Party Makeup',
    desc: 'From festive celebrations to formal events — glam looks tailored to your personality and the occasion.',
  },
  {
    num: '03',
    name: 'Hairstyling',
    desc: 'Expert cuts, blowouts, styling and finishing — designed to complement your features and lifestyle perfectly.',
  },
  {
    num: '04',
    name: 'Hair Treatments',
    desc: 'Nano Plastia, Protein Treatments and nourishing spa care to restore shine, strength and health to your hair.',
  },
  {
    num: '05',
    name: 'Spa & Skincare',
    desc: 'Rejuvenating facials, skin treatments and full spa services to pamper your skin and restore your natural glow.',
  },
  {
    num: '06',
    name: 'Eyelash Extensions',
    desc: 'Volume, classic and hybrid lash extensions applied with precision for effortless, long-lasting beauty.',
  },
]

// ─── ABOUT STATS ────────────────────────────────────────────
export const aboutStats = [
  { val: '405+', label: 'Happy Reviews' },
  { val: '2',    label: 'City Branches' },
  { val: '14K',  label: 'Instagram Family' },
  { val: '133K', label: 'Facebook Fans' },
]

// ─── OFFERS ─────────────────────────────────────────────────
export const offers = [
  {
    badge: 'Limited Time',
    title: 'Flat 50% Off — Hair Treatments',
    desc: '50% off on Nano Plastia and Protein Hair Treatment. Available at both branches — call to book your slot today.',
    cta: 'Book This Offer',
    href: 'tel:03018666055',
    bg: '50%',
  },
  {
    badge: 'Eid Special',
    title: 'Eid Hair & Spa Deals',
    desc: 'Premium hair and spa packages designed for the season. Exclusive discounts at both locations — limited slots.',
    cta: 'Book This Offer',
    href: 'tel:03018666055',
    bg: 'Eid',
  },
  {
    badge: 'Gift Voucher',
    title: 'Free Gift Voucher on Services',
    desc: 'Avail any service worth Rs. 10,000 or more and receive a complimentary gift voucher. A perfect treat.',
    cta: 'Learn More',
    href: 'tel:03018666055',
    bg: 'Gift',
    bgSize: '36px',
  },
  {
    badge: 'Color Art',
    title: 'Artistic Coloring, Dye & Streaks',
    desc: 'Expert balayage, highlights, dye and streaks by our master colorists. Results that turn heads at every gathering.',
    cta: 'Book Consultation',
    href: '#booking',
    bg: 'Color',
    bgSize: '34px',
  },
]

// ─── BRANCHES ───────────────────────────────────────────────
export const branches = [
  {
    tag: 'Branch 01',
    name: 'D Ground Branch',
    address: '36-D Imam Hussain Road, D Ground Block D,\nPeople\'s Colony No. 1, Faisalabad',
    phones: [
      { number: '0301 8666055', href: 'tel:03018666055' },
      { number: '0317 8666055', href: 'tel:03178666055' },
    ],
    callHref: 'tel:03018666055',
    hours: 'Open Daily | 10:00 AM — 8:00 PM',
  },
  {
    tag: 'Branch 02',
    name: 'Canal Branch',
    address: 'P.5 Canal Park, East Canal Road,\nNear FCCI Building, Faisalabad',
    phones: [
      { number: '0306 8666055', href: 'tel:03068666055' },
    ],
    callHref: 'tel:03068666055',
    hours: 'Open Daily | 10:00 AM — 8:00 PM',
  },
]

// ─── REVIEWS ────────────────────────────────────────────────
export const reviews = [
  {
    stars: 5,
    text: "Annie Mansoor's work is truly exceptional. My bridal makeup was flawless — exactly what I had envisioned and even better in person. The team made me feel so comfortable throughout.",
    author: 'Ayesha R.',
    service: 'Bridal Makeup — D Ground Branch',
  },
  {
    stars: 5,
    text: 'The Nano Plastia treatment has completely transformed my hair. It is smoother, shinier and more manageable than ever before. The staff were professional and attentive throughout.',
    author: 'Sana M.',
    service: 'Nano Plastia Treatment — Canal Branch',
  },
  {
    stars: 4,
    text: 'Best party makeup in Faisalabad. I received so many compliments at the wedding. They listened carefully to my preferences and delivered exactly what I had in mind. Will always return.',
    author: 'Maham K.',
    service: 'Party Makeup — D Ground Branch',
  },
]

// ─── GALLERY POSTS ──────────────────────────────────────────
// To use real photos: set img to 'images/gallery/post-1.jpg'
export const galleryPosts = [
  {
    bg: 'radial-gradient(ellipse at 60% 30%, #D4A88A 0%, #8B5E3C 50%, #3A1E10 100%)',
    img: null,
    tag: 'Bridal',
    caption: 'Signature Bridal Makeup by Annie Mansoor',
    type: 'Photo',
    likes: '2.1K',
    comments: '84',
  },
  {
    bg: 'linear-gradient(160deg, #1A0A12 0%, #8B3050 50%, #C090A0 100%)',
    img: null,
    tag: 'Party',
    caption: 'Dramatic Party Makeup — Eid Look',
    type: 'Reel',
    likes: '4.5K',
    comments: '193',
  },
  {
    bg: 'radial-gradient(ellipse at 40% 60%, #C49A6C 0%, #6B3820 60%, #1E0C06 100%)',
    img: null,
    tag: 'Hair Treatment',
    caption: 'Nano Plastia — Silky Smooth Results',
    type: 'Photo',
    likes: '3.2K',
    comments: '112',
  },
  {
    bg: 'linear-gradient(140deg, #0A0A0A 0%, #6B1F30 50%, #C9A96E 100%)',
    img: null,
    tag: 'Makeup',
    caption: 'Instruction Makeup by Annie Mansoor',
    type: 'Video',
    likes: '1.8K',
    comments: '67',
  },
  {
    bg: 'radial-gradient(ellipse at 50% 40%, #E8C8A0 0%, #B07848 50%, #4A2810 100%)',
    img: null,
    tag: 'Hair',
    caption: 'Voluminous Hair Cut and Blowdry',
    type: 'Photo',
    likes: '2.7K',
    comments: '95',
  },
  {
    bg: 'linear-gradient(135deg, #2A0A1A 0%, #8C204A 45%, #D4908A 100%)',
    img: null,
    tag: 'Color',
    caption: 'Artistic Coloring, Dye and Streaks',
    type: 'Reel',
    likes: '5.1K',
    comments: '208',
  },
  {
    bg: 'radial-gradient(ellipse at 30% 70%, #C0A8E0 0%, #7A4890 50%, #2A1030 100%)',
    img: null,
    tag: 'Lashes',
    caption: 'Volume Eyelash Extensions',
    type: 'Photo',
    likes: '1.6K',
    comments: '54',
  },
  {
    bg: 'linear-gradient(160deg, #1A2A1A 0%, #3A6040 50%, #90C0A0 100%)',
    img: null,
    tag: 'Spa',
    caption: 'Eid Spa Deals — Treat Yourself',
    type: 'Photo',
    likes: '2.3K',
    comments: '79',
  },
]
