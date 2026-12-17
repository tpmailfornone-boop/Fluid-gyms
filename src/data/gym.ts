// Facts below come from the client's Google Maps listing.
// Anything flagged SAMPLE is placeholder content to be replaced with the real thing.

export const GYM = {
  name: 'FLUID Gym',
  area: 'Lajpat Nagar',
  address: 'L 2/104, 105, Jal Vayu Vihar Rd, Block L, Lajpat Nagar II, New Delhi, Delhi 110024',
  phoneDisplay: '099719 58585',
  phoneTel: '+919971958585',
  whatsapp: 'https://wa.me/919971958585?text=Hi%20FLUID%20Gym%2C%20I%27d%20like%20to%20book%20a%20free%20trial.',
  rating: 4.6,
  reviewCount: 63,
  lat: 28.568662,
  lng: 77.247284,
  mapsUrl: 'https://www.google.com/maps/place/FLUID+Gym,+Lajpat+Nagar/@28.568662,77.247284,17z',
  mapsEmbed: 'https://www.google.com/maps?q=28.568662,77.247284&z=17&output=embed',
  // Mon-Sat 6:00-23:00, Sunday closed
  openHour: 6,
  closeHour: 23,
  closedDay: 0,
} as const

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

// SAMPLE programs
export const PROGRAMS = [
  { title: 'Strength & Muscle', label: 'Barbells + dumbbells', description: 'Structured lifting blocks for size and strength.' },
  { title: 'Fat Loss', label: 'Cardio + conditioning', description: 'Cardio floor plus coached circuits.' },
  { title: 'Personal Training', label: '1-on-1', description: 'Certified trainers, a plan built around you.' },
  { title: 'Beginner Onboarding', label: 'Start here', description: 'Form checks and a first-month roadmap.' },
  { title: 'Cardio Zone', label: 'Treadmills · bikes · steppers', description: 'Plenty of machines for all fitness levels.' },
] as const

// SAMPLE pricing. Replace with the gym's real plans.
export const PLANS = [
  { name: 'Monthly', price: '₹2,500', per: '/month', perks: ['Full gym floor access', 'Cardio + strength zones', 'Mon–Sat, 6 AM – 11 PM'], featured: false },
  { name: 'Quarterly', price: '₹6,500', per: '/3 months', perks: ['Everything in Monthly', 'Free orientation session', 'Body-composition check-in'], featured: true },
  { name: 'Annual', price: '₹18,000', per: '/year', perks: ['Everything in Quarterly', 'Best value per month', 'Priority trainer booking'], featured: false },
] as const

// SAMPLE trainers (placeholders, not real people)
export const TRAINERS = [
  { name: 'Coach One', role: 'Strength & Conditioning', initials: 'C1' },
  { name: 'Coach Two', role: 'Fat Loss & Nutrition', initials: 'C2' },
  { name: 'Coach Three', role: 'Beginner Coaching', initials: 'C3' },
  { name: 'Coach Four', role: 'Functional Training', initials: 'C4' },
] as const

// Themes reviewers mention on Google. Paraphrased, not verbatim quotes.
export const REVIEW_THEMES = [
  { title: 'Modern equipment', body: 'Members call out the treadmills, cross trainers, bikes, steppers and free weights.' },
  { title: 'Certified trainers', body: 'Reviewers describe the trainers as certified and supportive.' },
  { title: 'Quiet mornings', body: 'Google shows the gym is least busy from morning to afternoon, Monday to Saturday.' },
] as const
