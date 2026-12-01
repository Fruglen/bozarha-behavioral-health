import { Link } from 'react-router-dom';
import { legalPages, siteContent } from '../../content/siteContent.js';
import { OzarhaLogo } from '../brand/OzarhaLogo.jsx';
import { MotionToggle } from '../ui/MotionToggle.jsx';

const legalRoutes = [
  { key: 'privacy', to: '/website-privacy' },
  { key: 'notice', to: '/notice-of-privacy-practices' },
  { key: 'accessibility', to: '/accessibility' },
  { key: 'estimate', to: '/good-faith-estimate' },
];

export function SiteFooter() {
  const { address, minimumAge, name } = siteContent.practice;
  const { crisis } = siteContent.pages;
  const { contact } = siteContent;

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" aria-label="Bozarha Behavioral Health home">
            <OzarhaLogo inverse />
          </Link>
          <p>{name}</p>
          <MotionToggle />
        </div>

        <div className="site-footer__practice">
          <p>Care in Maryland and Washington, D.C. for ages {minimumAge} and older.</p>
          <p className="location-label">Location: Telehealth and In-person</p>
          <address>
            {address.street}, {address.unit}<br />
            {address.city}, {address.region} {address.postalCode}
          </address>
          <p>
            <a className="practice-contact-link" href={contact.phoneHref}>{contact.phone}</a> ext. {contact.extension}<br />
            <a className="practice-contact-link" href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p>{contact.hours}<br />{contact.closedDays}</p>
        </div>

        <nav className="site-footer__links" aria-label="Legal and support">
          {legalRoutes.map(({ key, to }) => (
            <Link key={key} to={to}>{legalPages[key].title}</Link>
          ))}
          <Link to="/crisis-support">Crisis Support</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/faq">FAQ</Link>
          <a href="/component-credits.html">Component credits</a>
        </nav>

        <p className="site-footer__crisis">
          {crisis.footerWebsiteNotice} {crisis.footerPracticeNotice} {crisis.footerSupportLead}<a href="tel:988">988</a>{crisis.footerSupportDetails} {crisis.footerDangerLead}<a href="tel:911">911</a>{crisis.footerDangerDetails}
        </p>
      </div>
    </footer>
  );
}
