// 1. Pegamos a referência do formulário no HTML
const formulario = document.getElementById('formCadastro');

// 2. Trocamos 'click' por 'submit' (O ouvinte correto para formulários)
formulario.addEventListener('submit', async function(event) {
    
    // 🌟 CORREÇÃO CRÍTICA: Impede a página de recarregar e quebrar o fetch!
    event.preventDefault(); 
    
    // 3. Coletamos os valores que o usuário digitou
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value;
    const senha = document.getElementById('senha').value;   
    
    // Criamos o objeto que a API espera receber
    const dadosUsuario = {
        nome: nome,
        email: email,
        telefone: telefone,
        password: senha // Perfeito, igual ao seu validador e banco!
    };
     
    console.log("Dados que serão enviados:", dadosUsuario);

    try {
        // 4. Chamamos a Fetch API
        const response = await fetch('http://localhost:3000/api/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosUsuario) // Transforma o objeto em texto JSON
        });

        // 5. Verificamos a resposta do servidor
        if (response.ok) {
            const resultado = await response.json();
            
            // Exibe a mensagem que veio da API
            alert(resultado.message || "Cadastrado com sucesso!");
            
            formulario.reset(); // Limpa os campos
            window.location.href = 'login.html'; // Redireciona para o login

        } else {
            // Se a API der erro 400 ou outro, mostra o motivo no console
            const dadosErro = await response.json();
            console.log("Erro retornado pela API:", dadosErro);
            alert("Erro ao cadastrar: " + (dadosErro.message || "Verifique os dados."));
        }

    } catch (error) {
        console.error("Erro na conexão com a API:", error);
        alert("Não foi possível conectar ao servidor.");
    }
});





