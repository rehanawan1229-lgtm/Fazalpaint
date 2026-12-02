import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/motion/Reveal';

// Common problems, why they happen and what to do. General advice; the tin instructions come first.
const PROBLEMS = [
  { name: 'Peeling or flaking paint', why: 'Damp, a dusty or greasy surface, or no primer.', fix: 'Scrape off loose paint, fix the moisture, let it dry, prime and repaint.' },
  { name: 'Bubbles or blisters', why: 'Moisture, painting a damp wall, or paint drying too fast in heat.', fix: 'Scrape the blisters, let the wall dry fully, sand, prime and repaint.' },
  { name: 'Cracks', why: 'Hairline cracks are usually plaster movement; deep or growing cracks can be structural.', fix: 'Fill hairline cracks with putty, sand and repaint. Ask a mason about deep cracks.' },
  { name: 'Black or green spots', why: 'Fungus from damp or poor ventilation.', fix: 'Fix the damp, clean with a brush and anti-fungal solution, dry, prime and repaint.' },
  { name: 'White powdery marks', why: 'Salts coming out of a damp wall.', fix: 'Brush off when dry, fix the moisture, use a waterproof primer and repaint.' },
  { name: 'Stains showing through', why: 'Oil, smoke or water marks bleed through normal paint.', fix: 'Apply a stain-blocking primer first, then paint.' },
  { name: 'Patchy or uneven colour', why: 'No primer, thin coats or different batches of paint.', fix: 'Prime, apply two full coats and mix tins of the same batch together.' },
  { name: 'Colour fading outside', why: 'Strong sun and rain.', fix: 'Use exterior or weather-proof paint, and wash the wall before repainting.' },
  { name: 'Paint stays sticky', why: 'A thick coat, humidity, cold, or too much thinner.', fix: 'Give it time in dry warm weather, or sand lightly and apply a thin coat.' },
  { name: 'Rust coming back', why: 'The rust was not fully removed before painting.', fix: 'Strip the paint, remove all rust, apply anti-rust primer, then enamel.' }
];

function PaintProblems() {
  return (
    <div>
      <Helmet>
        <title>Paint Problems and Fixes — Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Why paint peels, bubbles or fades, and how to fix it." />
      </Helmet>
      <PageIntro icon={AlertTriangle} title="Paint Problems and Fixes" text="What went wrong, why it happens and how to put it right. Always follow the instructions on the tin." />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {PROBLEMS.map((item, index) => (
            <Reveal key={item.name} delay={Math.min(index, 4) * 0.03} className="rounded-xl border border-border bg-white p-5 shadow-sm">
              <h2 className="text-base font-semibold text-text-primary">{item.name}</h2>
              <p className="mt-2 text-sm leading-6 text-text-secondary"><span className="font-medium text-text-primary">Why: </span>{item.why}</p>
              <p className="mt-1.5 text-sm leading-6 text-text-secondary"><span className="font-medium text-primary-700">Fix: </span>{item.fix}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl bg-primary-50 p-5 sm:flex-row sm:items-center">
          <p className="text-sm text-text-primary">Need help choosing the right product for the fix?</p>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700">
            Ask our team <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaintProblems;
