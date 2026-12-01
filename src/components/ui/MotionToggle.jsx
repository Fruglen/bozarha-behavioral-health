import { Pause, Play } from 'lucide-react';
import { setMotionPaused, useMotionPaused, useSystemMotionDisabled } from './useMotionDisabled.js';

export function MotionToggle() {
  const paused = useMotionPaused();
  const systemDisabled = useSystemMotionDisabled();
  return <button className="site-motion-toggle" type="button" aria-pressed={paused} disabled={systemDisabled} onClick={() => setMotionPaused(!paused)}>
    {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
    {systemDisabled ? 'Motion reduced' : paused ? 'Play animations' : 'Pause animations'}
  </button>;
}
