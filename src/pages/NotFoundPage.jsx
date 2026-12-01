import { ButtonLink } from '../components/ui/ButtonLink.jsx';

export function NotFoundPage() {
  return (
    <section className="not-found-page">
      <h1>Page not found</h1>
      <p>The page you requested is not available. You can return home or contact the practice to arrange care.</p>
      <div className="button-row">
        <ButtonLink to="/schedule-appointment">Schedule Appointment</ButtonLink>
        <ButtonLink to="/" variant="text">Home</ButtonLink>
      </div>
    </section>
  );
}
