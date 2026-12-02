/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      screens: {
        navSm: '600px',
        navMd: '900px',
        mobile: { max: '760px' },
      },
    },
  },
};
