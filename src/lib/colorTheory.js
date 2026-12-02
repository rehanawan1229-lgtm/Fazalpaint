// A small colour "brain": it reads the real shades we have in stock and builds room palettes that actually go together.
// Everything here is plain maths on hue / saturation / lightness (no network, no AI service).

export function hexToRgb(hex) {
  const h = String(hex || '').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  if (!Number.isFinite(n) || full.length !== 6) return { r: 200, g: 200, b: 200 };
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function toHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rr = r / 255, gg = g / 255, bb = b / 255;
  const max = Math.max(rr, gg, bb), min = Math.min(rr, gg, bb);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === rr) h = ((gg - bb) / d) % 6;
    else if (max === gg) h = (bb - rr) / d + 2;
    else h = (rr - gg) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h, s, l };
}

// Perceptual distance (CIE76 in Lab) - used to avoid picking two shades that look the same.
function toLab(hex) {
  const { r, g, b } = hexToRgb(hex);
  const lin = (c) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const R = lin(r), G = lin(g), B = lin(b);
  const x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return { L: 116 * f(y) - 16, a: 500 * (f(x) - f(y)), b: 200 * (f(y) - f(z)) };
}
export function deltaE(hexA, hexB) {
  const a = toLab(hexA), b = toLab(hexB);
  return Math.hypot(a.L - b.L, a.a - b.a, a.b - b.b);
}

const hueGap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
// distance from a hue to a [min,max] range on the colour wheel (0 when inside); min > max means the range wraps past 360
function hueOutside(h, range) {
  const [min, max] = range;
  const inside = min <= max ? h >= min && h <= max : h >= min || h <= max;
  if (inside) return 0;
  return Math.min(hueGap(h, min), hueGap(h, max));
}
const outside = (v, [min, max]) => (v < min ? min - v : v > max ? v - max : 0);

// How far a shade is from what a role wants (0 = perfect). Neutrals (low saturation) have no real hue, so they are only mildly penalised.
function rolePenalty(c, role) {
  let p = 0;
  if (role.h) p += c.s < 0.08 ? 0.35 : (hueOutside(c.h, role.h) / 90) * 1.2;
  p += (outside(c.s, role.s) / 0.5) * 1;
  p += (outside(c.l, role.l) / 0.4) * 1.3;
  return p;
}

export const THEMES = [
  {
    id: 'bedroom', name: 'Bedroom', tip: 'Calm, soft colours help you relax. A slightly deeper feature wall adds depth.',
    roles: [
      { role: 'Walls', h: [170, 260], s: [0.08, 0.5], l: [0.72, 0.92] },
      { role: 'Feature wall', h: [170, 270], s: [0.15, 0.6], l: [0.38, 0.62] },
      { role: 'Ceiling & trim', h: null, s: [0, 0.15], l: [0.9, 1] },
      { role: 'Soft accent', h: [20, 60], s: [0.15, 0.6], l: [0.6, 0.85] }
    ]
  },
  {
    id: 'living', name: 'Living room', tip: 'Warm neutrals suit most furniture; one deeper wall makes the room feel finished.',
    roles: [
      { role: 'Walls', h: [25, 55], s: [0.1, 0.5], l: [0.74, 0.93] },
      { role: 'Feature wall', h: [10, 40], s: [0.2, 0.6], l: [0.28, 0.5] },
      { role: 'Ceiling & trim', h: null, s: [0, 0.2], l: [0.9, 1] },
      { role: 'Accent', h: [90, 200], s: [0.15, 0.5], l: [0.35, 0.6] }
    ]
  },
  {
    id: 'kids', name: 'Kids room', tip: 'Light, cheerful colours with one brighter wall. Use a washable finish.',
    roles: [
      { role: 'Walls', h: null, s: [0.35, 0.95], l: [0.78, 0.93] },
      { role: 'Bright wall', h: null, s: [0.5, 1], l: [0.5, 0.72] },
      { role: 'Ceiling & trim', h: null, s: [0, 0.15], l: [0.9, 1] },
      { role: 'Accent', h: [190, 260], s: [0.4, 0.9], l: [0.65, 0.85] }
    ]
  },
  {
    id: 'kitchen', name: 'Kitchen', tip: 'Light, fresh shades look clean. Choose a finish that wipes easily.',
    roles: [
      { role: 'Walls', h: [40, 170], s: [0, 0.55], l: [0.86, 0.97] },
      { role: 'Feature wall', h: [90, 170], s: [0.2, 0.6], l: [0.4, 0.65] },
      { role: 'Ceiling & trim', h: null, s: [0, 0.12], l: [0.92, 1] },
      { role: 'Warm accent', h: [10, 45], s: [0.4, 0.9], l: [0.5, 0.75] }
    ]
  },
  {
    id: 'bathroom', name: 'Bathroom', tip: 'Light cool colours feel fresh. Keep the room ventilated and use moisture-resistant paint.',
    roles: [
      { role: 'Walls', h: [165, 215], s: [0.1, 0.5], l: [0.8, 0.94] },
      { role: 'Feature wall', h: [175, 220], s: [0.25, 0.7], l: [0.35, 0.6] },
      { role: 'Ceiling & trim', h: null, s: [0, 0.12], l: [0.92, 1] },
      { role: 'Soft accent', h: [30, 60], s: [0.2, 0.6], l: [0.7, 0.88] }
    ]
  },
  {
    id: 'outside', name: 'Outside walls', tip: 'Light and mid tones stay cooler in the sun. Use exterior paint.',
    roles: [
      { role: 'Walls', h: [28, 55], s: [0.1, 0.5], l: [0.66, 0.88] },
      { role: 'Plinth / feature', h: [5, 35], s: [0.25, 0.65], l: [0.3, 0.52] },
      { role: 'Trim', h: null, s: [0, 0.15], l: [0.8, 0.95] },
      { role: 'Gate / door', h: [90, 170], s: [0.15, 0.5], l: [0.3, 0.55] }
    ]
  }
];

// How two colours relate on the colour wheel, in plain words.
export function harmonyOf(a, b) {
  if (a.s < 0.12 || b.s < 0.12) return { id: 'tonal', label: 'Tonal', text: 'Soft and restful: one calm colour family.' };
  const gap = hueGap(a.h, b.h);
  if (gap <= 22) return { id: 'tonal', label: 'Tonal', text: 'Soft and restful: shades of one colour family.' };
  if (gap <= 50) return { id: 'analogous', label: 'Analogous', text: 'Neighbouring colours that are easy on the eye.' };
  if (gap >= 150) return { id: 'complementary', label: 'Complementary', text: 'Opposite colours that make each other stand out.' };
  return { id: 'contrast', label: 'Contrast', text: 'Two distinct colours with a clear difference.' };
}

// Builds one palette for a theme from the shades in stock. shades: [{ key, name, code, hex }]
export function buildPalette(theme, shades) {
  const pool = shades.map((s) => ({ ...s, hsl: toHsl(s.hex) }));
  const chosen = [];
  let anchor = null;
  for (const role of theme.roles) {
    let best = null;
    for (const cand of pool) {
      if (chosen.some((c) => deltaE(c.shade.hex, cand.hex) < 7)) continue; // two shades that look the same add nothing
      let penalty = rolePenalty(cand.hsl, role);
      if (anchor) {
        const gap = hueGap(anchor.hsl.h, cand.hsl.h);
        const both = anchor.hsl.s > 0.12 && cand.hsl.s > 0.12;
        if (both && gap <= 40) penalty -= 0.3; // neighbours go together
        if (both && gap >= 150 && role.role !== 'Ceiling & trim' && role.role !== 'Trim') penalty -= 0.25; // opposites for accents
        if (role.role.toLowerCase().includes('feature') || role.role === 'Bright wall') {
          if (Math.abs(anchor.hsl.l - cand.hsl.l) < 0.18) penalty += 0.5; // a feature wall needs to look different from the walls
        }
        if ((role.role === 'Ceiling & trim' || role.role === 'Trim') && cand.hsl.l < anchor.hsl.l + 0.03) continue; // trim must be lighter than the walls
      }
      if (!best || penalty < best.penalty) best = { cand, penalty };
    }
    if (best && best.penalty <= 1.5) {
      chosen.push({ role: role.role, shade: best.cand, penalty: best.penalty });
      if (!anchor) anchor = best.cand;
    }
  }
  if (chosen.length < 3 || !anchor) return null;
  const second = chosen.find((c) => c.role.toLowerCase().includes('feature') || c.role === 'Bright wall') || chosen[1];
  return { theme, items: chosen, harmony: harmonyOf(anchor.hsl, second.shade.hsl), quality: chosen.reduce((sum, c) => sum + (1.5 - c.penalty), 0) / chosen.length };
}

// "Start from a colour": suggests matching shades for one the customer already likes.
export function companionsFor(base, shades) {
  const baseHsl = toHsl(base.hex);
  const pool = shades.filter((s) => s.key !== base.key).map((s) => ({ ...s, hsl: toHsl(s.hex) }));
  const picks = [];
  const take = (label, why, scoreFn) => {
    let best = null;
    for (const cand of pool) {
      if (deltaE(base.hex, cand.hex) < 7 || picks.some((p) => deltaE(p.shade.hex, cand.hex) < 7)) continue;
      const score = scoreFn(cand.hsl);
      if (!best || score < best.score) best = { cand, score };
    }
    if (best && best.score < 1.6) picks.push({ label, why, shade: best.cand });
  };
  const neutralBase = baseHsl.s < 0.12;
  take('Ceiling & trim', 'A near-white that sits quietly next to it.', (c) => (c.s <= 0.15 ? 0 : 1) + Math.max(0, 0.92 - c.l) * 4 + (neutralBase ? 0 : hueGap(c.h, baseHsl.h) / 360));
  take('Matching colour', 'A neighbour on the colour wheel, similar in lightness.', (c) => hueGap(c.h, baseHsl.h + 35) / 90 * 0.6 + Math.abs(c.l - baseHsl.l) * 1.5 + (c.s < 0.12 ? 1 : 0));
  const darkBase = baseHsl.l < 0.4;
  take(darkBase ? 'Lighter tone' : 'Deeper tone', darkBase ? 'The same family, lighter, for the other walls.' : 'The same family, darker, for a feature wall.', (c) => hueGap(c.h, baseHsl.h) / 60 + Math.abs(c.l - (darkBase ? Math.min(0.8, baseHsl.l + 0.35) : Math.max(0.25, baseHsl.l - 0.35))) * 2.5 + (c.s < 0.1 && !neutralBase ? 0.8 : 0));
  take('Contrast', 'The opposite side of the wheel for a lively accent.', (c) => hueGap(c.h, baseHsl.h + 180) / 90 + (c.s < 0.2 ? 0.8 : 0) + Math.abs(c.l - 0.55) * 0.8);
  return picks;
}
