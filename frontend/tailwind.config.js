/** @type {import('tailwindcss').Config} */
module.exports = { content: ['./frontend/app/**/*.{js,jsx}', './frontend/components/**/*.{js,jsx}'], theme: { extend: { colors: { ink: 'rgb(var(--bg) / <alpha-value>)', paper: 'rgb(var(--fg) / <alpha-value>)', ember: 'rgb(var(--accent) / <alpha-value>)' } } }, plugins: [] };
