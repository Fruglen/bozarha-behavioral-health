import { conditions, services, siteContent, appointmentOptions } from '../src/content/siteContent.js';

test('keeps conditions alphabetized', () => {
  expect(conditions).toEqual([...conditions].sort((a, b) => a.localeCompare(b)));
});

test('contains only confirmed location and age facts', () => {
  expect(siteContent.practice.state).toBe('Maryland');
  expect(siteContent.practice.minimumAge).toBe(6);
  expect(siteContent.practice.address.postalCode).toBe('20774');
  expect(siteContent.practice.modalities).toEqual(['Virtual', 'In person']);
});

test('marks unconfirmed practice data explicitly', () => {
  expect(siteContent.provider.isPlaceholder).toBe(false);
  expect(siteContent.provider.portraitIsPlaceholder).toBe(false);
  expect(siteContent.contact.isPlaceholder).toBe(false);
  expect(siteContent.payment.isPlaceholder).toBe(true);
  expect(siteContent.visitDetails.isPlaceholder).toBe(true);
  expect(siteContent.scheduling.isPlaceholder).toBe(true);
});

test('centralizes the required client-review care details without adding facts', () => {
  expect(siteContent.provider.license).toContain('Maryland and Washington, D.C.');
  expect(siteContent.contact).toMatchObject({
    phone: '240-902-7831',
    extension: '100',
    phoneHref: 'tel:+12409027831',
    fax: '240-902-7832',
    email: 'info@bozarhabehavioralhealth.com',
    hours: 'Monday to Friday, 10 a.m. to 6 p.m. Eastern Time',
    closedDays: 'Closed Saturday and Sunday',
    responseTime: '',
  });
  expect(siteContent.payment).toMatchObject({
    insurance: '[Accepted insurance plans]',
    fees: '[Private-pay fees]',
    policies: '[Payment and cancellation policies]',
  });
  expect(siteContent.visitDetails).toMatchObject({
    cancellationPolicy: '[Cancellation policy]',
    refillPolicy: '[Refill policy]',
    superbillPolicy: '[Superbill policy]',
    paymentMethods: '[Payment methods]',
    languages: '[Languages offered]',
  });
});

test('keeps approved supporting-care language specific and observable', () => {
  expect(services.find(({ id }) => id === 'wellness-referrals')).toMatchObject({
    summary: 'Promoting emotional well-being through supportive guidance and connections to additional resources as needed',
  });
  expect(services.find(({ id }) => id === 'medication').summary).toContain('monitoring treatment efficacy');
  expect(siteContent.provider.credentials).toBe('DNP, PMHNP-BC');
  expect(siteContent.provider.biography.join(' ')).toContain('listening to music');
});

test('appointment options do not request health information', () => {
  const serialized = JSON.stringify(appointmentOptions).toLowerCase();
  for (const forbidden of ['diagnosis', 'symptom', 'medication', 'insurance id', 'medical details']) {
    expect(serialized).not.toContain(forbidden);
  }
});

test('freezes nested content records and arrays', () => {
  expect(Object.isFrozen(siteContent.practice.address)).toBe(true);
  expect(Object.isFrozen(siteContent.practice.modalities)).toBe(true);
  expect(Object.isFrozen(siteContent.visitDetails)).toBe(true);
  expect(Object.isFrozen(appointmentOptions.contactMethods)).toBe(true);
  expect(Object.isFrozen(services[0])).toBe(true);

  expect(() => {
    siteContent.practice.address.city = 'Baltimore';
  }).toThrow(TypeError);
  expect(() => {
    siteContent.practice.modalities.push('Hybrid');
  }).toThrow(TypeError);
  expect(() => {
    appointmentOptions.contactMethods[0] = 'Portal';
  }).toThrow(TypeError);
  expect(() => {
    siteContent.visitDetails.languages = 'English';
  }).toThrow(TypeError);
});
