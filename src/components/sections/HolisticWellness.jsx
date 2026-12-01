import { siteContent } from '../../content/siteContent.js';

export function HolisticWellness() {
  const holistic = siteContent.pages.approach.holistic;
  return (
    <section className="v2-section holistic-wellness" aria-labelledby="holistic-wellness-heading">
      <div className="holistic-wellness__overview">
        <div>
          <p className="eyebrow">Whole-person wellness</p>
          <h2 id="holistic-wellness-heading">{holistic.title}</h2>
          <p>{holistic.introduction}</p>
          <p>{holistic.treatment}</p>
        </div>
        <figure className="wellness-connections" aria-label="Mental, emotional, physical, and spiritual well-being are all connected">
          <div className="wellness-connections__map">
            <svg viewBox="0 0 300 216" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M150 36V180M50 108H250" /></svg>
            <span className="wellness-connections__center">You</span>
            <ul>{holistic.dimensions.map((dimension) => <li key={dimension}>{dimension}</li>)}</ul>
          </div>
          <figcaption>All connected.</figcaption>
        </figure>
      </div>
      <div className="holistic-wellness__practices">
        <h3>Everyday wellness</h3>
        <ul>{holistic.practices.map((practice) => <li key={practice}>{practice}</li>)}</ul>
        <p>{holistic.therapyScope}</p>
      </div>
    </section>
  );
}
