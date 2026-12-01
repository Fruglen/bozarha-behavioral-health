import { resourceArticles } from './siteContent.js';

export const PRIMARY_ORIGIN = 'https://www.bozarhabehavioralhealth.com';
export const PRIMARY_HOST = 'www.bozarhabehavioralhealth.com';

const page = (path, title, description, indexable = true) => ({ path, title, description, indexable });
export const seoRoutes = [
  page('/', 'Psychiatric Care in Largo, Maryland | Bozarha Behavioral Health', 'Thoughtful psychiatric care for ages 6 and older. In-person visits in Largo, Maryland, and virtual care in Maryland and Washington, D.C.'),
  page('/approach', 'Our Approach to Psychiatric Care | Bozarha Behavioral Health', 'Holistic, individualized, patient-centered care that considers your biology, daily routines, surroundings, and personal choices.'),
  page('/services', 'Psychiatric Services in Largo, MD | Bozarha Behavioral Health', 'Diagnostic evaluation, medication management, brief therapeutic support, and referrals for ages 6 and older in Maryland and Washington, D.C.'),
  page('/about', 'Meet Dr. Josephine Aruvie | Bozarha Behavioral Health', 'Meet Dr. Josephine Aruvie, DNP, PMHNP-BC, and learn about the experience and patient-centered philosophy behind Bozarha Behavioral Health.'),
  page('/your-visit', 'Your First Visit | Bozarha Behavioral Health', 'What to expect from your first visit with Bozarha, how to prepare, and how to discuss in-person or virtual care with the office.'),
  page('/schedule-appointment', 'Schedule an Appointment | Bozarha Behavioral Health', 'Call 240-902-7831, extension 100, to discuss a visit with Dr. Aruvie. In-person care in Largo and virtual care in Maryland and Washington, D.C.'),
  page('/contact', 'Contact Our Largo Practice | Bozarha Behavioral Health', 'Call 240-902-7831, extension 100. Find office hours, email, and directions to Bozarha at 1300 Mercantile Lane, Suite 129-22, Largo, Maryland.'),
  page('/resources', 'Patient and Family Resources | Bozarha Behavioral Health', 'Practical guides to your first appointment, preparing your child for care, and setting up a comfortable virtual visit.'),
  ...resourceArticles.map((article) => page(`/resources/${article.slug}`, `${article.title} | Bozarha Behavioral Health`, article.summary)),
  page('/faq', 'Frequently Asked Questions | Bozarha Behavioral Health', 'Answers about ages served, visit formats, first appointments, medication management, insurance questions, and how to schedule with Bozarha.'),
  page('/website-privacy', 'Website Privacy | Bozarha Behavioral Health', 'Learn about information handling on the Bozarha Behavioral Health website and how to contact the practice with privacy questions.'),
  page('/notice-of-privacy-practices', 'Notice of Privacy Practices | Bozarha Behavioral Health', 'The practice’s approved Notice of Privacy Practices has not been published here. Contact Bozarha Behavioral Health for privacy information.', false),
  page('/accessibility', 'Website Accessibility | Bozarha Behavioral Health', 'Contact Bozarha Behavioral Health for help accessing website information or requesting an accommodation.'),
  page('/good-faith-estimate', 'Good Faith Estimate Information | Bozarha Behavioral Health', 'Find information about requesting a Good Faith Estimate and contact Bozarha Behavioral Health with questions about appointment costs.'),
  page('/crisis-support', 'Crisis Support Information | Bozarha Behavioral Health', 'Find U.S. crisis and emergency contact information. Bozarha Behavioral Health is not an emergency service.'),
];

export function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function findSeoRoute(pathname) {
  return seoRoutes.find((route) => route.path === normalizePath(pathname));
}

export function isProductionHost(hostname) {
  return hostname.toLowerCase() === PRIMARY_HOST;
}
