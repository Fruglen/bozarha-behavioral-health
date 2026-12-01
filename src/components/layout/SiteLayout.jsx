import { Outlet, useLocation } from 'react-router-dom';
import { ButtonLink } from '../ui/ButtonLink.jsx';
import { RouteScrollManager } from './RouteScrollManager.jsx';
import { SiteFooter } from './SiteFooter.jsx';
import { SiteHeader } from './SiteHeader.jsx';
import { PageMetadata } from '../../seo/PageMetadata.jsx';
import { useMotionDisabled } from '../ui/useMotionDisabled.js';

export function SiteLayout() {
  const { pathname } = useLocation();
  const motionDisabled = useMotionDisabled();
  return (
    <>
      <PageMetadata />
      <RouteScrollManager />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex="-1" data-motion-paused={motionDisabled}>
        <Outlet />
      </main>
      <SiteFooter />
      {!['/schedule-appointment', '/request-appointment'].includes(pathname) && <nav className="mobile-schedule" aria-label="Quick scheduling"><ButtonLink to="/schedule-appointment">Schedule Appointment</ButtonLink></nav>}
    </>
  );
}
