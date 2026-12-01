import { siteContent } from '../content/siteContent.js';

export function CrisisSupportPage() {
  const { crisis } = siteContent.pages;

  return (
    <div className="support-page crisis-page">
      <section className="page-intro page-intro--forest">
        <h1>{crisis.title}</h1>
      </section>
      <section className="crisis-page__content">
        <p className="crisis-page__identity">{crisis.practiceLabel}</p>
        <p>{crisis.emergencyNotice}</p>
        <p>Call or text <a href="tel:988">988</a> {crisis.supportDetails}</p>
        <p>Call <a href="tel:911">911</a> {crisis.dangerDetails}</p>
      </section>
    </div>
  );
}
