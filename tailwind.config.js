/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      colors: {
        'primary': '#6366F1', // Indigo vibrante para acentos
        'success': '#10B981', // Verde esmeralda para estados de éxito
        'slate': {
          900: '#0F172A', // Fondo principal
          800: '#1E293B', // Color de tarjetas
          700: '#334155', // Bordes
          400: '#94A3B8', // Texto secundario
          200: '#E2E8F0', // Texto principal
        },
      }
    },
  },
  plugins: [],
}