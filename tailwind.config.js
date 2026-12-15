/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '320px',
      sm: '640px',
      md: '768px',   // Tablet
      lg: '1024px',  // Laptop
      xl: '1280px',
      '2xl': '1440px', // Desktop
    },
    extend: {
      colors: {
        zentro: {
          bg: '#E8A044',        // Main page background
          cream: '#F3EFE6',     // Warm cream secondary surface
          ivory: '#FBF8F1',     // Elevated card / light surface
          dark: '#16261B',      // Navbar & dark editorial sections
          forest: '#173D32',    // Secondary forest green
          accent: '#EF9A44',    // Primary CTA button & warm orange highlight
          accentHover: '#E0872F',
          charcoal: '#292B27',  // Primary body text
          muted: '#5D6059',     // Secondary muted text
          beige: '#E9D5B8',     // Soft beige surface / borders
          border: '#DDD5C5',    // Subtle divider border
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(22, 38, 27, 0.05)',
        cardHover: '0 14px 32px rgba(22, 38, 27, 0.10)',
        navbar: '0 4px 20px rgba(22, 38, 27, 0.14)',
      },
      spacing: {
        section: '5.5rem',
        'section-sm': '3.5rem',
      },
      maxWidth: {
        container: '1360px',
      },
    },
  },
  plugins: [],
};
