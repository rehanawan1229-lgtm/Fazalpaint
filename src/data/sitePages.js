// One list of every public page. The footer and the Sitemap page both read it, so a new page only needs to be added here.
export const PAGE_GROUPS = [
  {
    title: 'Shop',
    items: [
      { to: '/', label: 'Home' },
      { to: '/products', label: 'Products' },
      { to: '/colours', label: 'Colour shade card' },
      { to: '/brands', label: 'Brands' },
      { to: '/trolleys', label: 'Trolleys' },
      { to: '/bulk-orders', label: 'Bulk orders' }
    ]
  },
  {
    title: 'Tools',
    items: [
      { to: '/paint-calculator', label: 'Paint calculator' },
      { to: '/unit-converter', label: 'Unit converter' },
      { to: '/colour-ideas', label: 'Colour ideas' }
    ]
  },
  {
    title: 'Guides',
    items: [
      { to: '/paint-guide', label: 'Paint guide' },
      { to: '/paint-problems', label: 'Paint problems' },
      { to: '/hardware-guide', label: 'Hardware guide' }
    ]
  },
  {
    title: 'Help',
    items: [
      { to: '/help', label: 'Help centre' },
      { to: '/how-to-order', label: 'How to order' },
      { to: '/track-order', label: 'Track order' },
      { to: '/faq', label: 'FAQ' },
      { to: '/delivery', label: 'Delivery & payment' },
      { to: '/returns', label: 'Returns' },
      { to: '/branches', label: 'Branches' },
      { to: '/contact', label: 'Contact' }
    ]
  },
  {
    title: 'Company',
    items: [
      { to: '/about', label: 'About us' },
      { to: '/privacy', label: 'Privacy policy' },
      { to: '/terms', label: 'Terms & conditions' },
      { to: '/sitemap', label: 'Sitemap' }
    ]
  }
];
