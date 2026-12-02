import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Map } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import { PAGE_GROUPS } from '../data/sitePages';

function Sitemap() {
  return (
    <div>
      <Helmet>
        <title>Sitemap — Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Every page of the Fazal Paint Hardware website in one place." />
      </Helmet>
      <PageIntro icon={Map} title="Sitemap" text="Every page of the website in one place." />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAGE_GROUPS.map((group) => (
            <section key={group.title} className="rounded-xl border border-border bg-white p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-text-primary">{group.title}</h2>
              <ul className="mt-3 space-y-1">
                {group.items.map(({ to, label, icon: Icon }) => (
                  <li key={to}>
                    <Link to={to} className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-text-secondary transition-colors hover:bg-primary-50 hover:text-primary-700">
                      <Icon size={17} strokeWidth={1.8} className="flex-shrink-0 text-primary-600" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Sitemap;
