import { Helmet } from 'react-helmet-async';
import { MapPin, MessageSquare, Clock3 } from 'lucide-react';
import Reveal from '../components/motion/Reveal';
import { BRANCHES, SHOP } from '../data/shopInfo';

function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <Helmet>
        <title>Contact — Fazal Paint Hardware and Trolley House</title>
        <meta
          name="description"
          content="Contact Fazal Paint Hardware and Trolley House in Dera Ismail Khan for Master Paint, Berger Paint, Choice Paint, tools, and trolleys."
        />
      </Helmet>
      <div className="grid gap-10 lg:grid-cols-2 items-start">
        <Reveal className="rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Contact</p>
          <h1 className="mt-4 text-3xl font-semibold text-[#0F172A]">Reach Fazal Paint Hardware</h1>
          <p className="mt-4 text-sm leading-7 text-[#64748B]">
            Whether you need paint advice, trolley recommendations, or a quick stock check before visiting, our team is ready to help by phone or WhatsApp.
          </p>
          <div className="mt-8 space-y-6 text-sm text-[#64748B]">
            {BRANCHES.map((branch) => (
              <div key={branch.id} className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-accent" />
                <div>
                  <p className="font-semibold text-[#0F172A]">{branch.name}</p>
                  <p>{branch.address}</p>
                  <p className="mt-1">
                    <a href={branch.mobileHref} className="text-accent transition-colors hover:text-accent-hover">{branch.mobile}</a>
                    {' · '}
                    <a href={branch.landlineHref} className="text-accent transition-colors hover:text-accent-hover">{branch.landline}</a>
                  </p>
                </div>
              </div>
            ))}
            <div className="flex items-start gap-3">
              <MessageSquare size={20} className="mt-1 text-accent" />
              <div>
                <p className="font-semibold text-[#0F172A]">WhatsApp</p>
                <a href={SHOP.whatsappLink} target="_blank" rel="noreferrer" className="text-accent transition-colors hover:text-accent-hover">Chat on WhatsApp ({SHOP.whatsappDisplay})</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock3 size={20} className="mt-1 text-accent" />
              <div>
                <p className="font-semibold text-[#0F172A]">Open Daily</p>
                <p>{SHOP.hours.replace("Open daily, ", "")}</p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#0F2A5C] shadow-soft">
            <iframe
              title="Fazal Paint Hardware location"
              src="https://www.google.com/maps?cid=15939130996910612794&output=embed"
              className="h-96 w-full border-0"
              loading="lazy"
            />
          </div>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=31.8422554,70.9114546"
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Get directions
          </a>
        </Reveal>
      </div>
    </div>
  );
}

export default Contact;
