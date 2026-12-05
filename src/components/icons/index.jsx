// The shop's own icon set. Square line ends and sharp corners (like signage and engineering drawings),
// one stroke weight, drawn on a 24px grid. Icons are only used where they help someone find or do something.
function make(children, extra = {}) {
  return function Icon({ size = 24, strokeWidth = 1.75, className = '', ...rest }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={className}
        aria-hidden="true"
        focusable="false"
        {...extra}
        {...rest}
      >
        {children}
      </svg>
    );
  };
}
const Dot = ({ x, y, r = 1.1 }) => <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" />;

// ---- navigation and shop ----
export const Home = make(<><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10.5h13V10" /><path d="M10 20.5v-6h4v6" /></>);
export const Package = make(<><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z" /><path d="M3 7.5l9 4.5 9-4.5M12 12v9" /></>);
export const Palette = make(<><path d="M12 3C7 3 3 7 3 12s4 9 9 9c1.6 0 2.4-1 2.4-2.2 0-1.3-.9-1.7-.9-2.8 0-1 .8-1.5 2-1.5H18a3 3 0 0 0 3-3C21 6.5 17 3 12 3z" /><Dot x={7.5} y={12} /><Dot x={10} y={7.5} /><Dot x={15} y={7.5} /></>);
export const Calculator = make(<><rect x="5" y="3" width="14" height="18" /><path d="M8 6.5h8V10H8zM8 14h2M14 14h2M8 17.5h2M14 17.5h2" /></>);
export const PackageSearch = make(<><path d="M2 6.5h11V16H2z" /><path d="M13 9.5h4.5L21 13v3h-8" /><circle cx="6.5" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>);
export const Truck = PackageSearch;
export const Phone = make(<path d="M5 3.5h4l1.8 4.5-2.4 1.5a11 11 0 0 0 6 6l1.5-2.4L20.5 15v4a1.5 1.5 0 0 1-1.5 1.5C10.7 20.5 3.5 13.3 3.5 5A1.5 1.5 0 0 1 5 3.5z" />);
export const ShoppingCart = make(<><path d="M5 8h14l-1 12.5H6z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>);
export const Menu = make(<path d="M4 7h16M4 12h16M4 17h16" />);
export const X = make(<path d="M5 5l14 14M19 5 5 19" />);
export const User = make(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5" /></>);
export const UserCircle2 = make(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3" /><path d="M6.5 18.5c1-2.5 3-3.5 5.5-3.5s4.5 1 5.5 3.5" /></>);
export const MessageSquare = make(<path d="M4 4.5h16v11H9.5L5 19.5v-4H4z" />);
export const Search = make(<><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></>);
export const Heart = make(<path d="M12 20.5s-8.5-5.2-8.5-11.2A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.5 2.5c0 6-8.5 11.2-8.5 11.2z" />);
export const Trash2 = make(<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13.5h10L18 7M10 11v6M14 11v6" />);
export const LogOut = make(<path d="M10 4H4.5v16H10M15 8l5 4-5 4M8.5 12H20" />);
export const ShieldCheck = make(<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5L16 9.5" /></>);
export const MapPin = make(<><path d="M12 21.5s7-6.3 7-11.8A7 7 0 0 0 5 9.7c0 5.5 7 11.8 7 11.8z" /><circle cx="12" cy="9.5" r="2.5" /></>);
export const Clock = make(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5.5l3.5 2" /></>);
export const Clock3 = Clock;
export const Mail = make(<><path d="M3 5.5h18v13H3z" /><path d="M3 6l9 7 9-7" /></>);
export const Lock = make(<><path d="M5 10.5h14V21H5z" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></>);
export const KeyRound = make(<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></>);

// ---- arrows and controls ----
export const ArrowRight = make(<path d="M4 12h16M14 6l6 6-6 6" />);
export const ArrowLeft = make(<path d="M20 12H4M10 6l-6 6 6 6" />);
export const ChevronUp = make(<path d="M6 15l6-6 6 6" />);
export const ChevronDown = make(<path d="M6 9l6 6 6-6" />);
export const ChevronLeft = make(<path d="M15 6l-6 6 6 6" />);
export const ChevronRight = make(<path d="M9 6l6 6-6 6" />);
export const Plus = make(<path d="M12 4v16M4 12h16" />);
export const Minus = make(<path d="M4 12h16" />);
export const Check = make(<path d="M4 12.5 9.5 18 20 6.5" />);
export const CheckCircle2 = make(<><circle cx="12" cy="12" r="9" /><path d="M7.5 12.5l3 3 6-6.5" /></>);
export const AlertCircle = make(<><circle cx="12" cy="12" r="9" /><path d="M12 7.5v6M12 16.2v1.3" /></>);
export const Info = make(<><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v1" /></>);
// The "no entry" sign shown on a colour or product that is out of stock
export const Ban = make(<><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6 18.4 18.4" /></>);
export const Loader2 = make(<path d="M12 3a9 9 0 1 0 9 9" />);

// ---- media, editing, misc ----
export const Camera = make(<><path d="M3 7.5h4l1.8-3h6.4l1.8 3h4v12.5H3z" /><circle cx="12" cy="13.5" r="3.8" /></>);
export const ImageOff = make(<><path d="M3 4.5h18v15H3z" /><path d="M3 16l5.5-5.5L13 15l3-3 5 5" /><Dot x={8} y={8.5} r={1.3} /></>);
export const Eye = make(<><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="2.8" /></>);
export const EyeOff = make(<><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="2.8" /><path d="M4 4l16 16" /></>);
export const Edit2 = make(<><path d="M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19z" /><path d="M14 6.5l3.5 3.5" /></>);
export const Send = make(<><path d="M3 12 21 4l-5 16-4-6.5z" /><path d="M12 13.5 21 4" /></>);
export const Printer = make(<><path d="M7 8V3.5h10V8" /><path d="M5 8h14v8h-3v-3H8v3H5z" /><path d="M8 13h8v7.5H8z" /></>);
export const Star = make(<path d="M12 3.5l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.9l6.1-.8z" />);
export const Bot = make(<><rect x="4" y="8" width="16" height="11" /><path d="M12 8V5M9 13.5v1.5M15 13.5v1.5M2 12v4M22 12v4" /><Dot x={12} y={4} r={1.3} /></>);

// ---- social ----
export const Instagram = make(<><rect x="4" y="4" width="16" height="16" /><circle cx="12" cy="12" r="3.8" /><Dot x={17} y={7.2} r={1} /></>);
export const Facebook = make(<path d="M13.5 21v-8h3l.5-3.5h-3.5V7.2c0-1 .5-1.7 1.8-1.7H17V2.5c-.4-.1-1.3-.2-2.4-.2-2.6 0-4.3 1.6-4.3 4.4V9.5H7.5V13h2.8v8z" />);
export const Youtube = make(<><rect x="2.5" y="5.5" width="19" height="13" /><path d="M10 9.2v5.6l5-2.8z" /></>);
export const Music2 = make(<><path d="M14 3.5v11.2a3.6 3.6 0 1 1-3.6-3.6" /><path d="M14 3.5c.4 2.6 2.1 4.2 5 4.5" /></>);
