import { Truck, Weight, Wrench, Brush } from 'lucide-react';
import GuidePage from '../components/GuidePage';

const blocks = [
  { icon: Truck, title: 'Choosing a trolley', points: ['Think about what you will carry and how heavy it will be.', 'The size, axle and tyres should match the load and the ground it will travel on.', 'Tell us the use (farm, construction or workshop) and we will guide you.'] },
  { icon: Weight, title: 'Do not overload', points: ['Overloading damages the axle, bearings and tyres.', 'Spread the load evenly and keep heavy items low.'], tint: 'amber' },
  { icon: Wrench, title: 'Wheels, tyres and bearings', points: ['Grease the bearings regularly so they last longer.', 'Bring the old wheel, tyre or bearing, or send its size, to match the replacement.'] },
  { icon: Brush, title: 'Keep it rust-free', points: ['Remove rust with a wire brush, apply anti-rust primer, then 2 coats of enamel.', 'Weather-proof enamel lasts longer in sun and rain.'], tint: 'amber' }
];

function Trolleys() {
  return (
    <GuidePage
      metaTitle="Trolleys"
      metaDescription="Advice on choosing, using and looking after trolleys from Fazal Paint Hardware and Trolley House."
      icon={Truck}
      title="Trolleys"
      text="Fazal Paint Hardware and Trolley House has served farmers, builders and workshops since 1982. A few tips on choosing and caring for a trolley."
      blocks={blocks}
      note="For sizes, availability and prices please contact a branch. Sending a photo or the measurements on WhatsApp helps us answer faster."
      cta={{ text: 'Have a question about a trolley?', to: '/contact', label: 'Talk to us' }}
    />
  );
}

export default Trolleys;
