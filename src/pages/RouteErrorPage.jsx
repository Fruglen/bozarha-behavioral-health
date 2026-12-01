import { siteContent } from '../content/siteContent.js';

export function RouteErrorPage() {
  return <main className="not-found-page"><h1>Let’s try that again.</h1><p>This page could not open. You can return home or contact the practice for help.</p><div className="button-row"><a className="button-link button-link--primary" href="/">Home</a><a className="button-link button-link--text" href={siteContent.contact.phoneHref}>Call the practice</a></div><p>{siteContent.contact.phone}, extension {siteContent.contact.extension}</p></main>;
}
