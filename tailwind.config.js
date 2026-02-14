import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                billsplit: {
                    50: '#F5EBFA',
                    100: '#E7DBEF',
                    200: '#A56ABD',
                    400: '#6E3482',
                    600: '#492258',
                },
                purple: {
                    50: '#F5EBFA',
                    100: '#E7DBEF',
                    200: '#A56ABD',
                    400: '#6E3482',
                    600: '#492258',
                },
            },
        },
    },

    plugins: [forms],
};
