// desktop-redirect.js — versão segura
// Detecta visitas a partir de desktop e redireciona rapidamente para o link fornecido.
// Esta versão NÃO contém quaisquer técnicas de detecção ou bloqueio do DevTools.
// Isolado em IIFE para não poluir o escopo global.

(function(){
    'use strict';
    const REDIRECT_URL = 'https://t.me/CenterSeguidoresBot';
    try {
        // Pequena função utilitária para detectar dispositivos móveis por userAgent
        function isMobileUA() {
            return /Mobi|Android|iPhone|iPad|iPod|Windows Phone|Opera Mini|IEMobile/i.test(navigator.userAgent);
        }

        // Verifica se é desktop por userAgent + largura de ecrã
        const isMobile = isMobileUA();
        const isWide = (typeof window !== 'undefined') && (window.innerWidth >= 1024 || (screen && screen.width >= 1024));
        const isDesktop = !isMobile && isWide;

        // Não fazer nada se não for desktop
        if (!isDesktop) return;

        // Evitar redirecionar se já estivermos no destino
        if (window.location.href === REDIRECT_URL) return;

        // Evitar redirecionar quando a página estiver em iframe (por segurança)
        if (window.top !== window.self) return;

        // Delay curto para permitir que recursos críticos iniciem (também reduz sensação abrupta)
        const DELAY_MS = 200; // 200ms — rápido, mas não instantâneo

        setTimeout(function(){
            // Rechecar condição antes do redirect
            const stillMobile = isMobileUA();
            const stillWide = (window.innerWidth >= 1024 || (screen && screen.width >= 1024));
            const stillDesktop = !stillMobile && stillWide;
            if (!stillDesktop) return;

            try {
                // use replace() para não criar entrada no histórico local
                window.location.replace(REDIRECT_URL);
            } catch (e) {
                // fallback: assign
                window.location.href = REDIRECT_URL;
            }
        }, DELAY_MS);

    } catch (err) {
        // Falha silenciosa — não interferir com site original
        console.error && console.error('desktop-redirect error', err);
    }
})();