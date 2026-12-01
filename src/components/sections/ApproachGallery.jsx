import { careImagery } from '../../content/careImagery.js';
import { ParallaxImage } from '../ui/ParallaxImage.jsx';
import { MotionImage } from '../ui/MotionImage.jsx';

export function ApproachGallery() {
  return (
    <section className="v2-section approach-gallery" aria-label="Our three care principles">
      {[careImagery.holistic, careImagery.individualized, careImagery.patientCentered].map((image) => (
        <figure className="approach-gallery__card" key={image.title}>
          <ParallaxImage className="approach-gallery__photo" intensity={14}><MotionImage src={image.src} alt={image.alt} width="960" height="640" loading="lazy" decoding="async" /></ParallaxImage>
          <figcaption><h2>{image.title}</h2><p>{image.caption}</p></figcaption>
        </figure>
      ))}
    </section>
  );
}
