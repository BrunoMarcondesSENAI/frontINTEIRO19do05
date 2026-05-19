document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio real do formulário

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === '1234') {
        alert('Login realizado com sucesso!');
        // Redirecionar ou liberar acesso
    } else {
        alert('Usuário ou senha incorretos.');
    }
});
