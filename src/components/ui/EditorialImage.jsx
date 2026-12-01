import { useState } from 'react';
import { OzarhaLogo } from '../brand/OzarhaLogo.jsx';

export function EditorialImage({ src, alt, width, height, priority = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  const frameClassName = `editorial-image ${className}`.trim();

  return (
    <figure className={frameClassName}>
      {failed ? (
        <div className="editorial-image__fallback" role="img" aria-label="Image unavailable. Bozarha brand mark">
          <OzarhaLogo compact />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
        />
      )}
    </figure>
  );
}
