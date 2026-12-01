import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

function makeProgrammaticallyFocusable(element) {
  if (element.matches('a[href], button, input, select, textarea, [tabindex]')) return;

  element.setAttribute('tabindex', '-1');
  element.addEventListener('blur', () => element.removeAttribute('tabindex'), { once: true });
}

export function RouteScrollManager() {
  const location = useLocation();
  const previousLocationKey = useRef(null);

  useEffect(() => {
    if (previousLocationKey.current === location.key && !location.hash) return undefined;
    const isInitialLocation = previousLocationKey.current === null;
    previousLocationKey.current = location.key;

    if (isInitialLocation && !location.hash) return undefined;

    let scrollFrame;
    const renderFrame = window.requestAnimationFrame(() => {
      scrollFrame = window.requestAnimationFrame(() => {
        if (location.hash) {
          let targetId;
          try { targetId = decodeURIComponent(location.hash.slice(1)); } catch { targetId = ''; }
          const target = document.getElementById(targetId);

          if (target) {
            makeProgrammaticallyFocusable(target);
            target.focus({ preventScroll: true });
            const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
            const targetTop = target.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: Math.max(0, targetTop - headerHeight - 24), left: 0, behavior: 'instant' });
            return;
          }
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

        if (!isInitialLocation) {
          document.getElementById('main-content')?.focus({ preventScroll: true });
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(renderFrame);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, [location.hash, location.key]);

  return null;
}
