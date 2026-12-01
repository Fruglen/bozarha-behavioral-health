import { legalPages, siteContent } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';

export function InformationPage({ pageKey }) {
  const page = legalPages[pageKey];
  if (!page) throw new Error('Unknown information page');
  return (
    <div className="information-page">
      <PageIntro eyebrow="Practice information" title={page.title} />
      <section className="v2-section v2-article">
        {page.updated && <p className="eyebrow">Updated {page.updated}</p>}
        <p>{page.body}</p>
        {page.sections?.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
        {page.links && <ul>{page.links.map((link) => <li key={link.href}><a className="text-link" href={link.href} target="_blank" rel="noreferrer">{link.label}</a></li>)}</ul>}
        <a className="button-link" href={siteContent.contact.phoneHref}>Call the practice</a>
        <p>{siteContent.contact.phone}, extension {siteContent.contact.extension}</p>
      </section>
    </div>
  );
}
