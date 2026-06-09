export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0f172a',
        card: '#1e293b',
        accent: '#10b981', // Verde trading
        danger: '#ef4444', // Rojo trading
      }
    },
  },
  plugins: [],
}