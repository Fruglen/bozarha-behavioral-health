import { siteContent } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';
import { ButtonLink } from '../components/ui/ButtonLink.jsx';
import providerPortrait from '../assets/images/dr-aruvie-2026-09.webp';

export function AboutPage() {
  const { provider, pages: { about } } = siteContent;
  return (
    <div className="v2-about-page">
      <PageIntro eyebrow="About Bozarha" title={about.title}><p>{about.introduction}</p></PageIntro>
      <section className="v2-section v2-about-story" aria-labelledby="provider-story">
        <div>
          <p className="eyebrow">Meet your provider</p>
          <h2 id="provider-story">{provider.name}<span className="provider-credentials">{provider.credentials}</span></h2>
          <p>{provider.biography[0]}</p>
          <p>{provider.summary}</p>
          <p className="provider-personal">Outside the practice, she enjoys travel, music, creative pursuits, and time with family.</p>
          <details className="story-disclosure">
            <summary>Read full biography</summary>
            <div>{provider.biography.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p>{provider.license}</p></div>
          </details>
        </div>
        <aside className="v2-about-portrait">
          <span className="portrait-frame"><img src={providerPortrait} alt="Dr. Josephine Aruvie" width="640" height="590" loading="lazy" /></span>
          <p>{provider.title}</p>
        </aside>
      </section>
      <section className="v2-section v2-beliefs">
        <article><p className="eyebrow">Philosophy</p><h2>Trusted care built on therapeutic relationship</h2><p>A relationship where your experiences are heard and your choices matter.</p><details className="story-disclosure"><summary>Our philosophy</summary><p>{about.philosophy}</p></details></article>
        <article><p className="eyebrow">Mission</p><h2>Care with dignity and respect</h2><p>Compassionate care, informed by evidence and respect for every person.</p><details className="story-disclosure"><summary>Our full mission</summary><p>{siteContent.mission}</p></details></article>
      </section>
      <section className="v2-section v2-support-note"><ButtonLink to="/schedule-appointment">Schedule Appointment</ButtonLink></section>
    </div>
  );
}
