import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/motion/Reveal';

// General, practical advice only. The instructions printed on the tin always come first.
const STEPS = [
  { title: 'Prepare the surface', points: ['Scrape off loose or peeling paint and brush away dust.', 'Fill cracks and holes with putty, then sand smooth.', 'Fix the cause of any damp or leak first. Paint will not hold on a wet wall.', 'New plaster needs 2 to 4 weeks to dry and cure before painting.'] },
  { title: 'Prime first', points: ['Use a primer on new, puttied or very worn surfaces.', 'Iron needs an anti-rust primer after the rust is removed.', 'Wood needs a wood primer. Stains need a stain-blocking primer.'] },
  { title: 'Apply two coats', points: ['Two thin coats look better than one thick coat.', 'Do the ceiling first, then the walls from top to bottom.', 'Keep a wet edge so brush and roller marks do not show.'] },
  { title: 'Let it dry', points: ['Wait for each coat to dry as the tin says before the next one.', 'Drying is slower in humid or cold weather.', 'Keep the room ventilated while the paint dries.'] }
];

const SURFACES = [
  ['Interior walls and ceilings', 'Interior emulsion (washable). Distemper for tight budgets.'],
  ['Exterior walls', 'Exterior or weather-proof emulsion.'],
  ['Wood doors and furniture', 'Wood primer, then enamel or varnish.'],
  ['Iron gates and grills', 'Anti-rust primer, then synthetic enamel.'],
  ['Roofs and terraces', 'Waterproof or roof coating, applied before the rains.'],
  ['Bathrooms and kitchens', 'Moisture-resistant or washable finish, with good ventilation.']
];

const TIPS = [
  ['Choose the day', 'Avoid painting outdoors in rain or in the hottest part of the day.'],
  ['Stay safe', 'Wear a mask and gloves, keep the room ventilated and keep paint away from children.'],
  ['Use good tools', 'A good brush or roller gives a smoother finish and wastes less paint. Wash tools right after use.']
];

function PaintGuide() {
  return (
    <div>
      <Helmet>
        <title>Paint Guide | Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="A short, practical guide to preparing, priming and painting walls, wood and metal." />
      </Helmet>
      <PageIntro title="Paint Guide" text="A short guide to a good finish. Always follow the instructions printed on the tin." />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <ol className="divide-y divide-border border-y border-border">
          {STEPS.map((step, index) => (
            <Reveal as="li" key={step.title} className="grid gap-2 py-7 sm:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1.5fr)] sm:gap-8">
              <span className="font-heading text-3xl font-semibold text-primary-600">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="text-xl font-semibold text-text-primary">{step.title}</h2>
              <ul className="list-disc space-y-2 pl-5 text-base leading-7 text-text-secondary marker:text-primary-500">
                {step.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </Reveal>
          ))}
        </ol>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold text-text-primary">Which paint for which surface</h2>
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {SURFACES.map(([surface, paint]) => (
              <div key={surface} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-8">
                <dt className="text-base font-semibold text-text-primary">{surface}</dt>
                <dd className="text-base text-text-secondary">{paint}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14 grid gap-8 sm:grid-cols-3">
          {TIPS.map(([title, text]) => (
            <div key={title}>
              <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
              <p className="mt-1 text-base leading-7 text-text-secondary">{text}</p>
            </div>
          ))}
        </section>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-border bg-surface p-6 sm:flex-row sm:items-center">
          <p className="text-base text-text-primary">Not sure how much paint to buy? Try the calculator.</p>
          <Link to="/paint-calculator" className="inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
            Paint Calculator
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaintGuide;
