import { conditionDetails } from '../../content/siteContent.js';

export function ConditionsGrid() {
  return (
    <div className="condition-grid">
      {conditionDetails.map(({ name, summary }) => (
        <article className="condition-card" key={name}>
          <h3>{name}</h3>
          <p>{summary}</p>
        </article>
      ))}
    </div>
  );
}
