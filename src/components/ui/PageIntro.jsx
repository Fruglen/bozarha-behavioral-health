import oliveBranch from '../../assets/images/olive-branch-v2.webp';

export function PageIntro({ eyebrow, title, children }) {
  return (
    <section className="v2-page-intro">
      <div className="v2-page-intro__copy">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <div className="v2-page-intro__description">{children}</div>}
      </div>
      <img className="v2-page-intro__branch" src={oliveBranch} alt="" width="900" height="600" aria-hidden="true" />
    </section>
  );
}
