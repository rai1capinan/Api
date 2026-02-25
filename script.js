const campoEmail = document.getElementById('email'); 
const campoSenha = document.getElementById('senha');
const btnLogin = document.getElementById('btnLogin');

async function realizarlogin() {
    const email = campoEmail.value;
    const senha = campoSenha.value;

    const url = 'https://localhost:7196/scalar/';

    try {
        const resposta = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, senha })
        });

        if (resposta.ok) {
            const dados = await resposta.json();
            console.log('Login realizado com sucesso!', dados);

            // 🔥 Redireciona
            window.location.href = 'home.html';

        } else {
            alert('E-mail ou senha errados.');
        }
    } catch (erro) {
        alert('O servidor está desligado ou o endereço está errado!');
    }
}

btnLogin.addEventListener('click', realizarlogin);