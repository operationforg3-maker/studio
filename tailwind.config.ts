import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Poppins', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        'off-canvas': {
          background: '#2d4962',
          foreground: '#ffffff',
          accent: '#f5cb5c',
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'float-1': {
            '0%': { transform: 'translate(0, 0) rotate(0deg) scale(1)', borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
            '25%': { transform: 'translate(30px, -40px) rotate(60deg) scale(1.1)', borderRadius: '40% 60% 50% 50% / 50% 50% 60% 50%' },
            '50%': { transform: 'translate(-40px, 30px) rotate(120deg) scale(0.9)', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' },
            '75%': { transform: 'translate(20px, 50px) rotate(180deg) scale(1.05)', borderRadius: '80% 20% 40% 60% / 60% 40% 30% 70%' },
            '100%': { transform: 'translate(0, 0) rotate(360deg) scale(1)', borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        },
        'float-2': {
            '0%': { transform: 'translateY(0) rotate(0deg) scale(1)', borderRadius: '50% 50% 30% 70% / 70% 30% 70% 30% ' },
            '50%': { transform: 'translateY(-40px) rotate(-180deg) scale(1.2)', borderRadius: '70% 30% 50% 50% / 50% 70% 30% 50%' },
            '100%': { transform: 'translateY(0) rotate(-360deg) scale(1)', borderRadius: '50% 50% 30% 70% / 70% 30% 70% 30%' },
        },
        'float-3': {
            '0%': { transform: 'translate(0, 0) scale(1) rotate(0deg)', borderRadius: '70% 30% 50% 50% / 50% 70% 30% 50%' },
            '50%': { transform: 'translate(35px, -35px) scale(1.3)', borderRadius: '40% 60% 60% 40% / 70% 50% 50% 30%' },
            '100%': { transform: 'translate(0, 0) scale(1) rotate(360deg)', borderRadius: '70% 30% 50% 50% / 50% 70% 30% 50%' },
        },
        'float-4': {
            '0%': { transform: 'translateX(0) rotate(0deg) scale(1)', borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
            '50%': { transform: 'translateX(-50px) rotate(-180deg) scale(0.8)', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' },
            '100%': { transform: 'translateX(0) rotate(-360deg) scale(1)', borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'spin-slow': 'spin-slow 25s linear infinite',
        'float-1': 'float-1 15s ease-in-out infinite',
        'float-2': 'float-2 18s ease-in-out infinite',
        'float-3': 'float-3 22s ease-in-out infinite',
        'float-4': 'float-4 12s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
