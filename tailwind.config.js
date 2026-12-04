/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,njk,md,liquid}"],
  theme: {
    extend: {
      colors: {
        base: '#fbfbfa',
        surface: '#f3f3f1',
        text: '#171717',
        accent: {
          50: '#fafafa',
          100: '#ededeb',
          200: '#d4d4d2',
          300: '#a3a3a0',
          400: '#737370',
          500: '#525250',
          600: '#262626',
          700: '#1c1c1c',
          800: '#111111',
          900: '#0a0a0a',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Charter', 'Georgia', 'serif'],
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.text'),
            fontFamily: theme('fontFamily.serif').join(', '),
            lineHeight: '1.74',
            a: {
              color: theme('colors.text'),
              textDecoration: 'underline',
              textDecorationColor: '#c8c8c5',
              textUnderlineOffset: '3px',
              textDecorationThickness: '1px',
              transition: 'color 150ms ease, text-decoration-color 150ms ease',
              '&:hover': {
                color: '#000000',
                textDecorationColor: '#171717',
              },
            },
            h1: {
              fontFamily: theme('fontFamily.serif').join(', '),
              fontSize: '2rem',
              lineHeight: '1.22',
              letterSpacing: '-0.02em',
              fontWeight: '600',
              color: theme('colors.text'),
            },
            h2: {
              fontFamily: theme('fontFamily.serif').join(', '),
              fontSize: '1.45rem',
              lineHeight: '1.35',
              letterSpacing: '-0.015em',
              fontWeight: '600',
              marginTop: '2rem',
              marginBottom: '0.65rem',
              color: theme('colors.text'),
            },
            h3: {
              fontFamily: theme('fontFamily.serif').join(', '),
              fontSize: '1.2rem',
              lineHeight: '1.4',
              fontWeight: '600',
              color: theme('colors.text'),
            },
            h4: {
              fontFamily: theme('fontFamily.serif').join(', '),
              fontSize: '1.125rem',
              lineHeight: '1.4',
              fontWeight: '600',
              marginTop: '1.75rem',
              marginBottom: '0.5rem',
              color: theme('colors.text'),
            },
            blockquote: {
              borderLeftColor: '#d4d4d2',
              color: '#525252',
              fontStyle: 'italic',
            },
            strong: {
              color: theme('colors.text'),
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
