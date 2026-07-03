/** @type {import('tailwindcss').Config} */
module.exports = {
  prefix: 'mf7-',
  content: [
    './projects/servicespayment/src/**/*.{html,ts, scss}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'font-family-01': ['Lato', 'sans-serif'],
      },
      colors: {
        'interaction-light05': '#F4EFEF',
        'interaction-light04': '#E9DFED',
        'interaction-light03': '#D3BDFB',
        'interaction-light02': '#BE9CF9',
        'interaction-light': '#A87BF7',
        'interaction-medium': '#925AF5',
        'interaction-dark': '#7848CB',
        'interaction-dark02': '#5E37A2',
        'interaction-dark03': '#432578',
        'interaction-dark04': '#1C212D',

        'brand-light05': '#E9F6FF',
        'brand-light04': '#D2EDFF',
        'brand-light03': '#A6DBFF',
        'brand-light02': '#79CAFF',
        'brand-light': '#4DB8FF',
        'brand-medium': '#20A6FF',
        'brand-dark': '#1A85CC',
        'brand-dark02': '#136499',
        'brand-dark03': '#0D4266',
        'brand-dark04': '#062133',

        'neutral-light06': '#FFFFFF',
        'neutral-light05': '#EDEFF2',
        'neutral-light04': '#D7DCE3',
        'neutral-light03': '#C7CBD6',
        'neutral-light02': '#A9B0C1',
        'neutral-light': '#8C95AB',
        'neutral-medium': '#737B91',
        'neutral-dark': '#5C6375',
        'neutral-dark02': '#464B59',
        'neutral-dark03': '#2D323E',
        'neutral-dark04': '#141925',
        'neutral-dark05': '#101010',

        'light-medium': '#FFFFFF80',
        'light-dark02': '#2B303B',
      },
      spacing: {
        'spacing-none': '0px',
        'spacing-2xs': '4px',
        'spacing-xs': '8px',
        'spacing-sm': '12px',
        'spacing-md': '16px',
        'spacing-lg': '24px',
        'spacing-xl': '32px',
        'spacing-2xl': '40px',
        'spacing-3xl': '48px',
        'spacing-4xl': '56px',
        'spacing-5xl': '64px',
        'spacing-6xl': '72px',
        'spacing-7xl': '80px',
        'spacing-8xl': '88px',
        'spacing-9xl': '96px',
      },
      borderRadius: {
        'none': '0px',
        'xs': '8px',
        'sm': '12px',
        'md': '16px',
        'lg': '20px',
        'xl': '24px',
        '2xl': '32px',
        '3xl': '40px',
        '4xl': '48px',
        'circle': '120px',
      },
      fontSize: {
        '4xs': ['12px', '0.75rem'],
        '3xs': ['14px', '0.875rem'],
        '2xs': ['16px', '1rem'],
        'xs': ['18px', '1.125rem'],
        'sm': ['20px', '1.25rem'],
        'md': ['24px', '1.5rem'],
        'lg': ['28px', '1.75rem'],
        'xl': ['32px', '2rem'],
        '2xl': ['40px', '2.5rem'],
        '3xl': ['48px', '3rem'],
        '4xl': ['56px', '3.5rem'],
        '5xl': ['64px', '4rem'],
      },
      fontWeight: {
        'extrabold': '800',
        'bold': '700',
        'semibold': '600',
        'medium': '500',
        'regular': '400',
        'light': '300',
      },
      lineHeight: {
        'nano': '1',
        'fair': '1.25',
        'wide': '1.5',
      },
      zIndex: {
        '-1': '-1',
        '-2': '-2',
      },
    },
  },
  plugins: [
    function({ addUtilities, theme }) {
      const newUtilities = {
        '.font-hero-xl-extrabold': {
          'font-family': theme('fontFamily.font-family-01'),
          'font-size': theme('fontSize.5xl'),
          'font-weight': theme('fontWeight.font-weight-extrabold'),
          'line-height': theme('lineHeight.line-height-nano'),
        },
        '.font-hero-xl-light': {
          'font-family': theme('fontFamily.font-family-01'),
          'font-size': theme('fontSize.5xl')[0],
          'font-weight': theme('fontWeight.font-weight-light'),
          'line-height': theme('lineHeight.line-height-nano'),
        },
      }

      addUtilities(newUtilities, ['responsive', 'hover'])

      const scrollbarUtilities = {
        '.no-scrollbar::-webkit-scrollbar': {
          display: "none",
        },
        '.no-scrollbar': {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
        },
      };

      addUtilities(scrollbarUtilities);
    }
  ],
}


