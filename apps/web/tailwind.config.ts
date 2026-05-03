import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { bg:'var(--bg)', card:'var(--card)', text:'var(--text)', green:'var(--green-hi)', gold:'var(--gold)' } } },
  plugins: []
};
export default config;
