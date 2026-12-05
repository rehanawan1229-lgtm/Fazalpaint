import GuidePage from '../components/GuidePage';

const blocks = [
  { title: 'Find your product', points: ['Open Products and search by name or colour code, or use the brand and category filters.', 'Browse the Colour Shade Card to see every shade and its code.'] },
  { title: 'Choose size and colour', points: ['Pick the packaging size first, then tap a colour.', 'The colour name and code are shown above the colour grid. A red sign on a colour means it is out of stock.'] },
  { title: 'Add to cart', points: ['Set the quantity and tap Add to Cart.', 'Open the cart any time from the top bar to review your items.'] },
  { title: 'Checkout', points: ['Log in or create an account, then enter your delivery details.', 'Choose a payment method: Cash on Delivery, Bank Transfer or Pay at Store.'] },
  { title: 'We confirm', points: ['Our team calls or messages you to confirm the items, delivery or pickup, and payment.', 'Please keep your phone reachable.'] },
  { title: 'Track your order', points: ['Open Track Order and enter your invoice number and phone number to see the status.'] }
];

function HowToOrder() {
  return (
    <GuidePage
      metaTitle="How to Order"
      metaDescription="Step by step: how to find, choose and order paint, hardware and trolleys from Fazal Paint Hardware."
      title="How to Order"
      text="Six simple steps from choosing a product to getting it."
      blocks={blocks}
      cta={{ text: 'Ready to start?', to: '/products', label: 'Browse products' }}
    />
  );
}

export default HowToOrder;
