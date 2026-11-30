// Business settings. Edit here, then run `npm run build`.
// Anything marked TODO is shown on the site only once it is filled in.

export const site = {
  name: 'Desert EZ Key Locksmith',
  short: 'Desert EZ Key',
  url: 'https://desertezkeylocksmith.com',

  // TODO: your business phone, e.g. '(760) 555-1234'. Every call and text button uses it.
  phone: '',
  // TODO: business email for the contact page (optional).
  email: '',
  // TODO: California BSIS locksmith company license, e.g. 'LCO 7123'. State law requires it on advertising.
  license: '',
  // Set to true only once you carry liability insurance, so the site can say "Insured".
  insured: false,
  // TODO: link to your Google Business Profile, for the reviews button. Leave empty to hide it.
  googleProfile: '',
  // Optional social links.
  facebook: '',
  instagram: '',

  // Hours in Pacific time. 0 = Sunday ... 6 = Saturday.
  hours: { days: [0, 1, 2, 3, 4], open: '07:00', close: '19:00' },
  hoursText: 'Sunday to Thursday, 7 AM to 7 PM',
  closedText: 'Closed Friday and Saturday',

  warrantyDays: 90, // from the work terms in the EZ Key app
  geo: { lat: 33.7586, lng: -116.3647 }, // centre of the service area, for map schema only
};

export const brands = ['Schlage', 'Kwikset', 'Baldwin', 'Yale', 'Medeco', 'Mul-T-Lock', 'Emtek', 'Weiser', 'Defiant', 'Sargent', 'Master Lock', 'Sentry'];
export const carMakes = ['Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan', 'Hyundai', 'Kia', 'Jeep', 'Dodge', 'Ram', 'GMC', 'Lexus', 'Subaru', 'Mazda', 'Volkswagen', 'Tesla'];

// Questions that apply everywhere. City and service pages add their own.
export const generalFaqs = [
  { q: 'What are your hours?', a: 'We work Sunday to Thursday, 7 AM to 7 PM, and we are closed Friday and Saturday. If you text outside those hours, we answer first thing the next working morning.' },
  { q: 'How does pricing work?', a: 'We give you a free estimate on site. We look at the lock, key or car first, tell you exactly what the job will be, and start only once you say yes. Nothing is added without your OK.' },
  { q: 'Do I need to show ID?', a: 'Yes. Before we open a home, car, business or safe, we check that you live there, own it or are allowed to have it opened. A driver license plus a registration, lease, bill or insurance card usually covers it. It protects you as much as anyone.' },
  { q: 'Which areas do you cover?', a: 'The Coachella Valley from Desert Hot Springs to Coachella: Palm Springs, Cathedral City, Rancho Mirage, Thousand Palms, Palm Desert, Bermuda Dunes, La Quinta, Indio and Coachella, plus Cabazon on the I-10.' },
  { q: 'Is your work guaranteed?', a: 'Our workmanship is warranted for 90 days, and parts carry their maker’s warranty. If something we did isn’t right, call us and we’ll come back.' },
];
