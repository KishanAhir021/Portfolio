/** @type {import('tailwindcss').Config} */
module.exports = { content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'], theme: { extend: { colors: { ink: 'rgb(var(--bg) / <alpha-value>)', paper: 'rgb(var(--fg) / <alpha-value>)', ember: 'rgb(var(--accent) / <alpha-value>)' } } }, plugins: [] };
