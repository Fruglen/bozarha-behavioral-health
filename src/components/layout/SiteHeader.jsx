import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { navigation } from '../../content/siteContent.js';
import { OzarhaLogo } from '../brand/OzarhaLogo.jsx';
import { ButtonLink } from '../ui/ButtonLink.jsx';

function NavigationLinks({ items, onNavigate }) {
  return items.map((item) => (
    <Link key={item.to} className="site-nav__link" to={item.to} onClick={onNavigate}>
      {item.label}
    </Link>
  ));
}

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const closeButtonRef = useRef(null);
  const menuDialogRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsCompact(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;
      const controls = menuDialogRef.current?.querySelectorAll('button, a[href]');
      if (!controls?.length) return;
      const firstControl = controls[0];
      const lastControl = controls[controls.length - 1];

      if (event.shiftKey && document.activeElement === firstControl) {
        event.preventDefault();
        lastControl.focus();
      } else if (!event.shiftKey && document.activeElement === lastControl) {
        event.preventDefault();
        firstControl.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header className={`site-header${isCompact ? ' site-header--compact' : ''}`}>
      <div className="site-header__inner">
        <nav className="site-nav" aria-label="Primary">
          <span className="site-nav__group">
            <NavigationLinks items={navigation} />
          </span>
          <span className="site-nav__group site-nav__group--end">
            <ButtonLink to="/schedule-appointment">Schedule Appointment</ButtonLink>
          </span>
        </nav>

        <Link className="site-header__brand" to="/" aria-label="Bozarha Behavioral Health home">
          <OzarhaLogo />
        </Link>

        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          onClick={() => setIsMenuOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {isMenuOpen ? (
        <div ref={menuDialogRef} id="site-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="mobile-menu__header">
            <Link to="/" aria-label="Bozarha Behavioral Health home" onClick={closeMenu}>
              <OzarhaLogo />
            </Link>
            <button ref={closeButtonRef} className="menu-button menu-button--close" type="button" aria-label="Close menu" onClick={closeMenu}>
              <span />
              <span />
            </button>
          </div>
          <nav className="mobile-menu__nav" aria-label="Mobile">
            <NavigationLinks items={navigation} onNavigate={closeMenu} />
            <ButtonLink to="/schedule-appointment" onClick={closeMenu}>Schedule Appointment</ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
