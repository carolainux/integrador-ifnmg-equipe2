/** Configuração do Tailwind CSS para gerar vendor/tailwind.css (npm run build:css).
 *  Lê as classes usadas nas páginas e nos scripts; não altera o tema padrão. */
module.exports = {
  content: [
    './*.html',
    './{dashboard,dispositivos,plantacao,sensores,user}/**/*.html',
    './*.js',
    './componentes/**/*.js'
  ],
  theme: { extend: {} },
  plugins: []
};
