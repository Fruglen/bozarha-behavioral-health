import { useEffect, useState } from 'react';
import { useMotionDisabled } from './useMotionDisabled.js';

const defaultPhrases = ['Your whole', 'Your needs', 'Your voice', 'Your choice'];

export function ChangingText({ phrases = defaultPhrases }) {
  const [index, setIndex] = useState(0);
  const disabled = useMotionDisabled();
  useEffect(() => {
    if (disabled || phrases.length < 2) return undefined;
    let timer;
    const sync = () => {
      clearInterval(timer);
      if (!document.hidden) timer = setInterval(() => setIndex((current) => (current + 1) % phrases.length), 3600);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', sync); };
  }, [disabled, phrases.length]);
  return <span className="changing-text">
    <span className="sr-only">{phrases.join('; ')}</span>
    <span className="changing-text__visual" aria-hidden="true">{phrases.map((phrase, phraseIndex) => <span className={`changing-text__phrase${phraseIndex === index ? ' changing-text__phrase--active' : ''}`} key={phrase}>{phrase}</span>)}</span>
  </span>;
}
