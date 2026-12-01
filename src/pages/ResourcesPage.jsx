import { PageIntro } from '../components/ui/PageIntro.jsx';
import { ResourceCards } from '../components/sections/HomeSections.jsx';

export function ResourcesPage() {
  return <div className="resources-page"><PageIntro eyebrow="Resources" title="Before your first visit."><p>A helpful guide for you and your family, outlining each step of your care journey—from the initial consultation to your virtual or in-person appointment.</p></PageIntro><section className="v2-section v2-support-note"><ResourceCards headingLevel={2} /><p className="guide-notice">General information to help you prepare. These guides do not replace individualized medical advice.</p></section></div>;
}
