document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const messageElement = document.getElementById('message');
    
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Simulação de loading
        const submitButton = loginForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Autenticando...';
        submitButton.disabled = true;
        
        // Simula um tempo de resposta do servidor
        setTimeout(() => {
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Validação simples (em produção, isso seria feito no servidor)
            if (username === 'admin' && password === '123456') {
                showMessage('Login realizado com sucesso! Redirecionando...', 'success');
                
                // Simula redirecionamento após 2 segundos
                setTimeout(() => {
                    window.location.href = 'dashboard.html'; // Em produção, redirecionaria para a página real
                }, 2000);
            } else {
                showMessage('Usuário ou senha incorretos. Tente novamente.', 'error');
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;
            }
        }, 1500);
    });
    
    function showMessage(text, type) {
        messageElement.textContent = text;
        messageElement.className = 'message ' + type;
        
        // Esconde a mensagem após 5 segundos (apenas para erros)
        if (type === 'error') {
            setTimeout(() => {
                messageElement.className = 'message';
                messageElement.textContent = '';
            }, 5000);
        }
    }
    
    // Efeito de hover nos botões sociais (melhora a acessibilidade em mobile)
    const socialIcons = document.querySelectorAll('.social-icons a');
    socialIcons.forEach(icon => {
        icon.addEventListener('touchstart', function() {
            this.classList.add('hover-effect');
        });
        
        icon.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('hover-effect');
            }, 200);
        });
    });
});