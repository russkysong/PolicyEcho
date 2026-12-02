import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Forensic palette */
        ink: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#8896aa',
          600: '#5e6e82',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#05080f',
        },
        vault: {
          base: '#0b0f17',
          surface: '#0c1220',
          elevated: '#111b2e',
          highlight: '#172540',
        },
        signal: {
          primary: '#38bdf8',   /* sky-400: data / links */
          secondary: '#fbbf24', /* amber-400: evidence / verified */
          success: '#34d399',   /* emerald-400: positive */
          warning: '#f59e0b',   /* amber-500: caution */
          danger: '#f87171',    /* red-400: alert */
          muted: '#64748b',     /* slate-500: disabled */
        },
        /* Category accent mapping */
        cat: {
          finance: '#34d399',
          ai: '#818cf8',
          esg: '#a3e635',
          climate: '#2dd4bf',
          'digital-id': '#c084fc',
          immigration: '#fb923c',
          tax: '#facc15',
          trade: '#60a5fa',
          health: '#f472b6',
          labor: '#fb7185',
          rights: '#e879f9',
          security: '#f87171',
          education: '#38bdf8',
          environment: '#4ade80',
          other: '#94a3b8',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        display: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '0.875rem' }],
        '3xs': ['0.55rem', { lineHeight: '0.75rem' }],
      },
      boxShadow: {
        glow: '0 0 20px rgba(56,189,248,0.08)',
        'glow-strong': '0 0 28px rgba(56,189,248,0.14)',
        panel: '0 4px 24px rgba(0,0,0,0.35)',
        'panel-lg': '0 12px 40px rgba(0,0,0,0.45)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '3xl': '1.5rem',
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.15s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'pulse-subtle': 'pulseSubtle 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'scale-in': 'scaleIn 0.18s cubic-bezier(0.23, 1, 0.32, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.65' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.97)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'grid-pattern':
          "linear-gradient(to right, rgb(30 41 59 / 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgb(30 41 59 / 0.25) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
