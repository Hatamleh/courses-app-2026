/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f1ff',
          100: '#e4e6ff', 
          200: '#cdd0ff',
          300: '#a8acff',
          400: '#7c82ff',
          500: '#5D5FA3', // Main brand color
          600: '#4a4c87',
          700: '#3d3f6b',
          800: '#303255',
          900: '#252745',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          750: '#2d3748', // Custom shade
          800: '#1f2937',
          900: '#111827',
        },
        semantic: {
          success: '#10B981',
          error: '#EF4444',
          warning: '#F59E0B',
          info: '#3B82F6',
        },
      },
    },
  },
  plugins: [],
}

