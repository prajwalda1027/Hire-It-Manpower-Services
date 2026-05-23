import { ServiceDetail, Review, BangaloreArea } from './types';

export const BUSINESS_INFO = {
  name: 'HIRE IT MANPOWER SERVICES',
  phone: '080883 66619',
  phoneFormatted: '+91 80883 66619',
  phoneRaw: '918088366619', // perfect for WhatsApp and tel: links
  email: 'info@hireitmanpowerservices.com',
  address: '590, 9th Main Rd, BHCS Layout, Kumaraswamy Layout 2nd Stage, Uttarahalli Hobli, Bengaluru, Karnataka 560061',
  hours: 'Open 24 hours (Mon - Sun)',
  googleRating: '4.7',
  reviewsCount: '153 Google reviews',
  uspLine: 'Verified, Certified & Trained Manpower — Eco-friendly products & 100% Satisfaction Guarantee',
  serviceAreas: 'Bengaluru (Kumaraswamy Layout, Uttarahalli, JP Nagar, Koramangala, and major surrounding neighborhoods)'
};

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'deep',
    name: 'Deep House Cleaning',
    shortDesc: 'Complete head-to-toe thorough restoration and stain removal cleaning for your home.',
    longDesc: 'Our specialized crews bring custom high-pressure floor scrubbing machinery, eco-friendly stains removers, and sanitizers to transform your house into a spotless sanctuary.',
    basePrice: 2499,
    multiplier: 600, // per extra BHK
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop',
    unitLabel: 'Home Size',
    whatsIncluded: [
      'Industrial-grade floor scrubbing & polishing',
      'Intensified bathroom wall oil/hardwater stain removal',
      'Kitchen chimneys external degreasing & cabinet cleaning',
      'Balcony washing, dry ceiling dusting, and window mesh mesh',
      'Doors, lights, switches, switchboard sanitization'
    ]
  },
  {
    id: 'part_time_maid',
    name: 'Part-Time Maid (Daily)',
    shortDesc: 'Reliable, daily home care helpers for standard sweeping, mopping, and vessel washing.',
    longDesc: 'Perfect for busy working couples and professionals. Our trained domestic helpers handle regular household maintenance on fixed daily slots.',
    basePrice: 2200, // starting per month
    multiplier: 400, // per hour increments
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800&auto=format&fit=crop',
    unitLabel: 'Daily Time',
    whatsIncluded: [
      'Floor sweeping and deep wet mopping',
      'Dishwashing, stainless steel sink washing & sanitizing',
      'Trash sorting and disposal management',
      'Basic kitchen dusting and countertop tidying',
      'Weekly couch dusting and basic balcony sweep'
    ]
  },
  {
    id: 'live_in_maid',
    name: '24-Hour Live-In Maid',
    shortDesc: 'Dedicated full-time in-house housekeeper for round-the-clock peace of mind.',
    longDesc: 'Get comprehensive elite housekeeping support. Fully background-checked house helpers who reside in your quarters to handle cooking, laundry, and round-the-clock pristine hygiene.',
    basePrice: 14999, // monthly starting
    multiplier: 1500, // levels
    image: 'https://images.unsplash.com/photo-1601160453535-4cb62bd7148a?q=80&w=800&auto=format&fit=crop',
    unitLabel: 'Requirement Tier',
    whatsIncluded: [
      'Continuous daily cleaning & organizing',
      'Indian meal preparation (Breakfast, Lunch, Dinner)',
      'Washing clothes, iron pressing, and closet arranging',
      'Grocery restocking, home safety monitoring',
      'Flexible routines matching your family values'
    ]
  },
  {
    id: 'babysitter',
    name: 'Nanny & Babysitting',
    shortDesc: 'Certified, child-loving infant care and preschool tutoring experts.',
    longDesc: 'Patient, trained child caretakers who emphasize safety, creative development, nutritional feeding, and sound habits for babies, toddlers, and school-goers.',
    basePrice: 11999,
    multiplier: 1000,
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop',
    unitLabel: 'Working Hours',
    whatsIncluded: [
      'Gentle baby feeding, bottle sterilizing, bath assistance',
      'Staging interactive educational play & screen-free times',
      'Careful child monitoring, light sibling care',
      'Napping assistance and children schedule tracking',
      'Certified background-checked and pediatric first-aid compliant'
    ]
  },
  {
    id: 'nursing_care',
    name: 'Elderly & Patient Care',
    shortDesc: 'Compassionate home nursing assistants and geriatric healthcare providers.',
    longDesc: 'Specially educated caregivers to assist senior citizens, post-surgery patients, and bedridden patients with warm physical transfers, medical alerts, and mental companion support.',
    basePrice: 13999,
    multiplier: 1500,
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop',
    unitLabel: 'Care Intensity',
    whatsIncluded: [
      'Assistance with bathing, dressing, hygiene, toilet aids',
      'Strict medication alerts, pressure sore prevention',
      'Vitals recording (Heartbeat, BP, sugar, temperature)',
      'Feeding help, fluid encouragement, and light dietary cooking',
      'Compassionate companionship, indoor physical walking help'
    ]
  },
  {
    id: 'cook_chef',
    name: 'Home Cook & Chef',
    shortDesc: 'Professional domestic cooks specialized in hygienic South & North Indian meals.',
    longDesc: 'Relish nutritious home-style breakfast, lunch, and dinner. Healthy multi-cuisine dishes customized exactly to your medical limits, oil choices, and kids preferences.',
    basePrice: 4499,
    multiplier: 800,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop',
    unitLabel: 'Meals / Person-Count',
    whatsIncluded: [
      'Multi-cuisine authentic standard meals (Roti, Curry, Sambar, Rice)',
      '100% strict kitchen station sanitization and cleanliness',
      'Managing ingredient wash-prep, spices control, and grocery recommendations',
      'Specialized children feed and diabetic-friendly preparations',
      'Hygienic chef-cap wearing, clean aprons, hand washing'
    ]
  },
  {
    id: 'standard',
    name: 'Standard Home Cleaning',
    shortDesc: 'General upkeep session including advanced vacuuming, dusting, and wiping.',
    longDesc: 'Ideal for bi-weekly or monthly maintenance. Highlights surface dusting, bathroom sanitization, and meticulous mopping of active pathways.',
    basePrice: 1499,
    multiplier: 400,
    image: 'https://images.unsplash.com/photo-1528740561666-bd247e66ad50?q=80&w=800&auto=format&fit=crop',
    unitLabel: 'Home Size',
    whatsIncluded: [
      'Advanced dry vacuuming on rugs, curtains, sofa surfaces',
      'Surface sanitation on tabletops, electronics, cabinets',
      'Basic bathroom cleaning - floor scrubbing & wash basin sweep',
      'Living room organize, bedroom bed sheets tucking',
      'Dry dust ceiling fan blades, balcony sweep'
    ]
  },
  {
    id: 'move_out',
    name: 'Move-In / Move-Out Deep Clean',
    shortDesc: 'Intensive vacant property preparation for landlords and new tenants.',
    longDesc: 'Maximize security deposit returns or step into a completely sterilized new household. Includes intensive paint splatter scrubbing, wall wiping, and inner-cabinet sanitizations.',
    basePrice: 3199,
    multiplier: 700,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop',
    unitLabel: 'Home Size',
    whatsIncluded: [
      'Thorough dusting and chemical sanitizing of all cabinets (inside & out)',
      'Spot stain scraping from walls and switchboards',
      'Floor buffing & chemical deep wash for living, kitchen, bedrooms',
      'Intensified toilet tile scale-removal and water faucet shine',
      'Ceiling cobweb absolute sweep and glass window cleaning'
    ]
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev_1',
    name: 'Annapurna Gajare',
    rating: 5,
    text: 'Good staff and providing well services. The maids they sent are polite, timely and know their cleaning jobs very well. I highly recommend Hire It Manpower Services for home needs.',
    role: 'Homeowner',
    location: 'Uttarahalli Hobli, Bengaluru',
    verified: true
  },
  {
    id: 'rev_2',
    name: 'Gayathri G',
    rating: 5,
    text: 'Good service, professional office staffs 🙂. Whenever our regular maid is on leave, they quickly arrange a substitute. Very client centric support system and transparent pricing.',
    role: 'Tech Lead at EcoSpace',
    location: 'Kumaraswamy Layout, Bengaluru',
    verified: true
  },
  {
    id: 'rev_3',
    name: 'Ravi kiran',
    rating: 5,
    text: 'Excellent service & Good customer service. Booked deep house cleaning for my new 3BHK resident house in Uttarahalli, they scrubbed everything to absolute glaze. Fantastic attitude!',
    role: 'Resident Client',
    location: 'BHCS Layout, Bengaluru',
    verified: true
  },
  {
    id: 'rev_4',
    name: 'Sangeetha Gowda',
    rating: 5,
    text: 'Extremely professional infant nurse and babysitter support. The nanny is pediatric safety oriented, extremely gentle and disciplined with the child. Highly trustworthy agency.',
    role: 'Working Mother',
    location: 'JP Nagar 2nd Phase, Bengaluru',
    verified: true
  },
  {
    id: 'rev_5',
    name: 'Raghavendra Deshpande',
    rating: 5,
    text: 'Booked their Patient Care Nursing assistant for my elderly father. Their associate is certified, deeply patient, handles wheelchair movements safely, and records daily vitals punctually.',
    role: 'Senior Consultant',
    location: 'Koramangala, Bengaluru',
    verified: true
  }
];

export const BANGALORE_AREAS: BangaloreArea[] = [
  { name: 'Kumaraswamy Layout', pincode: '560061', popular: true },
  { name: 'Uttarahalli', pincode: '560061', popular: true },
  { name: 'JP Nagar', pincode: '560078', popular: true },
  { name: 'Jayanagar', pincode: '560041', popular: true },
  { name: 'BHCS Layout', pincode: '560061', popular: true },
  { name: 'Banashankari', pincode: '560050', popular: true },
  { name: 'BTM Layout', pincode: '560068', popular: false },
  { name: 'Koramangala', pincode: '560095', popular: true },
  { name: 'HSR Layout', pincode: '560102', popular: true },
  { name: 'Indiranagar', pincode: '560038', popular: true },
  { name: 'Whitefield', pincode: '560066', popular: false },
  { name: 'Bellandur', pincode: '560103', popular: false },
  { name: 'Sarjapur Road', pincode: '560035', popular: false },
  { name: 'Marathahalli', pincode: '560037', popular: false },
  { name: 'Electronic City', pincode: '560100', popular: false },
  { name: 'Basavanagudi', pincode: '560004', popular: true },
  { name: 'Malleshwaram', pincode: '560003', popular: false },
  { name: 'Rajajinagar', pincode: '560010', popular: false },
  { name: 'Hebbal', pincode: '560024', popular: false },
  { name: 'Kengeri', pincode: '560060', popular: false },
  { name: 'Bannerghatta Road', pincode: '560076', popular: true },
  { name: 'Padmanabhanagar', pincode: '560070', popular: true },
  { name: 'Yelahanka', pincode: '560064', popular: false },
  { name: 'Chandra Layout', pincode: '560040', popular: false }
];
