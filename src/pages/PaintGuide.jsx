import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { BookOpen, Brush, Layers, Clock, ShieldCheck, Droplets, Sun, Wrench, Calculator, ArrowRight } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/motion/Reveal';

// General, practical advice only. The instructions printed on the tin always come first.
const STEPS = [
  { icon: Brush, title: 'Prepare the surface', points: ['Scrape off loose or peeling paint and brush away dust.', 'Fill cracks and holes with putty, then sand smooth.', 'Fix the cause of any damp or leak first; paint will not hold on a wet wall.', 'New plaster needs 2 – 4 weeks to dry and cure before painting.'] },
  { icon: Layers, title: 'Prime first', points: ['Use a primer on new, puttied or very worn surfaces.', 'Iron needs an anti-rust primer after the rust is removed.', 'Wood needs a wood primer; stains need a stain-blocking primer.'] },
  { icon: Droplets, title: 'Apply 2 coats', points: ['Two thin coats look better than one thick coat.', 'Do the ceiling first, then the walls from top to bottom.', 'Keep a wet edge so you do not see brush or roller marks.'] },
  { icon: Clock, title: 'Let it dry', points: ['Wait for each coat to dry as the tin says before the next one.', 'Drying is slower in humid or cold weather.', 'Keep the room ventilated while the paint dries.'] }
];

const SURFACES = [
  { surface: 'Interior walls and ceilings', paint: 'Interior emulsion (washable); distemper for tight budgets' },
  { surface: 'Exterior walls', paint: 'Exterior or weather-proof emulsion' },
  { surface: 'Wood doors and furniture', paint: 'Wood primer, then enamel or varnish' },
  { surface: 'Iron gates and grills', paint: 'Anti-rust primer, then synthetic enamel' },
  { surface: 'Roofs and terraces', paint: 'Waterproof or roof coating, applied before the rains' },
  { surface: 'Bathrooms and kitchens', paint: 'Moisture-resistant or washable finish with good ventilation' }
];

const TIPS = [
  { icon: Sun, title: 'Choose the right day', text: 'Avoid painting outdoors in rain or in the hottest part of the day.' },
  { icon: ShieldCheck, title: 'Stay safe', text: 'Wear a mask and gloves, keep the room ventilated and keep paint away from children.' },
  { icon: Wrench, title: 'Use good tools', text: 'A good brush or roller gives a smoother finish and wastes less paint. Wash tools right after use.' }
];

function PaintGuide() {
  return (
    <div>
      <Helmet>
        <title>Paint Guide — Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="A short, practical guide to preparing, priming and painting walls, wood and metal." />
      </Helmet>
      <PageIntro icon={BookOpen} title="Paint Guide" text="A short guide to getting a good finish. Always follow the instructions printed on the tin." />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {STEPS.map(({ icon: Icon, title, points }, index) => (
            <Reveal key={title} delay={index * 0.04} className="rounded-xl border border-border bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h2 className="text-base font-semibold text-text-primary">{index + 1}. {title}</h2>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm leading-6 text-text-secondary">
                {points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-text-primary">Which paint for which surface</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white shadow-sm">
            {SURFACES.map(({ surface, paint }, index) => (
              <div key={surface} className={`grid gap-1 px-5 py-3.5 sm:grid-cols-[14rem_1fr] sm:gap-4 ${index ? 'border-t border-border' : ''}`}>
                <p className="text-sm font-medium text-text-primary">{surface}</p>
                <p className="text-sm text-text-secondary">{paint}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {TIPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-bg-light p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Icon size={18} strokeWidth={1.8} />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-text-primary">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-text-secondary">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-primary-50 p-5 sm:flex-row sm:items-center">
          <p className="text-sm text-text-primary">Not sure how much paint to buy? Try the calculator.</p>
          <Link to="/paint-calculator" className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700">
            <Calculator size={16} /> Paint Calculator <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaintGuide;
