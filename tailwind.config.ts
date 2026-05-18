/** @type {import('tailwindcss').Config} */
import { COLORS } from './src/constants/color.constants'

module.exports = {
	content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
	theme: {
		extend: {
			colors: COLORS,
			padding: {
				layout: '1.2rem',
			},
			transitionDuration: {
				DEFAULT: '333ms',
			},
			transitionTimingFunction: {
				DEFAULT: 'ease-in-out',
			},
			fontFamily: {
				sans: ['var(--font-noto-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
			},
		},
	},
	plugins: [],
}
