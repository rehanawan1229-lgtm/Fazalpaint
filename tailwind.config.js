import defaultTheme from 'tailwindcss/defaultTheme';

// Blue theme. Legacy token names (accent, bg-light, border, text-primary ...) are kept so every page
// re-themes automatically; their VALUES are now the blue / slate palette.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary blue scale (50-900). `primary` itself = the dark navy used for footer / dark surfaces.
        primary: {
          DEFAULT: '#0F2A5C',
          light: '#1E3A8A',
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          900: '#0F2A5C'
        },
        'bg-dark': '#0F2A5C',
        secondary: '#0B1F45',
        // Neutrals
        'bg-light': '#F8FAFC',
        surface: '#FFFFFF',
        'surface-alt': '#EFF6FF',
        border: '#E2E8F0',
        // Accent = the main blue (buttons, links, active states)
        accent: '#2563EB',
        'accent-soft': '#3B82F6',
        'accent-strong': '#2563EB',
        'accent-hover': '#1D4ED8',
        // Amber: tiny use only (badges / sale tag)
        gold: '#F59E0B',
        'gold-dark': '#D97706',
        // Text
        'text-primary': '#0F172A',
        'text-secondary': '#475569',
        'text-muted': '#64748B',
        // Status
        success: '#16A34A',
        'success-light': '#F0FDF4',
        error: '#DC2626',
        'error-light': '#FEF2F2'
      },
      // One font family across the whole site.
      fontFamily: {
        heading: ['Inter', ...defaultTheme.fontFamily.sans],
        body: ['Inter', ...defaultTheme.fontFamily.sans]
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.08)',
        lift: '0 4px 14px rgba(15, 23, 42, 0.10)',
        glow: '0 0 0 3px rgba(59, 130, 246, 0.25)'
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 }
        },
        popIn: {
          '0%': { transform: 'scale(0.9)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 }
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' }
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        modalPop: {
          '0%': { transform: 'scale(0.98)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 }
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        accordionDown: {
          '0%': { height: '0', opacity: 0 },
          '100%': { height: 'var(--radix-accordion-content-height, auto)', opacity: 1 }
        }
      },
      animation: {
        'pulse-soft': 'pulseSoft 1.6s ease-in-out infinite',
        'pop-in': 'popIn 0.2s ease-out forwards',
        'slide-in-right': 'slideInRight 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.18s ease-out forwards',
        'modal-pop': 'modalPop 0.2s ease-out forwards',
        'fade-up': 'fadeUp 0.4s ease-out forwards'
      }
    }
  },
  plugins: []
};
