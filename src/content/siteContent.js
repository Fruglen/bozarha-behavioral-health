const deepFreeze = (value) => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach(deepFreeze);
  }
  return value;
};
export const navigation = deepFreeze([
  { label: 'Home', to: '/' }, { label: 'About', to: '/about' },
  { label: 'Our Approach', to: '/approach' }, { label: 'Services', to: '/services' },
  { label: 'Resources', to: '/resources' }, { label: 'Your Visit', to: '/your-visit' },
  { label: 'Contact', to: '/contact' }, { label: 'FAQ', to: '/faq' },
]);
export const conditionDetails = deepFreeze([
  { name: 'Anxiety disorders', summary: 'Care for persistent worry, fear, or panic that makes daily life harder.' },
  { name: 'Attention deficit hyperactivity disorder (ADHD)', summary: 'Support for attention, organization, impulsivity, and activity-level difficulties at home, school, or work.' },
  { name: 'Bipolar and related disorders', summary: 'Ongoing care for mood episodes that affect energy, activity, and daily life.' },
  { name: 'Conduct disorder', summary: 'Evaluation of ongoing behavioral concerns, with attention to development and family life.' },
  { name: 'Depressive disorders', summary: 'Support for persistent low mood, loss of interest, and changes in energy or daily life.' },
  { name: 'Insomnia', summary: 'Care for ongoing sleep difficulties, considering your routines and health history.' },
  { name: 'Obsessive-compulsive disorder (OCD)', summary: 'Support for recurring unwanted thoughts and repetitive behaviors that are hard to manage.' },
  { name: 'Oppositional defiant disorder (ODD)', summary: 'Care for persistent irritability, conflict, or defiance, considering your child’s development and family life.' },
  { name: 'Post-traumatic stress disorder (PTSD)', summary: 'Support for ongoing distress after trauma, including intrusive memories, avoidance, or feeling on alert.' },
  { name: 'Schizophrenia spectrum', summary: 'Evaluation and ongoing care for experiences affecting perception, thinking, and daily life.' },
]);
export const conditions = deepFreeze(conditionDetails.map(({ name }) => name));
export const services = deepFreeze([
  { id: 'evaluation', title: 'Comprehensive Diagnostic Evaluation', summary: 'A thorough assessment of your concerns, history, strengths, and needs to develop an individualized treatment plan' },
  { id: 'medication', title: 'Medication Management', summary: 'Understanding your medication options; selecting the best fit, prescribing, and monitoring treatment efficacy' },
  { id: 'brief-interventions', title: 'Brief Therapeutic Interventions', summary: 'Structured, focused, and time-limited interventions' },
  { id: 'wellness-referrals', title: 'Behavioral Wellness and Referral Support', summary: 'Promoting emotional well-being through supportive guidance and connections to additional resources as needed' },
]);
export const appointmentOptions = deepFreeze({
  contactMethods: ['Email', 'Phone'],
  ageGroups: ['Child 6 to 12', 'Adolescent 13 to 17', 'Adult 18 to 64', 'Older adult 65+'],
  formats: ['Virtual', 'In person', 'Either'],
  availability: ['Weekday mornings', 'Weekday afternoons', 'Weekday evenings', 'Flexible'],
});
export const siteContent = deepFreeze({
  practice: {
    name: 'Bozarha Behavioral Health, LLC', state: 'Maryland', minimumAge: 6,
    modalities: ['Virtual', 'In person'],
    address: { street: '1300 Mercantile Lane', unit: 'Suite 129-22', city: 'Largo', region: 'MD', postalCode: '20774' },
  },
  hero: {
    eyebrow: 'Welcome to Bozarha', title: 'A Safe space for you',
    description: 'Thoughtful mental health care that starts with active listening',
  },
  provider: {
    name: 'Dr. Josephine Aruvie', credentials: 'DNP, PMHNP-BC',
    title: 'Board-Certified Psychiatric-Mental Health Nurse Practitioner',
    summary: 'More than 20 years of psychiatric nursing and leadership experience, with a thoughtful, collaborative approach to care.',
    biography: [
      'Dr. Josephine Aruvie is a Board-Certified Psychiatric-Mental Health Nurse Practitioner at Bozarha Behavioral Health, LLC.',
      'Dr. Aruvie brings more than 20 years of psychiatric nursing and leadership experience across a range of healthcare settings. Her commitment to mental health led her to earn a Doctor of Nursing Practice degree at Maryville University of St. Louis, Missouri.',
      'She is a member of the Sigma Theta Tau International Honor Society of Nursing and the American Association of Nurse Practitioners.',
      'Her approach brings together psychiatric nursing experience, advanced education, and evidence-based practice. She works to create a supportive environment where people feel heard, understood, and involved in their care, with their well-being and quality of life in mind.',
      'She is also passionate about supporting people with developmental disabilities. Outside the practice, she enjoys traveling, listening to music, arts and creativity, and time with her family.',
    ],
    license: 'Dr. Aruvie provides psychiatric mental health care for ages 6 and older in Maryland and Washington, D.C.',
    isPlaceholder: false, portraitIsPlaceholder: false,
  },
  contact: {
    phone: '240-902-7831', extension: '100', phoneHref: 'tel:+12409027831',
    fax: '240-902-7832', email: 'info@bozarhabehavioralhealth.com',
    hours: 'Monday to Friday, 10 a.m. to 6 p.m. Eastern Time',
    opens: '10:00', closes: '18:00',
    closedDays: 'Closed Saturday and Sunday', responseTime: '', isPlaceholder: false,
  },
  payment: { insurance: '[Accepted insurance plans]', fees: '[Private-pay fees]', policies: '[Payment and cancellation policies]', isPlaceholder: true },
  visitDetails: { cancellationPolicy: '[Cancellation policy]', refillPolicy: '[Refill policy]', superbillPolicy: '[Superbill policy]', paymentMethods: '[Payment methods]', languages: '[Languages offered]', isPlaceholder: true },
  scheduling: { portalUrl: '', vendor: '[Secure scheduling platform]', isPlaceholder: true },
  pages: {
    approach: {
      title: 'Holistic, Individualized, Patient-Centered',
      holistic: {
        title: 'Body, mind, and soul.',
        introduction: 'Your biology, lifestyle, and environment all matter to your well-being.',
        dimensions: ['Mental', 'Emotional', 'Physical', 'Spiritual'],
        treatment: 'Your care may combine medication management, lifestyle changes, and therapeutic support, based on your needs.',
        practices: ['Talk therapy', 'Mindfulness', 'Healthy eating', 'Exercise', 'Sleep'],
        therapyScope: 'Therapeutic support includes brief interventions or referrals when appropriate.',
      },
    },
    services: {
      title: 'Care across the lifespan', introduction: 'Ages 6 and older',
      evaluationSummary: 'An in depth review of your concerns, history, strength, and treatment plan.',
      adult: { title: 'Adults & older adults', body: 'Support for your overall mental health wellbeing and everyday life challenges' },
      childFamily: { title: 'Children, teens & families', body: 'Care for ages 6 and older with room for everyone' },
      scope: 'We begin with an evaluation, then discuss treatment options and next steps with you.',
    },
    about: {
      title: 'Care built on trust.', introduction: 'A practice built on a strong therapeutic patient-provider relationship.',
      philosophy: 'Trust grows through a strong therapeutic patient-provider relationship. Dr. Aruvie believes care should reflect each person’s needs, experiences, and personal choices.',
    },
    crisis: {
      title: 'Crisis support', practiceLabel: 'Bozarha Behavioral Health, LLC', emergencyNotice: 'Bozarha Behavioral Health is not an emergency service.',
      supportDetails: 'in the United States for 24/7 crisis support.', dangerDetails: 'or go to the nearest emergency department if there is immediate danger.',
      footerWebsiteNotice: 'This website is not an emergency service.', footerPracticeNotice: 'Bozarha Behavioral Health, LLC is not an emergency service.',
      footerSupportLead: 'In the United States, call or text ', footerSupportDetails: ' for 24/7 crisis support.',
      footerDangerLead: 'For immediate danger, call ', footerDangerDetails: ' or go to the nearest emergency department.',
    },
    visit: {
      title: 'It is all about you and your expectations', eligibility: 'Care for children ages 6 and older, adolescents, adults, and older adults.',
      formats: 'Visit our Largo office or meet virtually from Maryland or Washington, D.C. Call to confirm which option is available for you.',
      firstVisit: 'Share what brings you here. Together, we’ll talk through your concerns, preferences, and next steps.',
      reviewDetailsNotice: 'Ask about availability, insurance, fees, and office policies before scheduling.',
      faqs: [
        { title: 'Who can receive care?', body: 'Children ages 6 and older, teens, adults, and older adults in Maryland and Washington, D.C. Call to confirm eligibility for your location.' },
        { title: 'Are appointments virtual or in person?', body: 'Both. You can visit the Largo office or meet virtually. The office will help you confirm an appropriate format and availability.' },
        { title: 'What happens during the first visit?', body: 'Dr. Aruvie will ask about your concerns, health history, and goals. You’ll discuss treatment options and next steps together.' },
        { title: 'Do you offer medication management?', body: 'Yes. Dr. Aruvie discusses medication options as part of your evaluation and reviews your treatment with you over time.' },
        { title: 'What should I bring?', body: 'Bring your questions. Ask the office which forms or records to prepare and how to share them before your visit.' },
        { title: 'How can I confirm insurance and costs?', body: 'Call 240-902-7831, extension 100, to discuss insurance, fees, and payment arrangements. If you are uninsured or paying yourself, ask for a written Good Faith Estimate.' },
      ],
    },
  },
  mission: 'Our mission is to provide compassionate, patient-centered, high-quality care grounded in evidence-based practice. We treat each person with dignity and respect in a supportive, nonjudgmental environment. Through individualized treatment and collaboration, we work to support mental well-being and quality of life.',
});
const { street, unit, city, region, postalCode } = siteContent.practice.address;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${street}, ${unit}, ${city}, ${region} ${postalCode}`)}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(`${street}, ${city}, ${region} ${postalCode}`)}&z=16&output=embed`;
export const legalPages = deepFreeze({
  privacy: {
    title: 'Website Privacy', updated: 'November 13, 2026',
    body: 'This page describes this public website. It does not describe the practice’s handling of clinical records.',
    sections: [
      { title: 'Using this website', paragraphs: ['This website provides practice information and links to contact the office. It does not offer patient accounts, medical intake, payment collection, or online appointment booking. The hosting service processes technical request information to deliver the website.'] },
      { title: 'Contacting the practice', paragraphs: ['Telephone and email links open your own phone or email application. Email is for general questions and is not a patient portal. Please do not include diagnoses, symptoms, medication details, medical records, or other sensitive health information. Call the practice to ask how to share information appropriately.'] },
      { title: 'Optional maps and external links', paragraphs: ['The interactive Google map loads only after you select “Load interactive map.” Loading the map or opening directions connects your browser to Google, which processes information under its own privacy policy. Other external links also follow the destination’s policies.'] },
      { title: 'Questions', paragraphs: ['For questions about this website, call 240-902-7831, extension 100, or email info@bozarhabehavioralhealth.com. For information about clinical privacy, request the practice’s Notice of Privacy Practices.'] },
    ],
    links: [{ label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy' }],
  },
  notice: {
    title: 'Notice of Privacy Practices',
    body: 'This page is not the practice’s clinical Notice of Privacy Practices. The approved notice has not been published here. Please call to request a copy.',
    sections: [{ title: 'Request the clinical notice', paragraphs: ['Call 240-902-7831, extension 100, to request the practice’s Notice of Privacy Practices and ask how to receive a copy before care. The website privacy page covers only this public website.'] }],
  },
  accessibility: {
    title: 'Accessibility',
    body: 'Bozarha is committed to an accessible website. For accommodation requests, call 240-902-7831, extension 100, or email info@bozarhabehavioralhealth.com.',
    sections: [
      { title: 'Using the website', paragraphs: ['The website supports keyboard navigation, visible focus indicators, descriptive image text, and reduced-motion preferences. You can pause animations using the motion control on the home page or in the footer.'] },
      { title: 'Need assistance?', paragraphs: ['If a page or feature is difficult to use, contact the practice. You can describe the page and the assistance you need without including medical information. The office can also help you discuss an appointment by phone.'] },
    ],
  },
  estimate: {
    title: 'Good Faith Estimate',
    body: 'If you do not have insurance or are not using insurance to pay for care, you have the right to receive a written Good Faith Estimate of expected charges.',
    sections: [
      { title: 'Ask before care', paragraphs: ['Ask the practice for an estimate before scheduling. When you schedule care at least three business days in advance, a Good Faith Estimate is generally required. You can also request one before choosing to schedule. Keep a copy for your records.'] },
      { title: 'Understand your estimate', paragraphs: ['An estimate is not a bill or a guarantee of final costs. If a provider’s bill is at least $400 more than its estimate, you may be eligible to dispute the bill. Contact the practice with billing questions and see the federal guidance for eligibility and deadlines.'] },
    ],
    links: [{ label: 'Good Faith Estimate guidance from CMS', href: 'https://www.cms.gov/medical-bill-rights/help/guides/good-faith-estimate' }],
  },
});
export const resourceArticles = deepFreeze([
  { slug: 'your-first-conversation', category: 'Getting started', title: 'Your first conversation', summary: 'What to bring, what to ask, and where to begin.', paragraphs: [
    'You do not need the perfect words for your first appointment. Start with what brought you here and what you would like help with.',
    'Bring a few questions about the evaluation, treatment options, or follow-up care. The office can explain which forms or records to prepare.',
    'Your preferences belong in the conversation. Ask for clarification and take time to understand the next steps.',
  ] },
  { slug: 'care-for-your-child', category: 'For families', title: 'Making room for your child’s voice', summary: 'Starting a conversation about care with a child or teenager.', paragraphs: [
    'Your child’s perspective matters alongside your observations. Ask what they would like you and their provider to understand. Bozarha welcomes children ages 6 and older and teens.',
    'Explain that the visit is a chance to talk, listen, and ask questions. Let your child know they do not have to find the right words.',
    'Ask the office how parents or guardians take part and what to prepare. Knowing what to expect can help everyone feel more comfortable.',
  ] },
  { slug: 'preparing-for-a-virtual-visit', category: 'Your visit', title: 'A quiet corner for your virtual visit', summary: 'A private space, a ready device, and a few minutes to settle in.', paragraphs: [
    'Choose a private place where you can speak comfortably. Headphones and a charged device can help you settle in.',
    'Check your internet connection and appointment link in advance. Follow the office’s instructions for joining the visit and completing any forms.',
    'Confirm your location and appointment format with the office before your visit. If connecting is difficult, call to discuss your options.',
  ] },
]);
