import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        tea: {
          forest: '#14532D',    // Primary Deep Forest Green
          leaf: '#22C55E',      // Secondary Fresh Leaf Green
          gold: '#FBBF24',      // Accent Golden Honey
          goldDark: '#D97706',
          goldLight: '#FEF08A',
          cream: '#FFFDF7',     // Background Soft Cream
          charcoal: '#1F2937',  // Text Dark Charcoal
          dark: '#0F331E',
          sage: '#4D7C5D',
          mint: '#DCFCE7',      // Soft Mint
          card: '#FFFFFF',
          emerald: '#10B981',
          danger: '#EF4444',
          amber: '#F59E0B',
        },
        dark: {
          bg: '#0F172A',        // Slate-900 Dark Mode Background
          card: '#1E293B',      // Slate-800 Dark Mode Cards
          border: '#334155',    // Slate-700 Dark Mode Borders
          text: '#F8FAFC',      // Slate-50 Dark Mode Text
          muted: '#94A3B8',     // Slate-400 Dark Mode Muted Text
          hover: '#283548',
        },
      },
      fontFamily: {
        serif: ['Outfit', 'Poppins', 'Georgia', 'serif'],
        sans: [
          'Poppins',
          'Inter',
          'Outfit',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        luxury: '0 12px 35px -8px rgba(20, 83, 45, 0.16)',
        'luxury-dark': '0 12px 35px -8px rgba(0, 0, 0, 0.5)',
        gold: '0 4px 20px -2px rgba(251, 191, 36, 0.35)',
        card: '0 4px 20px rgba(0, 0, 0, 0.05)',
        'card-dark': '0 4px 20px rgba(0, 0, 0, 0.3)',
        'glow-green': '0 0 20px rgba(16, 185, 129, 0.35)',
        'glow-gold': '0 0 20px rgba(245, 158, 11, 0.35)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 2.5s infinite',
        float: 'float 3s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
