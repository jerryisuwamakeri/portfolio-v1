// Featured case studies. Each one gets its own page at /work/<slug>.
export const caseStudies = [
  {
    slug: 'emr',
    title: 'EMR: Electronic Medical Records',
    short: 'A hospital records system that keeps working when the internet does not.',
    lede: 'A records system for clinics and hospitals that runs on the local network, so care continues when the internet does not.',
    tags: ['Healthcare'],
    status: 'In development',
    art: 'emr',
    tint: 'blue',
    points: [
      ['22 modules', 'covering patients, encounters, laboratory, pharmacy, billing, admissions, wards and inventory.'],
      ['Secure sign-in', 'with role-based access, passkeys and two-factor authentication.'],
      ['No duplicate records:', 'every write request carries an idempotency key, so a retried request is applied only once.'],
      ['Real-time updates', 'pushed to staff over WebSockets.']
    ],
    stack: ['Go', 'Fiber', 'MySQL', 'React 19', 'TypeScript', 'TanStack Query'],
    facts: [
      ['Role', 'Co-builder, fullstack'],
      ['Modules', '22']
    ]
  },
  {
    slug: 'flipside-leisure',
    title: 'Flipside Leisure',
    short: 'Live flight, hotel and car hire booking for a luxury travel company.',
    lede: 'A booking platform for a luxury travel and concierge company. Customers book flights, hotels and car hire from live suppliers, and staff run everything from one back office.',
    tags: ['Travel', 'Booking platform'],
    status: null,
    art: 'flipside',
    tint: 'yellow',
    points: [
      ['Live inventory', 'from Duffel for flights and hotels, and from Booking.com for car hire.'],
      ['Correct prices:', 'every booking is re-quoted with the supplier before payment, so customers always pay the current price.'],
      ['Card and PayPal payments', 'recorded in a double-entry ledger that always balances.'],
      ['Launch checks:', 'one command reports anything that would block a customer before a deploy goes out.']
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Duffel API', 'PayPal', 'PHPStan'],
    facts: [
      ['Role', 'Sole engineer'],
      ['Tests', '93 test files']
    ]
  },
  {
    slug: 'traumacompendium',
    title: 'TraumaCompendium',
    short: 'Trauma education and recovery, in eight languages, on Android and the web.',
    lede: 'A trauma education and recovery platform. People learn through structured lessons, keep a private journal and track their mood, in their own language.',
    tags: ['Health education'],
    status: 'Released Dec 2026',
    art: 'trauma',
    tint: 'green',
    points: [
      ['Eight languages:', 'English, Arabic, French, Hausa, Igbo, Nigerian Pidgin, Swahili and Yoruba.'],
      ['Lessons and quizzes', 'with progress tracking, badges and PDF certificates.'],
      ['Private by design:', 'a PIN lock, journal export to JSON or CSV, and offline reading on the web.'],
      ['Built end to end:', 'the Android app, the web app, the public website, and two interchangeable backends in Go and Laravel that share one API contract.']
    ],
    stack: ['Go', 'Laravel 13', 'MySQL', 'Expo', 'React Native', 'PWA'],
    facts: [
      ['Role', 'Fullstack'],
      ['Built', 'App, web, backend']
    ]
  }
]

// Live client products, shown as cards on /work.
export const liveProjects = [
  { title: 'Lambuvet', url: 'https://lambuvet.com', sector: 'AgriTech', date: '2026', tint: 'green',
    text: 'Veterinary and livestock management for Nigerian farmers: animal and flock records, vet cases, treatment history and insurance.' },
  { title: 'Leviyah', url: 'https://leviyah.com', sector: 'E-commerce', date: '2025', tint: 'purple',
    text: 'A complete online store with a Next.js storefront, a Laravel API, media on AWS S3 and a live admin dashboard.' },
  { title: 'Spotlighthub', url: 'https://spotlighticket.com', sector: 'Ticketing', date: '2025', tint: 'yellow',
    text: 'A ticketing marketplace with instant QR tickets, Paystack, Flutterwave and Stripe checkout, and real-time sales for organisers.' },
  { title: 'Reekadia Records', url: 'https://www.reekadiarecords.com/', sector: 'Music', date: 'Aug to Sep 2026', tint: 'red',
    text: 'The official website of Afrobeats artist Reekado Banks and his label, with music, videos, tour dates, merchandise and bookings.' },
  { title: 'Tuwanx', url: 'https://tuwanx.com', sector: 'Mobile', date: '2025 to 2026', tint: 'blue',
    text: 'An iOS and Android app with its backend, built from scratch: real-time APIs, authentication and a deployment pipeline.' },
  { title: 'Fuel Smart Nigeria', url: 'https://fuelsmart.ng/', sector: 'Energy', date: '2025', tint: 'gray',
    text: 'Real-time management for fuel and CNG stations: pump tracking, billing, hardware integration and analytics.' }
]

// Public repositories.
export const openSource = [
  { title: 'WarehouseOS', lang: 'Java · Spring Boot', url: 'https://github.com/jerryisuwamakeri/WarehouseOS',
    text: 'Grain warehouse inventory with moisture and temperature tracking, spoilage risk scoring and FIFO/FEFO picking. Covered by 65 tests.' },
  { title: 'envx', lang: 'Go', url: 'https://github.com/jerryisuwamakeri/CLI',
    text: 'A command-line secrets manager with an AES-256-GCM encrypted vault and scanning for leaked API keys.' },
  { title: 'Gothicchopz API', lang: 'Laravel 12', url: 'https://github.com/jerryisuwamakeri/Gothicchopz-api',
    text: 'A restaurant management API with real-time orders over WebSockets, inventory tracking and online payments.' },
  { title: 'OTT: Online Trade Terminal', lang: 'Laravel 11', url: 'https://github.com/jerryisuwamakeri/ott',
    text: 'A marketplace where an administrator handles each order, with live chat and Bitcoin payouts at live exchange rates.' }
]

export const hostOf = url => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
