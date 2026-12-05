import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageIntro from '../components/PageIntro';
import { SHOP } from '../data/shopInfo';

const STEPS = [
  ['Send your list', 'Tell us the items, brands, colours and quantities you need, and where they should go.'],
  ['We confirm', 'Our team checks stock, confirms the price and gets back to you by phone or WhatsApp.'],
  ['Pick up or delivery', 'Collect from a branch, or we deliver. Delivery details are confirmed with your quotation.']
];

function BulkOrders() {
  return (
    <div>
      <Helmet>
        <title>Bulk Orders and Quotations | Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Need a lot of paint, hardware or trolleys? Send us your list and we will confirm stock and price." />
      </Helmet>
      <PageIntro title="Bulk Orders and Quotations" text="Buying in larger quantities for a project, shop or farm? Send us your requirement and we will confirm stock and price." />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <ol className="divide-y divide-border border-y border-border">
          {STEPS.map(([title, text], index) => (
            <li key={title} className="grid gap-2 py-7 sm:grid-cols-[4.5rem_16rem_1fr] sm:gap-8">
              <span className="font-heading text-3xl font-semibold text-primary-600">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="text-xl font-semibold text-text-primary">{title}</h2>
              <p className="text-base leading-7 text-text-secondary">{text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-3xl text-base leading-7 text-text-secondary">
          Home builders, contractors, painters, farmers and workshops all order this way. Send what you need and our team will tell you what is possible.
        </p>

        <div className="mt-10 grid gap-8 border-t border-border pt-10 sm:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-text-primary">Request a quotation</h3>
            <p className="mt-2 text-base leading-7 text-text-secondary">Log in to your account and fill in the quotation form. You can follow its status there.</p>
            <Link to="/account" className="mt-4 inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">Request a Quote</Link>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-text-primary">Prefer to talk?</h3>
            <p className="mt-2 text-base leading-7 text-text-secondary">Send your list on WhatsApp or call a branch.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={SHOP.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-sand">WhatsApp</a>
              <Link to="/branches" className="inline-flex rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-sand">Branch numbers</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BulkOrders;
