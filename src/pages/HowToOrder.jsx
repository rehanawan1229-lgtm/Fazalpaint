import { Search, Palette, ShoppingCart, ClipboardList, PhoneCall, PackageSearch, ListOrdered } from 'lucide-react';
import GuidePage from '../components/GuidePage';

const blocks = [
  { icon: Search, title: '1. Find your product', points: ['Open Products and search by name or colour code, or use the brand and category filters.', 'Browse the Colour Shade Card to see every shade and its code.'] },
  { icon: Palette, title: '2. Choose size and colour', points: ['Pick the packaging size first, then tap a colour.', 'The colour name and code are shown above the colour grid. A red sign on a colour means it is out of stock.'] },
  { icon: ShoppingCart, title: '3. Add to cart', points: ['Set the quantity and tap Add to Cart.', 'Open the cart any time from the top bar to review your items.'], tint: 'amber' },
  { icon: ClipboardList, title: '4. Checkout', points: ['Log in or create an account, then enter your delivery details.', 'Choose a payment method: Cash on Delivery, Bank Transfer or Pay at Store.'] },
  { icon: PhoneCall, title: '5. We confirm', points: ['Our team calls or messages you to confirm the items, delivery or pickup, and payment.', 'Please keep your phone reachable.'] },
  { icon: PackageSearch, title: '6. Track your order', points: ['Open Track Order and enter your invoice number and phone number to see the status.'], tint: 'amber' }
];

function HowToOrder() {
  return (
    <GuidePage
      metaTitle="How to Order"
      metaDescription="Step by step: how to find, choose and order paint, hardware and trolleys from Fazal Paint Hardware."
      icon={ListOrdered}
      title="How to Order"
      text="Six simple steps from choosing a product to getting it."
      blocks={blocks}
      cta={{ text: 'Ready to start?', to: '/products', label: 'Browse products' }}
    />
  );
}

export default HowToOrder;
