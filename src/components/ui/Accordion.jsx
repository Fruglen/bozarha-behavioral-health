import { useId, useState } from 'react';

export function Accordion({ title, children, headingLevel = 3 }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <div className={`accordion${isOpen ? ' accordion--open' : ''}`}>
      <Heading className="accordion__heading">
        <button
          className="accordion__trigger"
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span>{title}</span>
          <svg className="accordion__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14" />
            <path className="accordion__icon-vertical" d="M12 5v14" />
          </svg>
        </button>
      </Heading>
      <div id={contentId} className="accordion__content" hidden={!isOpen}>
        {children}
      </div>
    </div>
  );
}
