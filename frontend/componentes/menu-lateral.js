/* Menu lateral compartilhado pelas telas internas.
   Cada página contém apenas <aside data-menu-lateral></aside> seguido deste script;
   o script substitui o marcador pelo menu abaixo e destaca o item da página atual.
   Alterações no menu são feitas somente aqui. */
(function () {
  const ATIVO = 'bg-[#0f8a2f] text-white font-semibold';
  const INATIVO = 'text-white/90 font-medium hover:bg-white/10 transition-colors';
  const marcador = document.currentScript && document.currentScript.previousElementSibling;
  if (!marcador || !marcador.hasAttribute('data-menu-lateral')) return;

  marcador.outerHTML = `<aside class="relative w-[260px] shrink-0 flex flex-col justify-between h-screen overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#05452a] to-[#022a16] [&>div]:relative [&>div]:z-10">
      <span class="absolute -top-20 -left-16 w-[300px] h-[300px] rounded-full bg-emerald-500/20 blur-3xl pointer-events-none"></span>
      <svg class="absolute bottom-0 left-0 w-full h-[340px] pointer-events-none" viewBox="0 0 260 340" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M95 340 C150 255 210 210 260 192 L260 215 C215 232 165 268 128 340 Z" fill="#0e7a42" fill-opacity="0.22"/>
        <path d="M95 340 C150 255 210 210 260 192" stroke="#1f9a55" stroke-opacity="0.6" stroke-width="1.4"/>
        <path d="M128 340 C165 268 215 232 260 215" stroke="#1f9a55" stroke-opacity="0.5" stroke-width="1.2"/>
        <path d="M150 340 C175 300 205 270 260 245" stroke="#1f9a55" stroke-opacity="0.4" stroke-width="1"/>
        <path d="M185 340 C205 305 230 280 260 268" stroke="#1f9a55" stroke-opacity="0.4" stroke-width="1"/>
        <path d="M215 340 C228 315 244 298 260 290" stroke="#1f9a55" stroke-opacity="0.4" stroke-width="1"/>
        <path d="M0 78 C55 92 95 150 108 240 C110 262 110 285 108 305" stroke="#1f9a55" stroke-opacity="0.55" stroke-width="1.3"/>
        <path d="M0 112 C40 128 82 175 96 235" stroke="#1f9a55" stroke-opacity="0.4" stroke-width="1"/>
        <path d="M108 305 C100 262 112 238 148 218 C152 226 153 238 148 252 C138 278 122 296 108 305 Z" stroke="#1f9a55" stroke-opacity="0.65" stroke-width="1.3"/>
        <path d="M108 305 C118 272 132 246 148 218" stroke="#1f9a55" stroke-opacity="0.45" stroke-width="0.9"/>
        <path d="M0 318 C20 292 60 288 108 305 C150 318 210 330 260 340" stroke="#1f9a55" stroke-opacity="0.5" stroke-width="1.2"/>
        <path d="M0 340 C25 320 65 318 105 330" stroke="#1f9a55" stroke-opacity="0.4" stroke-width="1"/>
      </svg>
      <div>
        <div class="flex flex-col items-center px-4 pt-6 pb-6 [@media(max-height:760px)]:pb-3">
          <img src="../assets/img/AgroSensor_versao3_folha_original.svg" alt="AgroSensor" class="h-[64px] w-auto object-contain" />
        </div>
        <nav class="flex flex-col gap-3 [@media(max-height:760px)]:gap-4 px-3">
          <a href="../dashboard/index.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
              <path d="M11.47 3.841a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.061l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 101.061 1.06l8.69-8.689z" />
              <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.432z" />
            </svg>
            Dashboard
          </a>
          <a href="../plantacao/plantacoes.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="currentColor" class="w-5 h-5">
              <path d="M28.3335 13.3333C13.3335 16.6667 9.8335 26.95 6.36683 35.5667L9.51683 36.6667L11.1002 32.8333C11.9002 33.1167 12.7335 33.3333 13.3335 33.3333C31.6668 33.3333 36.6668 5 36.6668 5C35.0002 8.33333 23.3335 8.75 15.0002 10.4167C6.66683 12.0833 3.3335 19.1667 3.3335 22.5C3.3335 25.8333 6.25016 28.75 6.25016 28.75C11.6668 13.3333 28.3335 13.3333 28.3335 13.3333Z" />
            </svg>
            Plantações
          </a>
          <a href="../sensores/sensores.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" class="w-5 h-5">
              <path d="M5.63638 1.39106C2.63541 5.73836 0.994064 11.2256 1.00002 16.8911C1.00002 22.79 2.74183 28.1936 5.63638 32.3911M12.6182 25.3476C10.9814 22.9748 10.0867 19.9802 10.0909 16.8889C10.0909 13.6731 11.04 10.7258 12.6182 8.43451M36.3636 32.3889C39.3638 28.0427 41.0051 22.5572 41 16.8933C41 10.9966 39.2582 5.59292 36.3636 1.39326M29.3818 25.3454C31.0174 22.9743 31.912 19.9824 31.9091 16.8933C31.9129 13.8026 31.0182 10.8089 29.3818 8.43671M20.9982 19.0943C20.516 19.0943 20.0535 18.8624 19.7125 18.4497C19.3716 18.0369 19.18 17.477 19.18 16.8933C19.18 16.3095 19.3716 15.7496 19.7125 15.3369C20.0535 14.9241 20.516 14.6922 20.9982 14.6922C21.4804 14.6922 21.9429 14.9241 22.2838 15.3369C22.6248 15.7496 22.8164 16.3095 22.8164 16.8933C22.8164 17.477 22.6248 18.0369 22.2838 18.4497C21.9429 18.8624 21.4804 19.0943 20.9982 19.0943Z" />
            </svg>
            Sensores
          </a>
          <a href="../dispositivos/dispositivos.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
              <rect x="3" y="4.5" width="18" height="12" rx="1.5" />
              <path d="M9 20.5h6M12 16.5v4" />
            </svg>
            Dispositivos
          </a>
          <a href="../dashboard/alertas.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-white/10 transition-colors">
            <span class="relative">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="currentColor" class="w-5 h-5">
                <path d="M20 3.33333C19.1159 3.33333 18.2681 3.68452 17.643 4.30964C17.0179 4.93476 16.6667 5.78261 16.6667 6.66666C16.655 6.82756 16.655 6.9891 16.6667 7.14999C11.8667 8.56666 8.33333 13.0333 8.33333 18.3333V28.3333L5 31.6667V33.3333H35V31.6667L31.6667 28.3333V18.3333C31.6667 13.0333 28.1333 8.56666 23.3333 7.14999C23.345 6.9891 23.345 6.82756 23.3333 6.66666C23.3333 5.78261 22.9821 4.93476 22.357 4.30964C21.7319 3.68452 20.8841 3.33333 20 3.33333ZM20 9.99999C22.2101 9.99999 24.3298 10.878 25.8926 12.4408C27.4554 14.0036 28.3333 16.1232 28.3333 18.3333V30H11.6667V18.3333C11.6667 16.1232 12.5446 14.0036 14.1074 12.4408C15.6702 10.878 17.7899 9.99999 20 9.99999ZM16.6667 35C16.6667 35.884 17.0179 36.7319 17.643 37.357C18.2681 37.9821 19.1159 38.3333 20 38.3333C20.8841 38.3333 21.7319 37.9821 22.357 37.357C22.9821 36.7319 23.3333 35.884 23.3333 35H16.6667Z" />
              </svg>
              <span id="badge-alertas-nav" class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center"></span>
            </span>
            Alertas
          </a>
          <a href="../user/perfil.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" />
              <path d="M4 21v-1c0-3.31 2.69-6 6-6h4c3.31 0 6 2.69 6 6v1a1 1 0 01-1 1H5a1 1 0 01-1-1z" />
            </svg>
            Perfil
          </a>
          <a href="../dashboard/configuracoes.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
              <path d="M20 15C22.7667 15 25 17.2333 25 20C25 22.7667 22.7667 25 20 25C17.2333 25 15 22.7667 15 20C15 17.2333 17.2333 15 20 15Z" />
              <path d="M25.3999 10.6167C26.0832 11 26.7332 11.4667 27.2999 12C27.2999 12 31.6666 10.2 31.6832 10.2333L34.2832 14.7333C34.2999 14.7833 30.5832 17.65 30.5832 17.65C30.7499 18.4 30.8332 19.2 30.8332 20C30.8499 20.7667 30.7666 21.5667 30.5832 22.3167C30.5832 22.3167 34.3332 25.2 34.2999 25.2333L31.6999 29.7333C31.6666 29.7667 27.3166 27.9833 27.3166 27.9833C26.7499 28.5 26.0999 28.9667 25.3999 29.3667C24.7332 29.7667 24.0332 30.1 23.2832 30.3167C23.2832 30.3167 22.6666 35 22.6166 35H17.4166C17.3666 34.9833 16.7332 30.3333 16.7332 30.3333C15.9999 30.1 15.2666 29.7667 14.5666 29.3667C13.9166 29 13.2666 28.5333 12.6999 28C12.6999 28 8.33321 29.8 8.31654 29.7667L5.71654 25.2667C5.69988 25.2167 9.41654 22.35 9.41654 22.35C9.24988 21.6 9.16654 20.8 9.16654 20C9.14988 19.2333 9.23321 18.4333 9.41654 17.6833C9.41654 17.6833 5.66654 14.8 5.69988 14.7667L8.29988 10.2667C8.33321 10.2333 12.6832 12.0167 12.6832 12.0167C13.2499 11.5 13.8999 11.0333 14.5999 10.6333C15.2666 10.2333 15.9999 9.9 16.7499 9.68333C16.7499 9.68333 17.3666 5 17.4166 5H22.6166C22.6666 5.01667 23.2999 9.66667 23.2999 9.66667C24.0332 9.9 24.7666 10.2333 25.3999 10.6333V10.6167Z" />
            </svg>
            Configurações
          </a>
          <a href="../dashboard/ajuda.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="currentColor" class="w-5 h-5">
              <path d="M18.2003 17.3969C18.2004 17.0875 18.2803 16.7833 18.4322 16.5137C18.5841 16.2441 18.8029 16.0183 19.0675 15.8579C19.3322 15.6975 19.6337 15.6081 19.943 15.5982C20.2522 15.5883 20.5588 15.6583 20.8332 15.8015C21.1075 15.9446 21.3403 16.1561 21.5091 16.4154C21.6779 16.6747 21.777 16.9732 21.7968 17.282C21.8167 17.5908 21.7566 17.8995 21.6223 18.1783C21.4881 18.4571 21.2843 18.6966 21.0305 18.8737C20.5805 19.1903 20.0338 19.6104 19.5971 20.1404C19.1521 20.6771 18.7504 21.4055 18.7504 22.3072C18.7504 22.6387 18.8821 22.9567 19.1165 23.1911C19.3509 23.4255 19.6689 23.5572 20.0004 23.5572C20.332 23.5572 20.6499 23.4255 20.8844 23.1911C21.1188 22.9567 21.2505 22.6387 21.2505 22.3072C21.2505 22.1822 21.3005 22.0005 21.5205 21.7355C21.7997 21.4255 22.1167 21.1517 22.4639 20.9204C23.0697 20.497 23.5562 19.9245 23.8764 19.2583C24.1965 18.5921 24.3395 17.8546 24.2916 17.117C24.2437 16.3794 24.0065 15.6666 23.6028 15.0474C23.1992 14.4282 22.6427 13.9235 21.9872 13.582C21.3317 13.2405 20.5992 13.0737 19.8604 13.0978C19.1216 13.1219 18.4016 13.336 17.7696 13.7194C17.1377 14.1028 16.6153 14.6427 16.2528 15.2869C15.8903 15.931 15.7 16.6578 15.7002 17.3969C15.7002 17.7284 15.8319 18.0464 16.0663 18.2808C16.3008 18.5153 16.6187 18.647 16.9503 18.647C17.2818 18.647 17.5998 18.5153 17.8342 18.2808C18.0686 18.0464 18.2003 17.7284 18.2003 17.3969ZM20.0004 24.404C19.6689 24.404 19.3509 24.5357 19.1165 24.7701C18.8821 25.0045 18.7504 25.3225 18.7504 25.654C18.7504 25.9856 18.8821 26.3035 19.1165 26.538C19.3509 26.7724 19.6689 26.9041 20.0004 26.9041C20.332 26.9041 20.6499 26.7724 20.8844 26.538C21.1188 26.3035 21.2505 25.9856 21.2505 25.654C21.2505 25.3225 21.1188 25.0045 20.8844 24.7701C20.6499 24.5357 20.332 24.404 20.0004 24.404Z" />
              <path fill-rule="evenodd" clip-rule="evenodd" d="M20.0002 3.33353C10.7952 3.33353 3.3335 10.7952 3.3335 20.0002C3.3335 29.2052 10.7952 36.6669 20.0002 36.6669C29.2052 36.6669 36.6668 29.2052 36.6668 20.0002C36.6668 10.7952 29.2052 3.33353 20.0002 3.33353ZM5.8335 20.0002C5.8335 16.243 7.32605 12.6396 9.98282 9.98285C12.6396 7.32608 16.2429 5.83353 20.0002 5.83353C23.7574 5.83353 27.3607 7.32608 30.0175 9.98285C32.6743 12.6396 34.1668 16.243 34.1668 20.0002C34.1668 23.7574 32.6743 27.3608 30.0175 30.0175C27.3607 32.6743 23.7574 34.1669 20.0002 34.1669C16.2429 34.1669 12.6396 32.6743 9.98282 30.0175C7.32605 27.3608 5.8335 23.7574 5.8335 20.0002Z" />
            </svg>
            Ajuda
          </a>
          <a href="../user/login.html"
             class="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/90 font-medium hover:bg-red-500/30 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
              <path d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l3 3m0 0l-3 3m3-3H3" />
            </svg>
            Sair
          </a>
        </nav>
      </div>
    </aside>`;

  const partes = location.pathname.split('/');
  const pagina = partes.pop();
  const pasta = partes.pop();
  const atual = pasta === 'plantacao' ? 'plantacoes.html' : pagina;

  document.querySelectorAll('aside[class*="w-[260px]"] nav a').forEach((link) => {
    if (link.getAttribute('href').split('/').pop() === atual) {
      link.className = link.className.replace(INATIVO, ATIVO);
      link.setAttribute('aria-current', 'page');
    }
  });
})();
