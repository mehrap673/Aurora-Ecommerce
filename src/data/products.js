// Note: keep images clean (no big embedded labels) so card overlays never clash.
const svg = (label, a = '#3b82f6', b = '#a855f7') =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1050" viewBox="0 0 1400 1050">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${a}" stop-opacity="0.95"/>
        <stop offset="1" stop-color="${b}" stop-opacity="0.95"/>
      </linearGradient>
      <radialGradient id="r" cx="35%" cy="30%" r="70%">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/>
        <stop offset="1" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
      <filter id="blur">
        <feGaussianBlur stdDeviation="26"/>
      </filter>
    </defs>
    <rect width="1400" height="1050" fill="#050505"/>
    <rect x="-120" y="-220" width="1800" height="1400" fill="url(#g)" opacity="0.45"/>
    <circle cx="410" cy="300" r="260" fill="url(#r)"/>
    <g opacity="0.9" filter="url(#blur)">
      <circle cx="1080" cy="230" r="220" fill="${b}" opacity="0.28"/>
      <circle cx="1040" cy="760" r="260" fill="${a}" opacity="0.22"/>
    </g>
    <g font-family="Manrope, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial" fill="#fff">
      <text x="78" y="122" font-size="40" opacity="0.88">AURORA</text>
      <text x="78" y="176" font-size="24" opacity="0.68">Premium Series</text>
      <text x="78" y="1004" font-size="20" opacity="0.55">${label}</text>
    </g>
    <rect x="70" y="70" width="1260" height="910" rx="44" fill="none" stroke="#ffffff" opacity="0.08"/>
  </svg>
`)}`.trim()

export const categories = [
  { id: 'phones', name: 'Phones' },
  { id: 'audio', name: 'Audio' },
  { id: 'wearables', name: 'Wearables' },
  { id: 'laptops', name: 'Laptops' },
  { id: 'home', name: 'Home' },
]

export const products = [
  {
    id: 'aura-x1',
    name: 'Aurora X1',
    category: 'phones',
    price: 999,
    rating: 4.8,
    reviews: 2841,
    badge: 'New',
    short: 'A titanium-grade edge with an infinite display.',
    description:
      'Aurora X1 blends a near-borderless panel with a precision-milled frame and a camera stack tuned for low-light clarity. Designed for a quiet kind of power.',
    highlights: ['6.7" Infinite OLED', 'Titanium-grade frame', '48MP Night Array', 'All‑day battery'],
    colors: ['Obsidian', 'Frost', 'Nebula'],
    image: svg('Aurora X1', '#2563eb', '#a855f7'),
    gallery: [
      svg('Aurora X1 • Front', '#2563eb', '#a855f7'),
      svg('Aurora X1 • Detail', '#60a5fa', '#a855f7'),
      svg('Aurora X1 • Camera', '#2563eb', '#7c3aed'),
    ],
    features: [
      { title: 'Adaptive 120Hz', text: 'Smooth where it matters, efficient where it counts.' },
      { title: 'Ceramic Shield', text: 'Hard-wearing glass tuned for everyday drops.' },
      { title: 'Spatial Audio', text: 'Immersive, room-filling stereo in your pocket.' },
    ],
    tags: ['flagship', 'premium'],
  },
  {
    id: 'aura-buds-pro',
    name: 'Aurora Buds Pro',
    category: 'audio',
    price: 249,
    rating: 4.7,
    reviews: 12650,
    badge: 'Best Seller',
    short: 'Noise cancellation that feels like silence.',
    description:
      'A refined acoustic chamber meets adaptive cancellation for an airy, high-resolution sound. Tuned for comfort and built for commute-to-calm.',
    highlights: ['Adaptive ANC', 'Hi‑Res drivers', 'Wireless charging', 'Transparency Mode'],
    colors: ['Obsidian', 'Pearl'],
    image: svg('Aurora Buds Pro', '#3b82f6', '#7c3aed'),
    gallery: [
      svg('Buds Pro • Case', '#3b82f6', '#7c3aed'),
      svg('Buds Pro • Fit', '#60a5fa', '#a855f7'),
      svg('Buds Pro • Detail', '#2563eb', '#7c3aed'),
    ],
    features: [
      { title: 'Pressure‑relief vents', text: 'Comfort that stays comfortable.' },
      { title: 'Beamforming mics', text: 'Voice clarity with wind resistance.' },
      { title: 'Smart EQ', text: 'Auto-tunes to your ear shape.' },
    ],
    tags: ['audio', 'travel'],
  },
  {
    id: 'aura-watch-s',
    name: 'Aurora Watch S',
    category: 'wearables',
    price: 399,
    rating: 4.6,
    reviews: 7422,
    badge: 'Featured',
    short: 'A health companion with a sapphire finish.',
    description:
      'Designed to disappear on your wrist and reappear when you need it. Aurora Watch S delivers wellness insights, workouts, and a crisp always-on display.',
    highlights: ['Sapphire glass', 'Always‑on OLED', 'Sleep insights', 'GPS + LTE'],
    colors: ['Graphite', 'Silver', 'Midnight'],
    image: svg('Aurora Watch S', '#0ea5e9', '#a855f7'),
    gallery: [
      svg('Watch S • Face', '#0ea5e9', '#a855f7'),
      svg('Watch S • Edge', '#38bdf8', '#7c3aed'),
      svg('Watch S • Strap', '#0ea5e9', '#8b5cf6'),
    ],
    features: [
      { title: 'Vitals dashboard', text: 'Trends across sleep, stress, and recovery.' },
      { title: 'Precision sensors', text: 'Engineered for consistent readings.' },
      { title: 'Workout studio', text: 'Guided sessions on a bright display.' },
    ],
    tags: ['health', 'fitness'],
  },
  {
    id: 'aura-book-air',
    name: 'AuroraBook Air',
    category: 'laptops',
    price: 1299,
    rating: 4.9,
    reviews: 3920,
    badge: 'Ultra',
    short: 'Featherweight power. Studio-grade color.',
    description:
      'A slim chassis and a vivid panel for creators who travel. Whisper-quiet thermals, a comfortable keyboard, and a battery built for long days.',
    highlights: ['14" P3 display', 'All‑day battery', 'Silent cooling', 'Magnesium alloy'],
    colors: ['Midnight', 'Starlight'],
    image: svg('AuroraBook Air', '#2563eb', '#22c55e'),
    gallery: [
      svg('AuroraBook • Open', '#2563eb', '#22c55e'),
      svg('AuroraBook • Keyboard', '#60a5fa', '#22c55e'),
      svg('AuroraBook • Side', '#2563eb', '#16a34a'),
    ],
    features: [
      { title: 'Color-true panel', text: 'Calibrated for accurate work.' },
      { title: 'Instant wake', text: 'Open. Create. Done.' },
      { title: 'Studio mics', text: 'Clean audio for calls and capture.' },
    ],
    tags: ['creator', 'portable'],
  },
  {
    id: 'aura-home-speaker',
    name: 'Aurora Home Speaker',
    category: 'home',
    price: 299,
    rating: 4.5,
    reviews: 2180,
    badge: 'Ambient',
    short: 'Room-filling sound with a soft glow.',
    description:
      'A sculpted fabric body and a hidden light ring. Rich bass, clear mids, and a presence that complements any space.',
    highlights: ['360° audio', 'Ambient light ring', 'Multi-room', 'Voice control ready'],
    colors: ['Stone', 'Charcoal'],
    image: svg('Aurora Home Speaker', '#a855f7', '#3b82f6'),
    gallery: [
      svg('Home Speaker • Front', '#a855f7', '#3b82f6'),
      svg('Home Speaker • Light', '#c084fc', '#60a5fa'),
      svg('Home Speaker • Detail', '#9333ea', '#2563eb'),
    ],
    features: [
      { title: 'Dynamic bass', text: 'Punchy lows with controlled bloom.' },
      { title: 'Auto room tuning', text: 'Adapts to where it lives.' },
      { title: 'Touch controls', text: 'Elegant, minimal interaction.' },
    ],
    tags: ['home', 'audio'],
  },
  {
    id: 'aura-buds-mini',
    name: 'Aurora Buds Mini',
    category: 'audio',
    price: 129,
    rating: 4.4,
    reviews: 9803,
    badge: 'Compact',
    short: 'Pocketable sound with premium clarity.',
    description:
      'A tiny case with a big personality. Aurora Buds Mini delivers crisp treble, warm mids, and a secure fit for everyday movement.',
    highlights: ['Compact case', 'Balanced tuning', 'Low-latency mode', '12h total battery'],
    colors: ['Pearl', 'Midnight'],
    image: svg('Aurora Buds Mini', '#22c55e', '#3b82f6'),
    gallery: [
      svg('Buds Mini • Case', '#22c55e', '#3b82f6'),
      svg('Buds Mini • Detail', '#86efac', '#60a5fa'),
      svg('Buds Mini • Fit', '#16a34a', '#2563eb'),
    ],
    features: [
      { title: 'Secure fit', text: 'Designed for movement.' },
      { title: 'Quick pairing', text: 'Open the case. Tap connect.' },
      { title: 'Pocket-friendly', text: 'Slim profile, premium finish.' },
    ],
    tags: ['value', 'daily'],
  },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

