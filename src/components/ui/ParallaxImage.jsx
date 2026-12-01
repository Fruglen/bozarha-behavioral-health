import { useEffect, useRef } from 'react';
import { motion, useMotionValue } from 'motion/react';
import { useMotionDisabled } from './useMotionDisabled.js';

// Adapted from pulkitxm's Parallax Image, retrieved through the 21st.dev MCP.
// https://21st.dev/@pulkitxm/components/parallax-image (MIT; see THIRD_PARTY_NOTICES.md).
export function ParallaxImage({ children, className = '', intensity = 18 }) {
  const ref = useRef(null);
  const y = useMotionValue(0);
  const disabled = useMotionDisabled();

  useEffect(() => {
    y.set(0);
    if (disabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = ref.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progress = (rect.top + rect.height / 2) / window.innerHeight - 0.5;
      y.set(Math.max(-1, Math.min(1, progress * 2)) * intensity);
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    requestUpdate();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [disabled, intensity, y]);

  return (
    <div ref={ref} className={`parallax-image ${className}`.trim()}>
      <motion.div className="parallax-image__layer" style={{ inset: `${-intensity}px 0`, y: disabled ? 0 : y }}>
        {children}
      </motion.div>
    </div>
  );
}
