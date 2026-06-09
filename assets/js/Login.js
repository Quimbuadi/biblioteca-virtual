//1. Pegamos a referência do formulário de login no HTML
const formLogin = document.getElementById('formLogin');

// 2. Criamos o ouvinte para o evento 'submit'
formLogin.addEventListener('submit', async function(event) {
    
    // Impede a página de recarregar imediatamente
    event.preventDefault();

    // 3. Coletamos os valores que o usuário digitou na tela de login
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value; // Input de senha do HTML

    // Criamos o objeto exatamente como o seu controller espera (email e password)
    const credenciais = {
        email: email,
        password: senha
    };
 console.log("Dados que serão enviados:", credenciais);
    try {
        // 4. Chamamos a rota de login na sua API
        const response = await fetch('http://localhost:3000/api/usuarios/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credenciais)
        });

        // 5. Verificamos se o login foi bem-sucedido (Status 200)
        if (response.ok) {
            const resultado = await response.json();
            
            // Exibe a mensagem de sucesso da API (" BEM-VINDO")
            alert(resultado.message);

            // 🌟 PASSO IMPORTANTE: Guardamos o Token JWT e os dados no navegador
            // Isso serve para o sistema saber quem está logado nas próximas páginas
            localStorage.setItem('token', resultado.token);
            localStorage.setItem('usuarioId', resultado.usuario.id);
            localStorage.setItem('usuarioNome', resultado.usuario.nome);
            localStorage.setItem('tipoUsuario', resultado.usuario.tipo_usuario);

            // Redireciona o usuário para a página principal da sua biblioteca online
            window.location.href = 'index.html';

        } else {
            // Se a API der erro (Status 400 ou 41)
            const dadosErro = await response.json();
            console.log("Erro no login:", dadosErro);
            alert(dadosErro.message || "E-mail ou senha incorretos.");
        }

    } catch (error) {
        console.error("Erro na conexão com a API:", error);
        alert("Não foi possível conectar ao servidor.");
    }
});