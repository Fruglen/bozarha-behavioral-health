import { siteContent } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';
import { Accordion } from '../components/ui/Accordion.jsx';
import { ButtonLink } from '../components/ui/ButtonLink.jsx';

export function FaqPage() {
  return <div><PageIntro eyebrow="FAQ" title="Questions are welcome."><p>Answers to practical questions about getting started.</p></PageIntro><section className="v2-section v2-faq v2-support-note"><div className="faq-list">{siteContent.pages.visit.faqs.map((faq) => <Accordion key={faq.title} title={faq.title} headingLevel={2}><p>{faq.body}</p></Accordion>)}</div><ButtonLink to="/contact" variant="text">Contact the practice</ButtonLink></section></div>;
}
