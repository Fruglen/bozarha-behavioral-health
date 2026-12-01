import { Link } from 'react-router-dom';
import { siteContent } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';

export function AppointmentPage() {
  const { contact } = siteContent;
  return (
    <div>
      <PageIntro eyebrow="Schedule Appointment" title={siteContent.hero.title}><p>In person or virtual.</p></PageIntro>
      <section className="v2-section v2-support-note appointment-contact">
        <div className="appointment-contact__primary">
          <h2>Call to schedule your appointment.</h2>
          <p>Speak with the office about a visit with Dr. Aruvie.</p>
          <a className="button-link" href={contact.phoneHref}>Call to schedule</a>
          <p>{contact.phone}, extension {contact.extension}</p>
          <p className="appointment-contact__hours">{contact.hours}<br />{contact.closedDays}</p>
        </div>
        <div>
          <h2>What happens next.</h2>
          <p>Ask about virtual or in-person care, availability, and costs. The office will confirm your eligibility and appointment details with you.</p>
          <p>If you are uninsured or paying for care yourself, ask for a written <Link className="text-link" to="/good-faith-estimate">Good Faith Estimate</Link>.</p>
          <h2>A general question?</h2>
          <p>Use email for general questions. Please do not send medical records or sensitive health information.</p>
          <a className="text-link" href={`mailto:${contact.email}?subject=General%20inquiry`}>Email a general question</a>
          <p>This website does not book or confirm appointments online.</p>
        </div>
      </section>
    </div>
  );
}
