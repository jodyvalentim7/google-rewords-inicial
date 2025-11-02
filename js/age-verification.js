document.addEventListener('DOMContentLoaded', function() {
    // Verificar se o utilizador já confirmou a idade
    if (!localStorage.getItem('ageVerified')) {
        const overlay = document.createElement('div');
        overlay.className = 'age-verification-overlay';
        overlay.id = 'ageVerificationOverlay';
        
        overlay.innerHTML = `
            <div class="age-verification-box">
                <h2>Tens mais de 18 anos?</h2>
                <p>Este conteúdo é destinado apenas a maiores de idade.</p>
                <button id="confirmAge">Tenho 18 anos</button>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Adicionar o CSS dinamicamente
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'css/age-verification.css';
        document.head.appendChild(link);
        
        // Adicionar evento ao botão
        document.getElementById('confirmAge').addEventListener('click', function() {
            // Guardar no localStorage
            localStorage.setItem('ageVerified', 'true');
            
            // Adicionar classe para fade out
            overlay.classList.add('hidden');
            
            // Remover o overlay depois da animação
            setTimeout(() => {
                overlay.remove();
            }, 300);
        });
    }
});