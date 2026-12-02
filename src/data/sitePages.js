import { Home, Package, Palette, BadgeCheck, Truck, Boxes, Calculator, Scale, Sparkles, BookOpen, AlertTriangle, Wrench, LifeBuoy, ListOrdered, PackageSearch, HelpCircle, RotateCcw, MapPin, Phone, Info, ShieldCheck, FileText, Map } from 'lucide-react';

// One list of every public page. The footer and the Sitemap page both read it, so a new page only needs to be added here.
export const PAGE_GROUPS = [
  {
    title: 'Shop',
    items: [
      { to: '/', label: 'Home', icon: Home },
      { to: '/products', label: 'Products', icon: Package },
      { to: '/colours', label: 'Colour shade card', icon: Palette },
      { to: '/brands', label: 'Brands', icon: BadgeCheck },
      { to: '/trolleys', label: 'Trolleys', icon: Truck },
      { to: '/bulk-orders', label: 'Bulk orders', icon: Boxes }
    ]
  },
  {
    title: 'Tools',
    items: [
      { to: '/paint-calculator', label: 'Paint calculator', icon: Calculator },
      { to: '/unit-converter', label: 'Unit converter', icon: Scale },
      { to: '/colour-ideas', label: 'Colour ideas', icon: Sparkles }
    ]
  },
  {
    title: 'Guides',
    items: [
      { to: '/paint-guide', label: 'Paint guide', icon: BookOpen },
      { to: '/paint-problems', label: 'Paint problems', icon: AlertTriangle },
      { to: '/hardware-guide', label: 'Hardware guide', icon: Wrench }
    ]
  },
  {
    title: 'Help',
    items: [
      { to: '/help', label: 'Help centre', icon: LifeBuoy },
      { to: '/how-to-order', label: 'How to order', icon: ListOrdered },
      { to: '/track-order', label: 'Track order', icon: PackageSearch },
      { to: '/faq', label: 'FAQ', icon: HelpCircle },
      { to: '/delivery', label: 'Delivery & payment', icon: Truck },
      { to: '/returns', label: 'Returns', icon: RotateCcw },
      { to: '/branches', label: 'Branches', icon: MapPin },
      { to: '/contact', label: 'Contact', icon: Phone }
    ]
  },
  {
    title: 'Company',
    items: [
      { to: '/about', label: 'About us', icon: Info },
      { to: '/privacy', label: 'Privacy policy', icon: ShieldCheck },
      { to: '/terms', label: 'Terms & conditions', icon: FileText },
      { to: '/sitemap', label: 'Sitemap', icon: Map }
    ]
  }
];
