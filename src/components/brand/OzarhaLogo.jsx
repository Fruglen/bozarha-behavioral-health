export function OzarhaLogo({ inverse = false, compact = false }) {
  const className = `brand-lockup${inverse ? ' brand-lockup--inverse' : ''}${compact ? ' brand-lockup--compact' : ''}`;

  return (
    <span className={className} aria-label="Bozarha Behavioral Health, LLC">
      <svg className="brand-lockup__mark" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M5 24C5 12 15 5 28 5h13c11 0 18 8 18 20v14c0 13-9 20-23 20H23C12 59 5 51 5 39Z" fill="currentColor" />
        <path className="brand-mark__letter" d="M23 47V17h9c8 0 12 3 12 8s-4 7-12 7h-3m3 0c9 0 14 3 14 8s-5 8-14 8h-9" fill="none" stroke="var(--color-logo-gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 42V25c0-8 6-13 15-13m-4 40h6c11 0 17-5 17-12 0-4-2-7-5-9" fill="none" stroke="var(--color-logo-gold)" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M13 46h8" fill="none" stroke="var(--color-logo-gold)" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
      {!compact ? (
        <span className="brand-lockup__type">
          <span className="brand-lockup__name">Bozarha</span>
          <span className="brand-lockup__descriptor">Behavioral Health, LLC</span>
        </span>
      ) : null}
    </span>
  );
}
