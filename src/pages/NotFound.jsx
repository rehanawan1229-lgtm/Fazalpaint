import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Reveal from '../components/motion/Reveal';
import { SHOP } from '../data/shopInfo';

function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <Helmet>
        <title>Page not found | Fazal Paint Hardware and Trolley House</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Reveal as="section" className="rounded-xl border border-[#DDD6C8] bg-surface p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Error 404</p>
        <h1 className="mt-4 text-3xl font-semibold text-[#1B2430]">This page could not be found</h1>
        <p className="mt-4 text-sm leading-7 text-[#5E6673]">
          The link may be old or mistyped. You can go back to the home page, browse our products, or ask us on WhatsApp and we will help you find what you need.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-hover">
            Back to home
          </Link>
          <Link to="/products" className="rounded-lg border border-[#DDD6C8] px-5 py-3 text-sm font-semibold text-[#1B2430] transition-all">
            Browse products
          </Link>
          <a href={SHOP.whatsappLink} target="_blank" rel="noreferrer" className="rounded-lg border border-[#DDD6C8] px-5 py-3 text-sm font-semibold text-[#1B2430] transition-all">
            WhatsApp us
          </a>
        </div>
      </Reveal>
    </div>
  );
}

export default NotFound;
