document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        
        const btn = document.querySelector('.submit-btn');
        const originalText = btn.innerText;

        btn.innerText = "ENTRANDO...";
        btn.style.opacity = "0.7";

        setTimeout(() => {
            window.location.href = "home.html"; // agora funciona certinho!

            btn.innerText = originalText;
            btn.style.opacity = "1";

        }, 1000);
    }
});

function goToRegister() {
    // Redireciona para o arquivo da tela inicial.
    // Certifique-se de que o arquivo principal se chama "index.html"
    // e está na mesma pasta.
    window.location.href = "cadastro.html";
}
