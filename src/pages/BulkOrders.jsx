import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Boxes, ClipboardList, PhoneCall, Truck, MessageSquare, ArrowRight, HardHat, Tractor, Home as HomeIcon } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/motion/Reveal';
import { SHOP } from '../data/shopInfo';

const STEPS = [
  { icon: ClipboardList, title: 'Send your list', text: 'Tell us the items, brands, colours and quantities you need, and where they should go.' },
  { icon: PhoneCall, title: 'We confirm', text: 'Our team checks stock, confirms the price and gets back to you by phone or WhatsApp.' },
  { icon: Truck, title: 'Pick up or delivery', text: 'Collect from a branch, or we deliver. Delivery details are confirmed with your quotation.' }
];

const WHO = [
  { icon: HomeIcon, label: 'Home builders and renovators' },
  { icon: HardHat, label: 'Contractors and painters' },
  { icon: Tractor, label: 'Farmers and workshops' }
];

function BulkOrders() {
  return (
    <div>
      <Helmet>
        <title>Bulk Orders and Quotations — Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Need a lot of paint, hardware or trolleys? Send us your list and we will confirm stock and price." />
      </Helmet>
      <PageIntro icon={Boxes} title="Bulk Orders and Quotations" text="Buying in larger quantities for a project, shop or farm? Send us your requirement and we will confirm stock and price." />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.05} className="rounded-xl border border-border bg-white p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <h2 className="mt-3 text-base font-semibold text-text-primary">{index + 1}. {title}</h2>
              <p className="mt-1 text-sm leading-6 text-text-secondary">{text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {WHO.map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-light px-4 py-2 text-sm text-text-secondary">
              <Icon size={16} className="text-primary-600" /> {label}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-text-primary">Request a quotation</h3>
            <p className="mt-1 text-sm leading-6 text-text-secondary">Log in to your account and fill in the quotation form. You can follow its status there.</p>
            <Link to="/account" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700">
              Request a Quote <ArrowRight size={15} />
            </Link>
          </div>
          <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-text-primary">Prefer to talk?</h3>
            <p className="mt-1 text-sm leading-6 text-text-secondary">Send your list on WhatsApp or call a branch.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={SHOP.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-bg-light">
                <MessageSquare size={16} className="text-primary-600" /> WhatsApp
              </a>
              <Link to="/branches" className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-bg-light">
                <PhoneCall size={16} className="text-primary-600" /> Branch numbers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BulkOrders;
