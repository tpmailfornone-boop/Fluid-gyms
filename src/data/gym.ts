// Facts below come from the gym's public listings (Google Maps, Magicpin).
// Prices are intentionally "on request" until the owner confirms the current chart.

export const GYM = {
  name: 'FLUID Gym',
  brand: 'FLUID Active Fitness',
  area: 'Lajpat Nagar',
  tagline: 'Train hard. Move fluid.',
  address: 'L 2/104, 105, Jal Vayu Vihar Rd, Block L, Lajpat Nagar II, New Delhi, Delhi 110024',
  phoneDisplay: '099719 58585',
  phoneTel: '+919971958585',
  whatsappNumber: '919971958585',
  rating: 4.6,
  reviewCount: 63,
  since: 2004,
  lat: 28.568662,
  lng: 77.247284,
  placeId: 'ChIJnZ7ZP6vjDDkRfL86WyfwJf4',
  mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJnZ7ZP6vjDDkRfL86WyfwJf4',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=FLUID+Gym+Lajpat+Nagar&destination_place_id=ChIJnZ7ZP6vjDDkRfL86WyfwJf4',
  mapsEmbed: 'https://www.google.com/maps?q=28.568662,77.247284&z=17&output=embed',
  // Mon-Sat 6:00-23:00, Sunday closed
  openHour: 6,
  closeHour: 23,
  closedDay: 0,
} as const

/** WhatsApp deep link with a prefilled message. */
export function waLink(message: string): string {
  return `https://wa.me/${GYM.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_TRIAL = waLink(
  "Hi FLUID Gym, I'd like to book a free trial. My name is ____ and I'd prefer ____ (morning/evening).",
)

export const HOURS = [
  { day: 'Monday', time: '6:00 AM – 11:00 PM' },
  { day: 'Tuesday', time: '6:00 AM – 11:00 PM' },
  { day: 'Wednesday', time: '6:00 AM – 11:00 PM' },
  { day: 'Thursday', time: '6:00 AM – 11:00 PM' },
  { day: 'Friday', time: '6:00 AM – 11:00 PM' },
  { day: 'Saturday', time: '6:00 AM – 11:00 PM' },
  { day: 'Sunday', time: 'Closed' },
] as const

export const EQUIPMENT = [
  { name: 'Treadmills', note: 'Run, walk, incline intervals' },
  { name: 'Cross trainers', note: 'Low-impact full-body cardio' },
  { name: 'Exercise bikes', note: 'Upright and spin-style' },
  { name: 'Steppers', note: 'Legs, glutes, lungs' },
  { name: 'Barbells & plates', note: 'Squat, bench, deadlift' },
  { name: 'Dumbbells & benches', note: 'Full range, light to heavy' },
] as const

export type Photo = {
  src: string
  alt: string
  caption: string
  wide?: boolean
}

export const PHOTOS: Photo[] = [
  {
    src: '/photos/floor.webp',
    alt: 'The main training floor at FLUID Gym Lajpat Nagar, with treadmills and stretching mats',
    caption: 'The main floor',
    wide: true,
  },
  {
    src: '/photos/cardio.webp',
    alt: 'Treadmills and cross trainers under the CARDIO ZONE sign at FLUID Gym',
    caption: 'Cardio zone',
    wide: true,
  },
  {
    src: '/photos/strength.webp',
    alt: 'Strength machines along the blue STRENGTH ZONE wall at FLUID Gym',
    caption: 'Strength zone',
  },
  {
    src: '/photos/free-weights.webp',
    alt: 'Dumbbell racks and benches in the free-weights area at FLUID Gym',
    caption: 'Free weights',
  },
  {
    src: '/photos/reception.webp',
    alt: 'FLUID Active Fitness reception desk with the gym logo on a wooden wall',
    caption: 'Front desk',
    wide: true,
  },
  {
    src: '/photos/pano.webp',
    alt: 'Wide view of the FLUID Gym floor, from the cardio line to the free-weights area',
    caption: 'A full look around',
    wide: true,
  },
]

export const PROGRAMS = [
  {
    title: 'Strength & Muscle',
    label: 'Barbells + dumbbells',
    description: 'Progressive lifting for size and strength, with form checks when you need them.',
  },
  {
    title: 'Fat Loss',
    label: 'Cardio + conditioning',
    description: 'Treadmills, cross trainers and coached circuits that fit around your day.',
  },
  {
    title: 'Personal Training',
    label: '1-on-1',
    description: 'A certified trainer, a plan built around your week, and someone keeping you honest.',
  },
  {
    title: 'Beginner Start',
    label: 'First month',
    description: 'A floor walkthrough, machine settings and a simple plan so you are not guessing.',
  },
  {
    title: 'Open Floor',
    label: '6 AM – 11 PM',
    description: 'No class timetables. Train before work, after work, or in the quiet afternoon.',
  },
] as const

export const PLANS = [
  {
    name: 'Monthly',
    per: '/month',
    perks: ['Full gym floor access', 'Cardio + strength zones', 'Mon–Sat, 6 AM – 11 PM'],
    featured: false,
  },
  {
    name: 'Quarterly',
    per: '/3 months',
    perks: ['Everything in Monthly', 'One payment for three months', 'Enough time to build the habit'],
    featured: true,
  },
  {
    name: 'Annual',
    per: '/year',
    perks: ['Everything in Quarterly', 'One payment for the year', 'Best monthly value on request'],
    featured: false,
  },
] as const

// What Google reviewers consistently mention. Paraphrased, not verbatim quotes.
export const REVIEW_THEMES = [
  {
    title: 'Modern equipment',
    body: 'Members call out the treadmills, cross trainers, bikes, steppers and free weights.',
  },
  {
    title: 'Certified trainers',
    body: 'Reviewers describe the trainers as certified and supportive on the floor.',
  },
  {
    title: 'Quiet mornings',
    body: 'Google shows the gym is least busy from morning to afternoon, Monday to Saturday.',
  },
] as const

export const COACHING = [
  {
    title: 'First-week walkthrough',
    body: 'Machine settings, floor etiquette and a plan you can actually follow on your own.',
  },
  {
    title: 'Form checks',
    body: 'Squat, bench, deadlift, overhead press. Ask before the weight goes up, not after.',
  },
  {
    title: 'A plan for your goal',
    body: 'Fat loss, strength or general fitness — the training matches what you came in for.',
  },
] as const
