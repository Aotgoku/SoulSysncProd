/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Violet Emotional AI Primary System
        violet: {
          primary: 'rgb(var(--color-primary) / <alpha-value>)',
          light: 'rgb(var(--color-primary-light) / <alpha-value>)',
          dark: 'rgb(var(--color-primary-dark) / <alpha-value>)',
        },
        
        // Background System
        deep: 'rgb(var(--color-bg-deep) / <alpha-value>)',
        surface: 'rgb(var(--color-bg-surface) / <alpha-value>)',
        elevated: 'rgb(var(--color-bg-elevated) / <alpha-value>)',
        
        // Semantic System
        success: 'rgb(var(--color-success) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
        warning: 'rgb(var(--color-warning) / <alpha-value>)',
        info: 'rgb(var(--color-info) / <alpha-value>)',
      },
      
      backgroundColor: {
        'glass-soft': 'var(--glass-soft)',
        'glass-medium': 'var(--glass-medium)',
        'glass-strong': 'var(--glass-strong)',
      },
      
      boxShadow: {
        'glow': 'var(--shadow-glow)',
        'glow-strong': '0 0 60px var(--glow-primary-strong)',
        'soft': 'var(--shadow-soft)',
        'medium': 'var(--shadow-medium)',
        'strong': 'var(--shadow-strong)',
      },
      
      borderRadius: {
        'xl': 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        '3xl': '3rem',
      },
      
      maxWidth: {
        'container': 'var(--container-max)',
        'content': 'var(--content-max)',
      },
      
      height: {
        'nav': 'var(--nav-height)',
        'mobile-nav': 'var(--mobile-nav-height)',
      },
      
      animation: {
        'in': 'fadeIn 0.3s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'ambient-drift-1': 'ambientDrift1 40s ease-in-out infinite',
        'ambient-drift-2': 'ambientDrift2 50s ease-in-out infinite',
        'ambient-drift-3': 'ambientDrift3 60s ease-in-out infinite',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        ambientDrift1: {
          '0%, 100%': { 
            transform: 'translate(-20%, -20%) scale(1)',
            opacity: '1'
          },
          '33%': { 
            transform: 'translate(-18%, -22%) scale(1.05)',
            opacity: '0.8'
          },
          '66%': { 
            transform: 'translate(-22%, -18%) scale(0.95)',
            opacity: '0.9'
          },
        },
        ambientDrift2: {
          '0%, 100%': { 
            transform: 'translate(20%, 20%) scale(1)',
            opacity: '1'
          },
          '33%': { 
            transform: 'translate(22%, 18%) scale(1.08)',
            opacity: '0.85'
          },
          '66%': { 
            transform: 'translate(18%, 22%) scale(0.92)',
            opacity: '0.95'
          },
        },
        ambientDrift3: {
          '0%, 100%': { 
            transform: 'translate(-50%, -50%) scale(1) rotate(0deg)',
            opacity: '1'
          },
          '50%': { 
            transform: 'translate(-48%, -52%) scale(1.1) rotate(2deg)',
            opacity: '0.8'
          },
        },
      },
    },
  },
  plugins: [],
}

