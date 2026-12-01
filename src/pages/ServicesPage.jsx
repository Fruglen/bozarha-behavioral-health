import { siteContent } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';
import { ButtonLink } from '../components/ui/ButtonLink.jsx';
import { ConditionsGrid } from '../components/sections/ConditionsGrid.jsx';
import { ServicesPreview } from '../components/sections/HomeSections.jsx';
import { careImagery } from '../content/careImagery.js';
import { MotionImage } from '../components/ui/MotionImage.jsx';

export function ServicesPage() {
  const content = siteContent.pages.services;
  return (
    <div className="v2-services-page">
      <PageIntro eyebrow="Services" title={content.title}><p>{content.introduction}</p><a className="button-link" href="#conditions-treated">See conditions we treat</a></PageIntro>
      <section className="v2-section v2-service-audiences" aria-label="Care options">
        <div className="audience-cards">
          <article className="audience-card audience-card--photographic" id="adult-care"><MotionImage className="audience-card__photo" src={careImagery.individualized.src} alt={careImagery.individualized.alt} width="960" height="640" loading="lazy" decoding="async" /><div className="audience-card__copy"><h2>{content.adult.title}</h2><p>{content.adult.body}</p></div></article>
          <article className="audience-card audience-card--photographic" id="child-family-care"><MotionImage className="audience-card__photo" src={careImagery.family.src} alt={careImagery.family.alt} width="960" height="640" loading="lazy" decoding="async" /><div className="audience-card__copy"><h2>{content.childFamily.title}</h2><p>{content.childFamily.body}</p></div></article>
        </div>
      </section>
      <ServicesPreview showLink={false} />
      <section className="v2-section" id="conditions-treated" aria-labelledby="conditions-heading">
        <header className="v2-section-heading"><p className="eyebrow">Conditions we treat</p><h2 id="conditions-heading">Care for a wide range of needs.</h2><p>Comprehensive diagnostic evaluation and medication management for the following conditions.</p></header>
        <ConditionsGrid />
      </section>
      <section className="v2-section v2-support-note"><p>{content.scope}</p><ButtonLink to="/schedule-appointment">Schedule Appointment</ButtonLink></section>
    </div>
  );
}
