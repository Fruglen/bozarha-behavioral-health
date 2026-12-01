import { siteContent } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';
import { ApproachGallery } from '../components/sections/ApproachGallery.jsx';
import { HolisticWellness } from '../components/sections/HolisticWellness.jsx';

export function ApproachPage() {
  return (
    <div className="v2-approach-page">
      <PageIntro title={siteContent.pages.approach.title} />
      <ApproachGallery />
      <HolisticWellness />
    </div>
  );
}
