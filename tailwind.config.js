/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                medical: {
                    50: '#e6f2ff',
                    100: '#cce5ff',
                    200: '#99cbff',
                    300: '#66b2ff',
                    400: '#3399ff',
                    500: '#007BFF', // Primary Medical Blue
                    600: '#0062cc',
                    700: '#004999',
                    800: '#003166',
                    900: '#001833',
                },
                slate: {
                    SAFE: '#64748b', // Fallback reference if needed
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
