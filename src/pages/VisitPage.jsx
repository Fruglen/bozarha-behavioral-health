import { siteContent } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';
import { ButtonLink } from '../components/ui/ButtonLink.jsx';
import { Accordion } from '../components/ui/Accordion.jsx';
import { careImagery } from '../content/careImagery.js';
import { MotionImage } from '../components/ui/MotionImage.jsx';

export function VisitPage() {
  const { visit } = siteContent.pages;
  return (
    <div>
      <PageIntro eyebrow="Your visit" title={visit.title}><p>{visit.eligibility}</p></PageIntro>
      <section className="v2-section v2-visit-details">
        <article><h2>A place that suits you.</h2><p>{visit.formats}</p></article>
        <article className="v2-visit-story"><MotionImage src={careImagery.patientCentered.src} alt={careImagery.patientCentered.alt} width="960" height="640" loading="lazy" decoding="async" /><h2>Start with your story.</h2><p>{visit.firstVisit}</p></article>
      </section>
      <section className="v2-section v2-support-note"><div className="v2-pending"><h2>Before your appointment.</h2><p>{visit.reviewDetailsNotice}</p><p>Please do not email medical records or sensitive health details. Ask the office how to share information for your visit.</p><div className="button-row"><ButtonLink to="/contact" variant="text">Contact details</ButtonLink><ButtonLink to="/good-faith-estimate" variant="text">Good Faith Estimate</ButtonLink></div></div></section>
      <section className="v2-section v2-faq"><header className="v2-section-heading"><h2>Questions before you begin.</h2></header><div className="faq-list">{visit.faqs.map((faq) => <Accordion key={faq.title} title={faq.title}><p>{faq.body}</p></Accordion>)}</div><ButtonLink to="/schedule-appointment">Schedule Appointment</ButtonLink></section>
    </div>
  );
}
