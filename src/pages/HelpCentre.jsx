import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageIntro from '../components/PageIntro';
import { ArrowRight } from '../components/icons';

const TOPICS = [
  { to: '/how-to-order', title: 'How to order', text: 'Six simple steps from product to doorstep.' },
  { to: '/track-order', title: 'Track your order', text: 'Use your invoice number and phone number.' },
  { to: '/delivery', title: 'Delivery and payment', text: 'How orders reach you and how to pay.' },
  { to: '/returns', title: 'Returns', text: 'What to do about damaged or defective items.' },
  { to: '/faq', title: 'Questions and answers', text: 'Short answers to common questions.' },
  { to: '/bulk-orders', title: 'Bulk orders', text: 'Quotations for larger quantities.' },
  { to: '/branches', title: 'Branches', text: 'Addresses, hours and phone numbers.' },
  { to: '/contact', title: 'Contact us', text: 'Call or message the shop.' }
];

function HelpCentre() {
  return (
    <div>
      <Helmet>
        <title>Help Centre | Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Help with ordering, delivery, returns, tracking and contacting Fazal Paint Hardware." />
      </Helmet>
      <PageIntro title="Help Centre" text="Choose a topic, or contact us and we will help." />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <ul className="grid border-t border-border sm:grid-cols-2 sm:gap-x-12">
          {TOPICS.map(({ to, title, text }) => (
            <li key={to} className="border-b border-border">
              <Link to={to} className="flex items-center justify-between gap-4 py-5 transition-colors hover:text-primary-600">
                <span>
                  <span className="block font-heading text-xl font-semibold text-text-primary">{title}</span>
                  <span className="mt-0.5 block text-base text-text-secondary">{text}</span>
                </span>
                <ArrowRight size={20} className="flex-shrink-0 text-primary-600" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default HelpCentre;
