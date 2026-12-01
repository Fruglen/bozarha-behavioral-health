import { Children } from 'react';
import { motion } from 'motion/react';
import { useMotionDisabled } from './useMotionDisabled.js';

// Adapted from ibelick's Animated Group, retrieved through the 21st.dev MCP.
// https://21st.dev/@ibelick/components/animated-group (MIT; see THIRD_PARTY_NOTICES.md).
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };
const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const immediate = { visible: { opacity: 1, y: 0, transition: { duration: 0 } } };
const heroItem = { hidden: { opacity: 1, y: 12 }, visible: item.visible };

export function AnimatedGroup({ children, className = '', onLoad = false }) {
  const preferenceDisabled = useMotionDisabled();
  const disabled = preferenceDisabled || !('IntersectionObserver' in window);
  return (
    <motion.div className={className} initial={disabled ? false : 'hidden'}
      animate={disabled || onLoad ? 'visible' : undefined}
      whileInView={disabled || onLoad ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.12 }} variants={container}>
      {Children.map(children, (child) => child && (
        <motion.div className="animated-group__item" variants={disabled ? immediate : onLoad ? heroItem : item}>{child}</motion.div>
      ))}
    </motion.div>
  );
}
