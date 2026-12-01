import { siteContent, mapUrl } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';
import { ButtonLink } from '../components/ui/ButtonLink.jsx';
import { LocationMap } from '../components/ui/LocationMap.jsx';

export function ContactPage() {
  const { contact, practice: { address } } = siteContent;
  const fields = [{ label: 'Telephone', value: contact.phone, href: contact.phoneHref, detail: `Extension ${contact.extension}` }, { label: 'Fax', value: contact.fax }, { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, detail: 'General questions only. Please keep medical information out of email.' }, { label: 'Office hours', value: contact.hours, detail: contact.closedDays }];
  return (
    <div>
      <PageIntro eyebrow="Contact" title="We are here to help"><p>In-person care in Largo. Virtual care in Maryland and Washington, D.C.</p></PageIntro>
      <section className="v2-section v2-contact-layout">
        <dl className="contact-details">
          {fields.map(({ label, value, href, detail }) => <div key={label}><dt>{label}</dt><dd>{href ? <a className="practice-contact-link" href={href}>{value}</a> : value}{detail && <small>{detail}</small>}</dd></div>)}
          <div className="contact-address"><dt>Visit us</dt><dd><address>{address.street}<br />{address.unit}<br />{address.city}, {address.region} {address.postalCode}</address><a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Open in maps</a></dd></div>
        </dl>
        <LocationMap />
      </section>
      <section className="v2-section v2-support-note"><ButtonLink to="/schedule-appointment">Schedule Appointment</ButtonLink></section>
    </div>
  );
}
