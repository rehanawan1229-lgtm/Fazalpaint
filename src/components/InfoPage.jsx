import { Helmet } from 'react-helmet-async';
import { Truck, Wallet, Store, PackageCheck, RotateCcw, Phone, ShieldCheck, FileText, Info, MapPin, Clock, HelpCircle, Mail, Users } from 'lucide-react';
import Reveal from './motion/Reveal';

// Picks a small symbol for a section from its heading, so text pages are easier to scan.
const ICON_RULES = [
  [/deliver|shipping|dispatch/i, Truck],
  [/payment|pay |price|refund|charge/i, Wallet],
  [/pickup|collect|shop|store|branch/i, Store],
  [/order|how your/i, PackageCheck],
  [/return|exchange|damage|defect/i, RotateCcw],
  [/phone|contact|reach|support|call/i, Phone],
  [/email|mail/i, Mail],
  [/privacy|data|information|cookie|security|account/i, ShieldCheck],
  [/location|address|map/i, MapPin],
  [/hour|time|when/i, Clock],
  [/who|customer|users?|you/i, Users],
  [/question|faq|help/i, HelpCircle],
  [/terms|rules|conditions|use|policy|liabil|law/i, FileText]
];
const pickIcon = (heading) => (ICON_RULES.find(([re]) => re.test(heading)) || [null, Info])[1];

// Shared layout for the text pages (Delivery, Returns, Privacy, Terms ...).
// Each section is { heading, paragraphs?: string[], items?: string[] }.
function InfoPage({ metaTitle, metaDescription, eyebrow, title, intro, updated, sections = [], children }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <Helmet>
        <title>{metaTitle} — Fazal Paint Hardware and Trolley House</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
      </Helmet>

      <Reveal as="section" className="rounded-xl border border-border bg-primary-50/60 p-5 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-wider text-primary-600">{eyebrow}</p>
        <h1 className="mt-2 text-2xl font-semibold text-text-primary sm:text-3xl">{title}</h1>
        {intro && <p className="mt-3 text-sm leading-7 text-text-secondary">{intro}</p>}
        {updated && <p className="mt-3 text-xs text-text-secondary">Last updated: {updated}</p>}
      </Reveal>

      <div className="mt-6 space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon || pickIcon(section.heading);
          return (
            <Reveal key={section.heading} delay={Math.min(index, 4) * 0.04} className="rounded-xl border border-border bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <h2 className="text-base font-semibold text-text-primary sm:text-lg">{section.heading}</h2>
              </div>
              {(section.paragraphs || []).map((text) => (
                <p key={text} className="mt-3 text-sm leading-7 text-text-secondary">{text}</p>
              ))}
              {section.items && (
                <ul className="mt-3 space-y-2 text-sm leading-7 text-text-secondary">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-3 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          );
        })}
      </div>

      {children}
    </div>
  );
}

export default InfoPage;
