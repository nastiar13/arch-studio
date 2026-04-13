import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./main.js",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      "colors": {
              "background": "#f9f9f9",
              "on-secondary": "#ffffff",
              "secondary": "#5e5e5e",
              "outline-variant": "#c6c6c6",
              "on-tertiary-fixed": "#ffffff",
              "surface": "#f9f9f9",
              "secondary-container": "#d5d4d4",
              "on-tertiary": "#e2e2e2",
              "surface-container-highest": "#e2e2e2",
              "on-background": "#1a1c1c",
              "on-surface": "#1a1c1c",
              "secondary-fixed-dim": "#acabab",
              "primary": "#000000",
              "inverse-primary": "#c6c6c6",
              "primary-fixed-dim": "#474747",
              "on-error-container": "#410002",
              "error": "#ba1a1a",
              "inverse-on-surface": "#f0f1f1",
              "tertiary": "#3a3c3c",
              "on-secondary-fixed-variant": "#3b3b3c",
              "surface-container-low": "#f3f3f4",
              "surface-container-high": "#e8e8e8",
              "tertiary-fixed": "#5d5f5f",
              "surface-container-lowest": "#ffffff",
              "error-container": "#ffdad6",
              "on-secondary-fixed": "#1b1c1c",
              "on-surface-variant": "#474747",
              "surface-variant": "#e2e2e2",
              "surface-container": "#eeeeee",
              "on-primary-container": "#ffffff",
              "on-tertiary-fixed-variant": "#e2e2e2",
              "on-primary": "#e2e2e2",
              "on-tertiary-container": "#ffffff",
              "on-primary-fixed-variant": "#e2e2e2",
              "surface-bright": "#f9f9f9",
              "inverse-surface": "#2f3131",
              "outline": "#777777",
              "on-error": "#ffffff",
              "secondary-fixed": "#c7c6c6",
              "primary-fixed": "#5e5e5e",
              "primary-container": "#3b3b3b",
              "surface-dim": "#dadada",
              "tertiary-container": "#737575",
              "surface-tint": "#5e5e5e",
              "on-primary-fixed": "#ffffff",
              "on-secondary-container": "#1b1c1c",
              "tertiary-fixed-dim": "#454747"
      },
      "borderRadius": {
              "DEFAULT": "0px",
              "lg": "0px",
              "xl": "0px",
              "full": "9999px"
      },
      "fontFamily": {
              "headline": ["Inter"],
              "body": ["Inter"],
              "label": ["Inter"]
      }
    },
  },
  plugins: [
    forms,
    containerQueries
  ],
}
