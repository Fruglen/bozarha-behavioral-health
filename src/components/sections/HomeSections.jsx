import { Link } from 'react-router-dom';
import { siteContent, services, mapUrl, resourceArticles } from '../../content/siteContent.js';
import { Accordion } from '../ui/Accordion.jsx';
import { ButtonLink } from '../ui/ButtonLink.jsx';
import { NatureScene } from '../ui/NatureScene.jsx';
import { AnimatedGroup } from '../ui/AnimatedGroup.jsx';
import { ParallaxImage } from '../ui/ParallaxImage.jsx';
import { ConditionsGrid } from './ConditionsGrid.jsx';
import { careImagery } from '../../content/careImagery.js';
import { LocationMap } from '../ui/LocationMap.jsx';
import { ChangingText } from '../ui/ChangingText.jsx';
import { MotionImage } from '../ui/MotionImage.jsx';
import oliveBranch from '../../assets/images/olive-branch-v2.webp';
import providerPortrait from '../../assets/images/dr-aruvie-2026-09.webp';

export function HeroSection() {
  return (
    <section className="v2-hero" data-home-section="hero">
      <AnimatedGroup className="v2-hero__copy" onLoad>
        <p className="eyebrow">{siteContent.hero.eyebrow}</p>
        <h1>An open door <em>to a safe place</em></h1>
        <p className="v2-hero__description">{siteContent.hero.description}</p>
        <div className="button-row">
          <ButtonLink to="/schedule-appointment">Schedule Appointment</ButtonLink>
          <ButtonLink to="/approach" variant="text">Our approach</ButtonLink>
        </div>
        <p className="v2-hero__detail">Virtual & in person <span>·</span> Ages 6 and older</p>
      </AnimatedGroup>
      <NatureScene />
    </section>
  );
}
export function TrustStrip() {
  return <div className="v2-trust" data-home-section="trust"><p>Holistic</p><span aria-hidden="true" /> <p>Individualized</p><span aria-hidden="true" /><p>Patient-Centered</p></div>;
}
export function AudiencePaths() {
  const { adult, childFamily } = siteContent.pages.services;
  return (
    <section className="v2-section" data-home-section="audiences">
      <header className="v2-section-heading"><p className="eyebrow">Who we care for</p><h2>For you and your family.</h2></header>
      <AnimatedGroup className="audience-cards">
        {[adult, childFamily].map((item, i) => {
          const image = i ? careImagery.family : careImagery.individualized;
          return <Link className="audience-card audience-card--photographic" key={item.title} to={`/services#${i ? 'child-family-care' : 'adult-care'}`}><MotionImage className="audience-card__photo" src={image.src} alt={image.alt} width="960" height="640" loading="lazy" decoding="async" /><div className="audience-card__copy"><span className="audience-card__label">{i ? 'For your family' : 'For you'}</span><h3>{item.title}</h3><p>{item.body}</p><span className="text-link">Explore care</span></div></Link>;
        })}
      </AnimatedGroup>
    </section>
  );
}
export function ApproachStatement() {
  return (
    <section className="v2-approach v2-section" data-home-section="approach">
      <div className="v2-approach__image"><ParallaxImage className="v2-approach__photo"><MotionImage src={careImagery.patientCentered.src} alt={careImagery.patientCentered.alt} width="960" height="640" loading="lazy" decoding="async" /></ParallaxImage><span className="floating-label"><ChangingText /></span></div>
      <div className="v2-approach__copy"><p className="eyebrow">Our approach</p><h2>Holistic.<br />Individualized.<br /><em>Patient-Centered.</em></h2><p>Your whole; Your needs; Your voice; Your choice</p><ButtonLink to="/approach" variant="text">Explore our approach</ButtonLink></div>
    </section>
  );
}
export function ServicesPreview({ showLink = true }) {
  return (
    <section className="v2-section v2-services" data-home-section="services">
      <header className="v2-section-heading"><h2 className={showLink ? 'eyebrow' : undefined}>{showLink ? 'How we can help' : 'Understanding your options.'}</h2></header>
      <AnimatedGroup className="service-cards">{services.map((item) => <article className="service-card" key={item.id}><h3>{item.title}</h3><p>{!showLink && item.id === 'evaluation' ? siteContent.pages.services.evaluationSummary : item.summary}</p></article>)}</AnimatedGroup>
      {showLink && <ButtonLink to="/services" variant="text">Explore all services</ButtonLink>}
    </section>
  );
}
export function ConditionsSection() {
  return (
    <section className="v2-section v2-conditions" data-home-section="conditions" aria-labelledby="home-conditions-heading">
      <header className="v2-section-heading"><h2 className="eyebrow" id="home-conditions-heading">Conditions we treat</h2></header>
      <ConditionsGrid />
    </section>
  );
}
export function ProviderPreview() {
  return (
    <section className="v2-section v2-provider" data-home-section="provider">
      <span className="v2-provider__portrait portrait-frame"><img src={providerPortrait} alt="Dr. Josephine Aruvie" width="640" height="590" loading="lazy" /></span>
      <div><p className="eyebrow">Meet your provider</p><h2>{siteContent.provider.name}<span className="provider-credentials">{siteContent.provider.credentials}</span></h2><p>{siteContent.provider.summary}</p><ButtonLink to="/about" variant="text">Meet Dr. Aruvie</ButtonLink></div>
      <img className="v2-provider__branch" src={oliveBranch} alt="" width="900" height="600" aria-hidden="true" loading="lazy" />
    </section>
  );
}
export function CareProcess() {
  return (
    <section className="v2-section v2-visit-preview" data-home-section="process">
      <p className="eyebrow">Your visit</p><h2>It is all about you<br />and your expectations.</h2>
      <p>{siteContent.pages.visit.firstVisit}</p><ButtonLink to="/your-visit" variant="text">What to expect</ButtonLink>
    </section>
  );
}
export function ResourceCards({ headingLevel = 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return <AnimatedGroup className="resource-cards">{resourceArticles.map((article) => <Link className="resource-card" to={`/resources/${article.slug}`} key={article.slug}><span className="eyebrow">{article.category}</span><Heading>{article.title}</Heading><p>{article.summary}</p><span className="text-link">Read guide</span></Link>)}</AnimatedGroup>;
}
export function ResourcesPreview() {
  return <section className="v2-section" data-home-section="resources"><header className="v2-section-heading"><p className="eyebrow">Practical guides</p><h2>Getting ready for care.</h2></header><ResourceCards /></section>;
}
export function FaqPreview() {
  return <section className="v2-section v2-faq" data-home-section="faq"><header className="v2-section-heading"><p className="eyebrow">Questions are welcome</p><h2>Before you begin.</h2></header><div className="faq-list">{siteContent.pages.visit.faqs.slice(0, 3).map((item) => <Accordion key={item.title} title={item.title}><p>{item.body}</p></Accordion>)}</div><ButtonLink to="/faq" variant="text">More questions, answered</ButtonLink></section>;
}
export function LocationSection() {
  const { address } = siteContent.practice;
  return (
    <section className="v2-location" data-home-section="location">
      <div className="v2-location__copy"><p className="eyebrow">Visit or connect virtually</p><h2>A place that works for you.</h2><address>{address.street}<br />{address.unit}<br />{address.city}, {address.region} {address.postalCode}</address><a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Open in maps</a><ButtonLink to="/contact" variant="text">Contact the practice</ButtonLink></div>
      <LocationMap />
    </section>
  );
}
export function FinalCta() {
  return <section className="v2-final-cta v2-section" data-home-section="final-cta"><img src={oliveBranch} alt="" width="900" height="600" aria-hidden="true" loading="lazy" /><div><p className="eyebrow">Whenever you are ready</p><h2>Let’s start with a conversation.</h2></div><ButtonLink to="/schedule-appointment" variant="light">Schedule Appointment</ButtonLink></section>;
}
