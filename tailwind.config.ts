/** @type {import('tailwindcss').Config} */
import {COLORS} from "./src/constants/color.constants";

module.exports = {
    content: [
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: COLORS,
            fontFamily: {
                sans: ['var(--font-noto-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}