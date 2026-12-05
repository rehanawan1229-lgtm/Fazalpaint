// Fazal Paint icon set.
// Drawn on a 24px grid with a drafting-pencil feel: square line ends, mitred corners, one stroke weight.
// It keeps the same names the pages already import, so pages only changed their import path.
// Add a new icon by adding one entry to GLYPHS (SVG child markup as plain path data).

const P = (d) => <path d={d} />;
const C = (cx, cy, r) => <circle cx={cx} cy={cy} r={r} />;
const R = (x, y, w, h) => <rect x={x} y={y} width={w} height={h} />;
const G = (...parts) => <>{parts.map((part, i) => <g key={i}>{part}</g>)}</>;

const SHIELD = 'M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z';
const BOX = 'M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z';
const DROP = 'M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z';
const BRUSH = G(P('M14 10l7-7'), P('M14 10l-4-.5c-2.5 0-4 2-4 4.5 0 2-1 3.5-3 4.5 4 1.5 9 .5 10-3.5z'));
const CLOCK = G(C(12, 12, 9), P('M12 7v5h4'));
const BADGE = G(C(12, 12, 9), P('M8 12.3l2.8 2.8L16.5 9'));
const TRUCK = G(P('M2 6h12v10H2z'), P('M14 9h4.5l3.5 3.5V16h-8'), C(6.5, 17.5, 2), C(17.5, 17.5, 2));
const BOXICON = G(P(BOX), P('M3 7.5l9 4.5 9-4.5M12 12v9'));

const GLYPHS = {
  X: P('M5 5l14 14M19 5L5 19'),
  Plus: P('M12 4v16M4 12h16'),
  Minus: P('M4 12h16'),
  Check: P('M4 12.5l5 5L20 6.5'),
  ArrowRight: P('M3 12h17M14 6l6 6-6 6'),
  ArrowLeft: P('M21 12H4M10 6l-6 6 6 6'),
  ChevronDown: P('M5 9l7 7 7-7'),
  ChevronUp: P('M5 15l7-7 7 7'),
  ChevronRight: P('M9 5l7 7-7 7'),
  ChevronLeft: P('M15 5l-7 7 7 7'),
  Menu: P('M4 6h16M4 12h16M4 18h16'),
  Search: G(C(10.5, 10.5, 6.5), P('M15.5 15.5L21 21')),
  MapPin: G(P('M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z'), C(12, 9.5, 2.5)),
  Phone: P('M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z'),
  PhoneCall: G(P('M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z'), P('M14 3.5a6.5 6.5 0 0 1 6.5 6.5M14 7a3 3 0 0 1 3 3')),
  Mail: G(R(3, 5, 18, 14), P('M3 6l9 7 9-7')),
  MessageSquare: P('M4 4h16v12H10l-5 4v-4H4z'),
  Truck: TRUCK,
  Package: BOXICON,
  PackageCheck: G(P('M3 7.5L12 3l9 4.5v4M3 7.5v9L12 21M3 7.5l9 4.5 9-4.5M12 12v9'), P('M15 18l2.5 2.5L22 15.5')),
  PackageSearch: G(P('M3 7.5L12 3l9 4.5v3M3 7.5v9L12 21M3 7.5l9 4.5 9-4.5M12 12v9'), C(17.5, 17.5, 3), P('M20 20l2.5 2.5')),
  Boxes: P('M3 12h8v8H3zM13 12h8v8h-8zM8 3h8v8H8z'),
  Layers: P('M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'),
  ShoppingCart: G(P('M2 3h3l2.5 12h11L21 7H6'), C(9, 19.5, 1.5), C(17, 19.5, 1.5)),
  Heart: P('M12 20S3.5 14.5 3.5 8.8A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 2.3C20.5 14.5 12 20 12 20z'),
  Trash2: P('M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7'),
  Edit2: P('M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4'),
  Eye: G(P('M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z'), C(12, 12, 3)),
  EyeOff: G(P('M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z'), C(12, 12, 3), P('M4 4l16 16')),
  Lock: G(R(5, 10.5, 14, 10), P('M8 10.5V7a4 4 0 0 1 8 0v3.5')),
  KeyRound: G(C(8, 15, 4), P('M11 12l9-9M16 7l3 3')),
  User: G(C(12, 8, 4), P('M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7')),
  UserCircle2: G(C(12, 12, 9), C(12, 10, 3), P('M6.5 18.5c1-2.3 3-3.5 5.5-3.5s4.5 1.2 5.5 3.5')),
  Users: G(C(9, 8, 3.5), P('M2.5 20c0-3.6 2.8-6 6.5-6s6.5 2.4 6.5 6'), C(17, 9, 2.5), P('M17 14c3 0 4.5 2 4.5 5')),
  Home: P('M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6'),
  Store: G(P('M3 9l1.5-5h15L21 9'), P('M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0'), P('M4.5 12.5V21h15v-8.5M10 21v-5h4v5')),
  DoorOpen: P('M6 21V4l9-1.5V21M3 21h18M12 12v.5'),
  Clock: CLOCK,
  Clock3: CLOCK,
  History: G(P('M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5'), P('M12 7v5l3 2')),
  Info: G(C(12, 12, 9), P('M12 11v6M12 7.5v.01')),
  AlertCircle: G(C(12, 12, 9), P('M12 7v6M12 16.5v.01')),
  HelpCircle: G(C(12, 12, 9), P('M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.01')),
  AlertTriangle: P('M12 3L22 20H2zM12 10v5M12 17.5v.01'),
  ShieldAlert: G(P(SHIELD), P('M12 8v5M12 16v.01')),
  ShieldCheck: G(P(SHIELD), P('M8.5 12l2.5 2.5 4.5-5')),
  BadgeCheck: BADGE,
  Ban: G(C(12, 12, 9), P('M5.6 5.6l12.8 12.8')),
  Loader2: P('M12 3a9 9 0 1 0 9 9'),
  RotateCcw: P('M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5'),
  Send: P('M21 3L3 10.5l7 3 3 7zM10 13.5L21 3'),
  LogOut: P('M9 3H4v18h5M16 7l5 5-5 5M21 12H9'),
  Printer: P('M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z'),
  FileText: P('M5 2.5h9l5 5v14H5zM14 2.5v5h5M8.5 12.5h7M8.5 16.5h7'),
  ClipboardList: P('M6 4h12v17H6zM9 2.5h6V6H9zM9 11h6M9 15h6'),
  ListOrdered: P('M10 6h11M10 12h11M10 18h11M4.5 4v5M3.5 13.5h3l-3 4h3'),
  BookOpen: P('M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14'),
  Map: P('M3 6l6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5zM9 3.5V18M15 6v14.5'),
  LandPlot: P('M5 21V3M5 4h13l-3 4.5 3 4.5H5'),
  Droplets: P(DROP),
  Palette: G(P('M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2.2-.6-1.4.3-2.8 1.8-2.8H18a3 3 0 0 0 3-3C21 7 17 3 12 3z'), P('M7.5 11v.01M10 7v.01M15 7.5v.01')),
  Brush: BRUSH,
  Calculator: G(R(5, 3, 14, 18), P('M8 7h8v3H8zM8 14v.01M12 14v.01M16 14v.01M8 18v.01M12 18v.01M16 18v.01')),
  Ruler: P('M3 15L15 3l6 6L9 21zM7 13l2 2M10 10l2 2M13 7l2 2'),
  Weight: G(P('M6.5 8h11l2.5 13H4z'), C(12, 5, 2.5)),
  Scale: P('M12 3v17M7 20.5h10M4 6.5h16M4 6.5L1.5 13h5zM20 6.5L17.5 13h5z'),
  Wrench: P('M21 7.5a5 5 0 0 1-6.7 4.7L6 20.5 3.5 18l8.3-8.3A5 5 0 0 1 16.5 3L13.5 6l1 3.5 3.5 1z'),
  Hammer: P('M10 5.5l5.5-3 5 5-3 5.5zM13.5 10L4 19.5 6 21.5 15.5 12'),
  HardHat: P('M5 17v-2a7 7 0 0 1 14 0v2M3 17h18v3H3zM12 8v5'),
  Sun: G(C(12, 12, 4), P('M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2')),
  Zap: P('M13 2L4 14h7l-1 8 9-12h-7z'),
  Wallet: P('M3 7h18v13H3zM3 7V5h14v2M15 13h6v3h-6z'),
  CreditCard: P('M2 5h20v14H2zM2 10h20M6 15h4'),
  Camera: G(P('M3 7h4l2-3h6l2 3h4v13H3z'), C(12, 13, 3.5)),
  ImageOff: P('M3 4h18v16H3zM3 17l5-5 4 4M14 14l2-2 5 5M3 3l18 18'),
  Bot: P('M5 8h14v11H5zM12 8V4M12 3.5v.01M9 13v.01M15 13v.01M9 16.5h6'),
  Instagram: G(R(3, 3, 18, 18), C(12, 12, 4.2), P('M17.5 6.5v.01')),
  Facebook: P('M14 21v-8h3l.5-4H14V7a2 2 0 0 1 2-2h2V1.5h-3A4.5 4.5 0 0 0 10.5 6v3H8v4h2.5v8z'),
  Youtube: G(P('M3 7h18v10H3z'), P('M10 9.5l5 2.5-5 2.5z')),
  Music2: G(P('M9 18V5l11-2v13'), C(6, 18, 3), C(17, 16, 3)),
  LifeBuoy: G(C(12, 12, 9), C(12, 12, 3.5), P('M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9')),
  Sofa: P('M5 11V7h14v4M2 11h3v5h14v-5h3v7H2zM5 18v2M19 18v2'),
  BedDouble: P('M3 19V5M21 19v-6H3M3 15h18M6 13V9h5v4M13 13V9h5v4'),
  Bath: P('M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0M5 20l-1 2M19 20l1 2'),
  Baby: G(C(12, 12, 9), P('M9 10v.01M15 10v.01M9 15c1 1 5 1 6 0M12 3c0 1.5 1 2 2 2')),
  CookingPot: P('M3 10h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM1.5 10h21M8 6c0-1.5 1.5-1.5 1.5-3M13 6c0-1.5 1.5-1.5 1.5-3')
};

function makeIcon(name, children) {
  const Icon = ({ size = 24, strokeWidth = 1.75, className = '', ...rest }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden={rest['aria-label'] ? undefined : 'true'}
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
  Icon.displayName = name;
  return Icon;
}

export const ICONS = Object.fromEntries(Object.entries(GLYPHS).map(([name, children]) => [name, makeIcon(name, children)]));

export const {
  X, Plus, Minus, Check, ArrowRight, ArrowLeft, ChevronDown, ChevronUp, ChevronRight, ChevronLeft, Menu, Search, MapPin, Phone, PhoneCall,
  Mail, MessageSquare, Truck, Package, PackageCheck, PackageSearch, Boxes, Layers, ShoppingCart, Heart, Trash2, Edit2, Eye, EyeOff,
  Lock, KeyRound, User, UserCircle2, Users, Home, Store, DoorOpen, Clock, Clock3, History, Info, AlertCircle, HelpCircle, AlertTriangle,
  ShieldAlert, ShieldCheck, BadgeCheck, Ban, Loader2, RotateCcw, Send, LogOut, Printer, FileText, ClipboardList, ListOrdered,
  BookOpen, Map, LandPlot, Droplets, Palette, Brush, Calculator, Ruler, Weight, Scale, Wrench, Hammer, HardHat, Sun, Zap,
  Wallet, CreditCard, Camera, ImageOff, Bot, Instagram, Facebook, Youtube, Music2, LifeBuoy, Sofa, BedDouble, Bath, Baby, CookingPot
} = ICONS;
