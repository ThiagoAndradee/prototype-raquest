import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        primary: {
          50: "hsl(var(--primary-50))",
          100: "hsl(var(--primary-100))",
          200: "hsl(var(--primary-200))",
          300: "hsl(var(--primary-300))",
          400: "hsl(var(--primary-400))",
          500: "hsl(var(--primary-500))",
          600: "hsl(var(--primary-600))",
          700: "hsl(var(--primary-700))",
          800: "hsl(var(--primary-800))",
          900: "hsl(var(--primary-900))",
          DEFAULT: "hsl(var(--primary-500))",
          foreground: "hsl(var(--font-light))",
        },
        secondary: {
          50: "hsl(var(--secondary-50))",
          100: "hsl(var(--secondary-100))",
          200: "hsl(var(--secondary-200))",
          300: "hsl(var(--secondary-300))",
          400: "hsl(var(--secondary-400))",
          500: "hsl(var(--secondary-500))",
          600: "hsl(var(--secondary-600))",
          700: "hsl(var(--secondary-700))",
          800: "hsl(var(--secondary-800))",
          900: "hsl(var(--secondary-900))",
          DEFAULT: "hsl(var(--secondary-500))",
          foreground: "hsl(var(--font-primary))",
        },
        accent: {
          50: "hsl(var(--accent-50))",
          100: "hsl(var(--accent-100))",
          200: "hsl(var(--accent-200))",
          300: "hsl(var(--accent-300))",
          400: "hsl(var(--accent-400))",
          500: "hsl(var(--accent-500))",
          600: "hsl(var(--accent-600))",
          700: "hsl(var(--accent-700))",
          800: "hsl(var(--accent-800))",
          900: "hsl(var(--accent-900))",
          DEFAULT: "hsl(var(--accent-500))",
          foreground: "hsl(var(--font-primary))",
        },

        // Background Colors
        "background-primary": "hsl(var(--background-primary))",
        "background-primary-hover": "hsl(var(--background-primary-hover))",
        "background-primary-active": "hsl(var(--background-primary-active))",
        "background-secondary": "hsl(var(--background-secondary))",
        "background-secondary-hover": "hsl(var(--background-secondary-hover))",
        "background-secondary-active": "hsl(var(--background-secondary-active))",
        "background-dark": "hsl(var(--background-dark))",
        "background-disabled": "hsl(var(--background-disabled))",

        // Surface Colors
        "surface-dark": "hsl(var(--surface-dark))",
        "surface-secondary": "hsl(var(--surface-secondary))",
        "surface-brand": "hsl(var(--surface-brand))",
        "surface-elevated": "hsl(var(--surface-elevated))",
        "surface-overlay": "hsla(var(--surface-overlay))",

        // Feedback Colors
        "alarm-color": "hsl(var(--alarm-color))",
        "success-color-default": "hsl(var(--success-color-default))",
        "success-color-hover": "hsl(var(--success-color-hover))",
        "success-color-active": "hsl(var(--success-color-active))",
        "warning-color-default": "hsl(var(--warning-color-default))",
        "warning-color-hover": "hsl(var(--warning-color-hover))",
        "warning-color-active": "hsl(var(--warning-color-active))",
        "info-color-default": "hsl(var(--info-color-default))",
        "info-color-hover": "hsl(var(--info-color-hover))",
        "info-color-active": "hsl(var(--info-color-active))",

        // Border Colors
        "border-default-default": "hsl(var(--border-default-default))",
        "border-default-hover": "hsl(var(--border-default-hover))",
        "border-dark-default": "hsl(var(--border-dark-default))",
        "border-dark-hover": "hsl(var(--border-dark-hover))",
        "border-brand-default": "hsl(var(--border-brand-default))",
        "border-brand-hover": "hsl(var(--border-brand-hover))",
        "border-success-default": "hsl(var(--border-success-default))",
        "border-success-hover": "hsl(var(--border-success-hover))",
        "border-error-default": "hsl(var(--border-error-default))",
        "border-error-hover": "hsl(var(--border-error-hover))",
        "border-warning-default": "hsl(var(--border-warning-default))",
        "border-warning-hover": "hsl(var(--border-warning-hover))",

        // Icon Colors
        "icon-primary-default": "hsl(var(--icon-primary-default))",
        "icon-primary-hover": "hsl(var(--icon-primary-hover))",
        "icon-secondary-default": "hsl(var(--icon-secondary-default))",
        "icon-secondary-hover": "hsl(var(--icon-secondary-hover))",
        "icon-light-default": "hsl(var(--icon-light-default))",
        "icon-light-hover": "hsl(var(--icon-light-hover))",
        "icon-destructive-default": "hsl(var(--icon-destructive-default))",
        "icon-destructive-hover": "hsl(var(--icon-destructive-hover))",
        "icon-success-default": "hsl(var(--icon-success-default))",
        "icon-success-hover": "hsl(var(--icon-success-hover))",

        // Font Colors
        "font-primary": "hsl(var(--font-primary))",
        "font-primary-hover": "hsl(var(--font-primary-hover))",
        "font-secondary": "hsl(var(--font-secondary))",
        "font-secondary-hover": "hsl(var(--font-secondary-hover))",
        "font-light": "hsl(var(--font-light))",
        "font-light-hover": "hsl(var(--font-light-hover))",
        "font-disabled": "hsl(var(--font-disabled))",
        "font-brand": "hsl(var(--font-brand))",
        "font-brand-hover": "hsl(var(--font-brand-hover))",
        "font-destructive": "hsl(var(--font-destructive))",
        "font-destructive-hover": "hsl(var(--font-destructive-hover))",

        // Legacy compatibility
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
export default config
