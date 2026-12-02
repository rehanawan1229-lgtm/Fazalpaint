import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageIntro from './PageIntro';
import Reveal from './motion/Reveal';

// A guide made of icon cards. blocks: [{ icon, title, points: string[], tint?: 'blue' | 'amber' }]
function GuidePage({ metaTitle, metaDescription, icon, title, text, blocks = [], note, cta }) {
  return (
    <div>
      <Helmet>
        <title>{metaTitle} — Fazal Paint Hardware and Trolley House</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
      </Helmet>
      <PageIntro icon={icon} title={title} text={text} />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {blocks.map(({ icon: Icon, title: blockTitle, points, tint }, index) => (
            <Reveal key={blockTitle} delay={Math.min(index, 4) * 0.04} className="rounded-xl border border-border bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${tint === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-primary-50 text-primary-600'}`}>
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h2 className="text-base font-semibold text-text-primary">{blockTitle}</h2>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm leading-6 text-text-secondary">
                {points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        {note && <p className="mt-6 rounded-lg bg-bg-light p-4 text-xs leading-5 text-text-secondary">{note}</p>}
        {cta && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl bg-primary-50 p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-text-primary">{cta.text}</p>
            <Link to={cta.to} className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700">
              {cta.label} <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default GuidePage;
