import { useEffect, useRef } from 'react';

export function ScrollReveal({ as: Element = 'div', className = '', children }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!element || reduceMotion || !('IntersectionObserver' in window)) return undefined;

    element.classList.add('is-reveal-pending');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove('is-reveal-pending');
      element.classList.add('is-revealed');
      observer.unobserve(element);
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Element ref={elementRef} className={className} data-reveal>
      {children}
    </Element>
  );
}
