import defaultTheme from 'tailwindcss/defaultTheme';

// Design system: warm paper neutrals + one muted ink-blue brand colour.
//  - No shadows (depth comes from borders and background tone).
//  - Corner radius is a deliberate scale: 2px / 4px / 6px (no pills, no bubbly shapes).
//  - Fonts: Barlow Semi Condensed (headings, signage-like) and Source Sans 3 (reading text).
// Legacy token names (accent, bg-light, border, text-primary ...) are kept so every page re-themes automatically.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    borderRadius: {
      none: '0',
      sm: '2px',
      DEFAULT: '3px',
      md: '3px',
      lg: '4px',
      xl: '6px',
      '2xl': '6px',
      '3xl': '8px',
      full: '9999px'
    },
    boxShadow: {
      none: 'none',
      sm: 'none',
      DEFAULT: 'none',
      md: 'none',
      lg: 'none',
      xl: 'none',
      '2xl': 'none',
      inner: 'none'
    },
    extend: {
      colors: {
        // Brand blue scale. `primary` = the deep navy used for the footer and dark panels.
        primary: {
          DEFAULT: '#13264A',
          light: '#1B3A6B',
          50: '#EAEFF6',
          100: '#D5DEEB',
          200: '#B5C4DB',
          500: '#3F6BB0',
          600: '#1F4B8F',
          700: '#173A72',
          900: '#13264A'
        },
        'bg-dark': '#13264A',
        secondary: '#0E1C38',
        // Paper neutrals (the site is never pure white)
        paper: '#F7F4EE',
        sand: '#EEE8DB',
        'bg-light': '#F0EBDF',
        surface: '#FCFAF6',
        'surface-alt': '#E6ECF4',
        border: '#DDD6C8',
        // Accent = the brand blue
        accent: '#1F4B8F',
        'accent-soft': '#3F6BB0',
        'accent-strong': '#1F4B8F',
        'accent-hover': '#173A72',
        // Ochre: used rarely, for small highlights only
        gold: '#8A5A14',
        'gold-dark': '#734A10',
        // Text
        'text-primary': '#1B2430',
        'text-secondary': '#434C59',
        'text-muted': '#5E6673',
        // Status
        success: '#2F7D4F',
        'success-light': '#E8F1EA',
        error: '#B3261E',
        'error-light': '#F6E7E5',
        // Warm greys replace Tailwind's cool slate everywhere
        slate: {
          50: '#F7F4EE', 100: '#EEE8DB', 200: '#DDD6C8', 300: '#CFC7B6', 400: '#6F6A5F',
          500: '#5E6673', 600: '#434C59', 700: '#2F3743', 800: '#222A35', 900: '#1B2430'
        },
        amber: {
          50: '#F3EEE2', 100: '#EAE2CF', 200: '#DCCFB0', 400: '#B7791F', 500: '#A86F1E',
          600: '#8A5A14', 700: '#734A10', 800: '#5C3C0E'
        },
        green: { 50: '#E8F1EA', 100: '#D6E7DB', 600: '#2F7D4F', 700: '#256642', 800: '#1D5035' },
        red: { 50: '#F6E7E5', 100: '#EBCFCB', 600: '#B3261E', 700: '#951F18' }
      },
      fontFamily: {
        sans: ['"Source Sans 3"', ...defaultTheme.fontFamily.sans],
        heading: ['"Barlow Semi Condensed"', '"Source Sans 3"', ...defaultTheme.fontFamily.sans],
        body: ['"Source Sans 3"', ...defaultTheme.fontFamily.sans]
      },
      keyframes: {
        skeletonPulse: { '0%, 100%': { opacity: 1 }, '50%': { opacity: 0.55 } },
        popIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideInRight: { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        modalPop: { '0%': { opacity: 0, transform: 'translateY(6px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        accordionDown: { '0%': { height: '0', opacity: 0 }, '100%': { height: 'var(--radix-accordion-content-height, auto)', opacity: 1 } }
      },
      animation: {
        'pulse-soft': 'skeletonPulse 1.6s ease-in-out infinite',
        'pop-in': 'popIn 0.18s ease-out forwards',
        'slide-in-right': 'slideInRight 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.18s ease-out forwards',
        'modal-pop': 'modalPop 0.2s ease-out forwards',
        'fade-up': 'fadeUp 0.35s ease-out forwards'
      }
    }
  },
  plugins: []
};
