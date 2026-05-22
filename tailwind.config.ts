import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // ── Palette ─────────────────────────────────────────────────────────
      colors: {
        canvas:        '#0A0E14',
        surface:       '#111827',
        overlay:       '#1E293B',
        accent:        '#38BDF8',
        muted:         '#94A3B8',
        danger:        '#F43F5E',
        warning:       '#F59E0B',
        success:       '#34D399',
        'text-primary': '#F1F5F9',
      },

      // ── Typography ───────────────────────────────────────────────────────
      fontFamily: {
        sans: ['"Syne Variable"', 'Syne', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs:   ['11px', { lineHeight: '1.5' }],
        sm:   ['13px', { lineHeight: '1.5' }],
        base: ['15px', { lineHeight: '1.6' }],
        lg:   ['18px', { lineHeight: '1.4' }],
        '2xl': ['24px', { lineHeight: '1.2' }],
        '4xl': ['36px', { lineHeight: '1' }],
      },

      // ── Border radius ────────────────────────────────────────────────────
      borderRadius: {
        node: '16px',
      },

      // ── Node elevation shadows ───────────────────────────────────────────
      boxShadow: {
        node:          '0 0 0 1px #1E293B, 0 4px 24px rgba(0,0,0,0.4)',
        'node-hover':  '0 0 0 1px rgba(56,189,248,0.4), 0 4px 24px rgba(0,0,0,0.4)',
        'node-selected': '0 0 0 2px #38BDF8',
      },

      // ── Animation durations (only what we actually use) ──────────────────
      transitionDuration: {
        '120': '120ms',  // selection ring fade-in
        '600': '600ms',  // metric count-up
      },

      // ── Keyframes ────────────────────────────────────────────────────────
      keyframes: {
        'edge-flow': {
          '0%':   { strokeDashoffset: '18' },
          '100%': { strokeDashoffset: '0' },
        },
        'alert-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%':      { opacity: '1' },
        },
        'error-shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-4px)' },
          '40%, 80%': { transform: 'translateX(4px)' },
        },
        'toast-in': {
          '0%':   { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',   opacity: '1' },
        },
        'ring-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },

      // ── Named animations (duration/easing baked in per brief §5) ─────────
      animation: {
        'edge-flow':    'edge-flow 1.5s linear infinite',
        'alert-pulse':  'alert-pulse 2s ease-in-out infinite',
        'error-shake':  'error-shake 400ms ease-in-out',
        'toast-in':     'toast-in 200ms ease-out',
        'ring-in':      'ring-in 120ms ease-out',
      },
    },
  },
} satisfies Config
