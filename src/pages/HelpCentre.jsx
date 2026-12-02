import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { LifeBuoy, ListOrdered, PackageSearch, Truck, RotateCcw, HelpCircle, Phone, MapPin, Boxes, ArrowRight } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/motion/Reveal';

const TOPICS = [
  { to: '/how-to-order', icon: ListOrdered, title: 'How to order', text: 'Six simple steps' },
  { to: '/track-order', icon: PackageSearch, title: 'Track your order', text: 'Invoice number and phone' },
  { to: '/delivery', icon: Truck, title: 'Delivery & payment', text: 'How orders reach you' },
  { to: '/returns', icon: RotateCcw, title: 'Returns', text: 'Damaged or defective items' },
  { to: '/faq', icon: HelpCircle, title: 'FAQ', text: 'Quick answers' },
  { to: '/bulk-orders', icon: Boxes, title: 'Bulk orders', text: 'Quotations for larger needs' },
  { to: '/branches', icon: MapPin, title: 'Branches', text: 'Addresses and hours' },
  { to: '/contact', icon: Phone, title: 'Contact us', text: 'Call or WhatsApp' }
];

function HelpCentre() {
  return (
    <div>
      <Helmet>
        <title>Help Centre — Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Help with ordering, delivery, returns, tracking and contacting Fazal Paint Hardware." />
      </Helmet>
      <PageIntro icon={LifeBuoy} title="Help Centre" text="Choose a topic, or contact us and we will help." />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TOPICS.map(({ to, icon: Icon, title, text }, index) => (
            <Reveal key={to} delay={Math.min(index, 4) * 0.03}>
              <Link to={to} className="group flex h-full flex-col rounded-xl border border-border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${index % 2 ? 'bg-amber-50 text-amber-600' : 'bg-primary-50 text-primary-600'}`}>
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <span className="mt-3 flex items-center gap-1 text-sm font-semibold text-text-primary">
                  {title} <ArrowRight size={14} className="text-slate-400 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-0.5 text-xs leading-5 text-text-secondary">{text}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HelpCentre;
