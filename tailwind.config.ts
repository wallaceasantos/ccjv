import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
	darkMode: ["class"],
	future: {
		hoverOnlyWhenSupported: true,
	},
	content: [
		"./src/app/**/*.{ts,tsx}",
		"./src/components/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: {
				"2xl": "1400px",
			},
		},
		extend: {
			fontFamily: {
				display: ["var(--font-fraunces)", "Georgia", "serif"],
				heading: ["var(--font-fraunces)", "Georgia", "serif"],
				body: ["var(--font-inter)", "system-ui", "sans-serif"],
				sans: ["var(--font-inter)", "system-ui", "sans-serif"],
			},
			colors: {
				/* Tokens shadcn/ui */
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				primary: {
					DEFAULT: "hsl(var(--primary))",
					foreground: "hsl(var(--primary-foreground))",
				},
				secondary: {
					DEFAULT: "hsl(var(--secondary))",
					foreground: "hsl(var(--secondary-foreground))",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive))",
					foreground: "hsl(var(--destructive-foreground))",
				},
				muted: {
					DEFAULT: "hsl(var(--muted))",
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "hsl(var(--accent))",
					foreground: "hsl(var(--accent-foreground))",
				},
				popover: {
					DEFAULT: "hsl(var(--popover))",
					foreground: "hsl(var(--popover-foreground))",
				},
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},

				/* Nova paleta editorial */
				ink: {
					DEFAULT: "#0B1A26",
					soft: "#112A3A",
				},
				ivory: "#F5F0E7",
				sand: "#E4D9C6",
				brass: {
					DEFAULT: "#C9A25E",
					light: "#E3C58F",
				},
				bronze: "#7D5F2D",
				river: {
					DEFAULT: "#2E6F8E",
					light: "#A8C4D4",
				},
				live: "#E26D5C",

				/* Aliases legados (usados pelas páginas ainda em migração) */
				"heavenly-blue": "hsl(var(--heavenly-blue))",
				"heavenly-blue-light": "hsl(var(--heavenly-blue-light))",
				"golden-light": "hsl(var(--golden-light))",
				"golden-accent": "hsl(var(--golden-accent))",
				serenity: "hsl(var(--serenity))",
				"divine-shadow": "hsl(var(--divine-shadow))",
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
			keyframes: {
				"accordion-down": {
					from: { height: "0" },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: "0" },
				},
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
			},
		},
	},
	plugins: [tailwindcssAnimate],
} satisfies Config;
