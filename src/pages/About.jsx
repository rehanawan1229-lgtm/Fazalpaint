import { Helmet } from 'react-helmet-async';
import PageIntro from '../components/PageIntro';

const CARRY = [
  'Master Paint, Berger Paint, Choice Paint, and recommended finishing systems.',
  'Distempers, primers, enamels, emulsions, varnishes, and painting accessories.',
  'Tools, fittings, fasteners, and heavy-duty trolleys for contractors and farmers.',
  'Delivery and pickup options for D.I. Khan customers.'
];
const WHY = [
  'Local expertise from a shop that has grown with D.I. Khan for over 40 years.',
  'Four floors of stock, so professional teams and homeowners find what they need in one visit.',
  'Real brands, honest service, and product advice tailored for farmers, tradespeople, and households.'
];

function About() {
  return (
    <div>
      <Helmet>
        <title>About | Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="About Fazal Paint Hardware and Trolley House, a four-story paint and hardware store on Bannu Road serving Dera Ismail Khan since 1982." />
      </Helmet>
      <PageIntro eyebrow="Our story" title="A trusted local paint and hardware store since 1982" />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
        <p className="max-w-3xl text-lg leading-8 text-text-secondary">
          Fazal Paint Hardware and Trolley House has served Dera Ismail Khan since 1982, from our location on Bannu Road, opposite Kotli Imam Hussain. What started as a neighborhood paint and hardware shop has grown into a four-story store carrying three well-known paint brands, Master Paint, Berger Paint, and Choice Paint, alongside a full range of general hardware, tools, and trolleys. Generations of local families, farmers, and craftspeople have relied on us for stock and for straight advice.
        </p>
        <div className="mt-12 grid gap-10 border-t border-border pt-10 lg:grid-cols-2 lg:gap-16">
          <section>
            <h2 className="text-2xl font-semibold text-text-primary">What we carry</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-text-secondary marker:text-primary-500">
              {CARRY.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-text-primary">Why people come to us</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-text-secondary marker:text-primary-500">
              {WHY.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default About;
