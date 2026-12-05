import { Helmet } from 'react-helmet-async';
import Reveal from './motion/Reveal';

// Shared layout for the text pages (Delivery, Returns, Privacy, Terms ...): heading on the left, text on the right.
// Each section is { heading, paragraphs?: string[], items?: string[] }.
function InfoPage({ metaTitle, metaDescription, eyebrow, title, intro, updated, sections = [], children }) {
  return (
    <div>
      <Helmet>
        <title>{metaTitle} | Fazal Paint Hardware and Trolley House</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
      </Helmet>

      <div className="border-b border-border bg-sand">
        <div className="mx-auto max-w-5xl px-4 py-9 sm:px-6 sm:py-12">
          <p className="text-sm font-medium text-text-muted">{eyebrow}</p>
          <h1 className="mt-1 text-3xl font-semibold text-text-primary sm:text-4xl">{title}</h1>
          {intro && <p className="mt-3 max-w-2xl text-base leading-7 text-text-secondary">{intro}</p>}
          {updated && <p className="mt-3 text-sm text-text-muted">Last updated: {updated}</p>}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="divide-y divide-border border-b border-border">
          {sections.map((section) => (
            <Reveal key={section.heading} className="grid gap-3 py-7 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-10">
              <h2 className="text-xl font-semibold text-text-primary">{section.heading}</h2>
              <div className="space-y-3 text-base leading-7 text-text-secondary">
                {(section.paragraphs || []).map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {section.items && (
                  <ul className="list-disc space-y-2 pl-5 marker:text-primary-500">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}

export default InfoPage;
