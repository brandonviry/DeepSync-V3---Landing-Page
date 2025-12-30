/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Couleurs principales
        'primary-black': '#050505',
        'electric-indigo': '#4B00FF',
        'living-coral': '#FF6B4C',
        'pure-white': '#FFFFFF',

        // Couleurs secondaires
        'dark-gray': {
          DEFAULT: '#18181B',
          900: '#09090B',
          800: '#0F0F12',
        },
        'neon-purple': {
          DEFAULT: '#9333EA',
          light: '#A855F7',
          dark: '#7E22CE',
        },
        'tech-cyan': {
          DEFAULT: '#22D3EE',
          light: '#67E8F9',
          dark: '#06B6D4',
        },
        'electric-pink': {
          DEFAULT: '#EC4899',
          light: '#F472B6',
          dark: '#DB2777',
        },
        'medium-gray': {
          DEFAULT: '#71717A',
          light: '#A1A1AA',
        },
        'light-gray': {
          DEFAULT: '#3F3F46',
          border: '#27272A',
        },

        // Couleurs d'état
        'success-green': '#22C55E',
        'warning-orange': '#FB923C',
        'error-red': '#EF4444',
        'info-blue': '#3B82F6',
      },
      fontFamily: {
        heading: ['Space Mono', 'monospace'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #4B00FF 0%, #9333EA 100%)',
        'gradient-accent': 'linear-gradient(135deg, #FF6B4C 0%, #EC4899 100%)',
        'gradient-cyber': 'linear-gradient(135deg, #22D3EE 0%, #4B00FF 100%)',
        'gradient-dark': 'linear-gradient(180deg, #050505 0%, #18181B 100%)',
        'gradient-glow': 'radial-gradient(circle, rgba(75, 0, 255, 0.3) 0%, rgba(5, 5, 5, 0) 70%)',
      },
      boxShadow: {
        'glow-indigo': '0 0 20px rgba(75, 0, 255, 0.5), 0 0 40px rgba(75, 0, 255, 0.3)',
        'glow-coral': '0 0 20px rgba(255, 107, 76, 0.5), 0 0 40px rgba(255, 107, 76, 0.3)',
        'glow-cyan': '0 0 20px rgba(34, 211, 238, 0.5), 0 0 40px rgba(34, 211, 238, 0.3)',
      },
      animation: {
        'glow': 'glow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 20px rgba(75, 0, 255, 0.5))' },
          '50%': { filter: 'drop-shadow(0 0 40px rgba(75, 0, 255, 0.8))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
