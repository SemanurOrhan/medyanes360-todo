/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        secondary: "#4F46E5",
        accent: "#EC4899",
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
        background: "#F8FAFC",
        surface: "#FFFFFF",
        'surface-secondary': "#F1F5F9",
        text: {
          primary: "#1E293B",
          secondary: "#64748B",
          muted: "#94A3B8"
        },
        border: "#E2E8F0",
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.05)',
        'card': '0 4px 12px rgba(0, 0, 0, 0.03)',
        'elevated': '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
        'button': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.06)'
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding'
      },
      animation: {
        'bounce-subtle': 'bounce-subtle 2s infinite'
      },
      keyframes: {
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(-3%)' },
          '50%': { transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
};
