import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { ink: '#18251f', forest: '#174b3a', sage: '#e8efe9', sand: '#f7f5ef', gold: '#bd9857' }, boxShadow: { soft: '0 12px 40px rgba(24,37,31,.07)' } } },
  plugins: []
};
export default config;
