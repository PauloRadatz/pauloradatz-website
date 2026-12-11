// Design System 3.0 — Poli-USP Edition (Tailwind CDN configuration)
// Load after https://cdn.tailwindcss.com on any page using the Poli-USP design system.
window.tailwind = window.tailwind || {};
window.tailwind.config = {
    theme: {
        extend: {
            colors: {
                'poli-base': '#EEF0F8',
                poli: {
                    50: '#F6F7FC',
                    100: '#E5E9F6',
                    200: '#CFD6EE',
                    300: '#AEBAE0',
                    400: '#626EA8',
                    500: '#465094',
                    600: '#303880',
                    700: '#202294',
                    800: '#181687',
                    900: '#12107E', // Official Poli-USP Blue
                    950: '#0B0954',
                },
                'poli-yellow': '#FCF101', // Official Poli-USP Yellow
                'poli-yellow-soft': '#FEF78B',
                'poli-yellow-dark': '#D8CE00',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
                display: ['Space Grotesk', 'Inter', 'sans-serif'],
            },
            letterSpacing: {
                'super-wide': '0.18em',
            },
            animation: {
                'spin-slow': 'spin 3s linear infinite',
                'shimmer': 'shimmer 1.5s infinite',
                'marquee': 'marquee 30s linear infinite',
            },
            keyframes: {
                shimmer: {
                    from: { transform: 'translateX(-100%) skewX(-15deg)' },
                    to: { transform: 'translateX(200%) skewX(-15deg)' },
                },
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
            },
        },
    },
    plugins: [
        function ({ addUtilities }) {
            const rotateUtilities = {};
            const rotateValues = [0, 5, 10, 12, 15, 20, 30, 45, 75];
            rotateValues.forEach((value) => {
                rotateUtilities[`.rotate-x-${value}`] = { transform: `rotateX(${value}deg)` };
                rotateUtilities[`.-rotate-x-${value}`] = { transform: `rotateX(-${value}deg)` };
                rotateUtilities[`.rotate-y-${value}`] = { transform: `rotateY(${value}deg)` };
                rotateUtilities[`.-rotate-y-${value}`] = { transform: `rotateY(-${value}deg)` };
            });
            addUtilities({
                ...rotateUtilities,
                '.perspective-1000': { perspective: '1000px' },
                '.preserve-3d': { 'transform-style': 'preserve-3d' },
                '.transform-style-preserve-3d': { 'transform-style': 'preserve-3d' },
                '.backface-hidden': { 'backface-visibility': 'hidden' },
                '.-translate-z-10': { transform: 'translateZ(-2.5rem)' },
            });
        },
    ],
};
