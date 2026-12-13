/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
    content: ['./index.html', './js/**/*.js'],
    theme: {
        extend: {
            colors: {
                // Paleta de la identidad >J_ (ver README)
                ink: {
                    950: '#070d1a',
                    900: '#0b1224',
                    800: '#111b33',
                },
                brand: {
                    blue: '#1e3a8a',
                    cyan: '#22d3ee',
                },
            },
            fontFamily: {
                sans: ['"Inter Variable"', ...defaultTheme.fontFamily.sans],
                mono: ['"JetBrains Mono Variable"', ...defaultTheme.fontFamily.mono],
            },
        },
    },
    plugins: [],
};
