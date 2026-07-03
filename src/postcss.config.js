// postcss.config.js
module.exports = {
  plugins: [
    require('tailwindcss'), // Incluye Tailwind CSS como un plugin de PostCSS
    require('autoprefixer'), // Incluye Autoprefixer para añadir compatibilidad de estilos
  ],
};
