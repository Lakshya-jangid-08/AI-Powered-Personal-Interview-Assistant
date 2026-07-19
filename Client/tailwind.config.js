export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#eef2ff',
                    100: '#e0e7ff',
                    200: '#c7d2fe',
                    300: '#a5b4fc',
                    400: '#818cf8',
                    500: '#6366f1',
                    600: '#4f46e5',
                    700: '#4338ca',
                    800: '#3730a3',
                    900: '#312e81'
                }
            },
            boxShadow: {
                soft: '0 20px 50px rgba(15, 23, 42, 0.08)',
                glow: '0 0 0 1px rgba(99, 102, 241, 0.14), 0 24px 60px rgba(99, 102, 241, 0.12)'
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))'
            }
        }
    },
    plugins: []
};
