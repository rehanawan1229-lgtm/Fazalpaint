import { Hammer, Wrench, Ruler, Zap, Droplets, ShieldAlert } from 'lucide-react';
import GuidePage from '../components/GuidePage';

const blocks = [
  { icon: Wrench, title: 'Screws, nails and bolts', points: ['Wood screws for timber, self-tapping screws for metal, nut-and-bolt for strong joints.', 'Use a wall plug when fixing a screw into a wall, and match the drill bit to the plug size.', 'Pick a nail about 2 to 3 times as long as the wood is thick.'] },
  { icon: Hammer, title: 'Drilling', points: ['Masonry bits for walls, wood bits for timber and metal (HSS) bits for iron.', 'Start slowly, keep the drill straight and wear eye protection.', 'Check for hidden pipes and wires before drilling into a wall.'], tint: 'amber' },
  { icon: Ruler, title: 'Measure first', points: ['A measuring tape and a spirit level save time and material.', 'Measure twice before cutting or buying.', 'Bring the old part or its measurements to the shop to match it.'] },
  { icon: Droplets, title: 'Pipes and taps', points: ['Wrap PTFE (teflon) tape on pipe threads to stop leaks.', 'Match pipe size and type (PVC, CPVC or GI) when buying fittings.', 'Shut off the water before changing a tap or valve.'], tint: 'amber' },
  { icon: Zap, title: 'Electrical', points: ['Wire thickness must suit the load; thin wire can overheat.', 'Check the amp rating on switches, sockets and extension boards.', 'Switch off the supply and use a qualified electrician for wiring work.'] },
  { icon: ShieldAlert, title: 'Stay safe', points: ['Wear gloves, a dust mask and safety glasses for sanding, cutting or drilling.', 'Use a stable ladder on level ground with someone to steady it.', 'Keep tools and chemicals away from children.'] }
];

function HardwareGuide() {
  return (
    <GuidePage
      metaTitle="Hardware Guide"
      metaDescription="Simple advice on choosing and using screws, drill bits, pipe fittings and basic tools."
      icon={Wrench}
      title="Hardware Guide"
      text="Simple advice on fixings, tools, pipes and safety."
      blocks={blocks}
      note="This is general guidance. For a particular item or size, ask our team on WhatsApp or visit a branch."
      cta={{ text: 'Looking for a particular item?', to: '/contact', label: 'Contact us' }}
    />
  );
}

export default HardwareGuide;
