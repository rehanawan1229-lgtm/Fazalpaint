import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageIntro from '../components/PageIntro';
import { PAGE_GROUPS } from '../data/sitePages';

function Sitemap() {
  return (
    <div>
      <Helmet>
        <title>Sitemap | Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Every page of the Fazal Paint Hardware website in one place." />
      </Helmet>
      <PageIntro title="Sitemap" text="Every page of the website in one place." />
      <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-10 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:py-14">
        {PAGE_GROUPS.map((group) => (
          <section key={group.title}>
            <h2 className="border-b border-border pb-2 text-lg font-semibold text-text-primary">{group.title}</h2>
            <ul className="mt-3 space-y-1">
              {group.items.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="block py-1.5 text-base text-text-secondary transition-colors hover:text-primary-600">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export default Sitemap;
