import { useEffect, useRef, useState } from 'react';
import { useMotionDisabled } from './useMotionDisabled.js';

export function MotionImage({ className = '', alt, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);
  const disabled = useMotionDisabled();
  useEffect(() => {
    if (!window.IntersectionObserver) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <img {...props} ref={ref} alt={alt} className={`${className} human-image`.trim()} style={{ animationPlayState: disabled || !visible ? 'paused' : 'running' }} />;
}
