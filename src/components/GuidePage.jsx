import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import PageIntro from './PageIntro';

// An editorial numbered list: number, heading and the details side by side, separated by hairlines.
// blocks: [{ title, points: string[] }]
function GuidePage({ metaTitle, metaDescription, title, text, blocks = [], note, cta }) {
  return (
    <div>
      <Helmet>
        <title>{metaTitle} | Fazal Paint Hardware and Trolley House</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
      </Helmet>
      <PageIntro title={title} text={text} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <ol className="divide-y divide-border border-y border-border">
          {blocks.map((block, index) => (
            <li key={block.title} className="grid gap-2 py-7 sm:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1.5fr)] sm:gap-8">
              <span className="font-heading text-3xl font-semibold text-primary-600">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="text-xl font-semibold text-text-primary">{block.title.replace(/^\d+\.\s*/, '')}</h2>
              <ul className="list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary-500">
                {block.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        {note && <p className="mt-6 max-w-3xl text-sm leading-6 text-text-secondary">{note}</p>}
        {cta && (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-border bg-surface p-6 sm:flex-row sm:items-center">
            <p className="text-base text-text-primary">{cta.text}</p>
            <Link to={cta.to} className="inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
              {cta.label}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default GuidePage;
