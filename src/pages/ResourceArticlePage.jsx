import { useParams, Link } from 'react-router-dom';
import { resourceArticles } from '../content/siteContent.js';
import { PageIntro } from '../components/ui/PageIntro.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';

export function ResourceArticlePage() {
  const { slug } = useParams();
  const article = resourceArticles.find((item) => item.slug === slug);
  if (!article) return <NotFoundPage />;
  return <article><PageIntro eyebrow={article.category} title={article.title}><p>{article.summary}</p></PageIntro><div className="v2-section v2-article">{article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<aside className="guide-notice">This practical guide provides general information and does not replace individualized medical advice.</aside><Link className="text-link" to="/resources">Back to resources</Link></div></article>;
}
