document.addEventListener("DOMContentLoaded", async function () {
    const contador = 0;

    // 1. Verificar se o usuário está logado
    const token = localStorage.getItem('token');

    if (!token) {
        alert("Sessão expirada. Por favor, faça login.");
        window.location.href = 'login.html';
        return;
    }

    // 2. Tentar pegar os dados atualizados da API (usando o Controller 'me' que você tem)
    try {
        const response = await fetch('http://localhost:3000/api/usuarios/me', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`, // Enviando o token para a API
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const dados = await response.json();
            const usuario = dados.usuario;

            // Injetar dados na tela
            document.getElementById('perfil-nome').innerText = usuario.nome;
            document.getElementById('perfil-email').innerText = usuario.email;
            document.getElementById('perfil-telefone').innerText = usuario.telefone || "Não informado";
            document.getElementById('perfil-id').innerText = `#${usuario.id}`;
            document.getElementById('badge-tipo').innerText = usuario.tipo_usuario;

            meusEmprestados()

        } else {
            // Se o token for inválido ou a API falhar, usamos os dados do localStorage como reserva
            carregarDadosLocais();
        }
    } catch (error) {
        console.error("Erro ao buscar dados da API:", error);
        carregarDadosLocais();
    }

    // Função de Logout
    function fazerLogout() {
        localStorage.clear();
        window.location.href = 'login.html';
    }

    document.getElementById('btn-logout').addEventListener('click', fazerLogout);
    document.getElementById('btn-logout-nav').addEventListener('click', fazerLogout);
});

function carregarDadosLocais() {
    document.getElementById('perfil-nome').innerText = localStorage.getItem('usuarioNome');
    document.getElementById('perfil-email').innerText = "Dados Offline";
    document.getElementById('perfil-id').innerText = `#${localStorage.getItem('usuarioId')}`;
    document.getElementById('badge-tipo').innerText = localStorage.getItem('tipoUsuario');
}

async function meusEmprestados() {
    const containerEmprestado = document.querySelector('.emprestados');

    //emprestados
    const token = localStorage.getItem('token')
    const response = await fetch(`http://localhost:3000/api/emprestimo/me`, {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        method: "GET",
    });
    const res = await response.json();
    const mostrarContador = document.querySelector('#contador')
    if (!response.ok) {
        console.log(res)
        alert(res.message);

    } else {

        const ativado = res.filter(e => e.estado === 'activo');

        //contador = ativado.length;
        //mostrarContador.innerText = `livros emprestados: ${contador} `

        ativado.map(l => {

            const div = document.createElement('div');
            div.classList.add('div-emprestado', 'card-livro');

            div.innerHTML = `



                <div class="capa">
                    <img src="http://localhost:3000/api/${l.livro_img}" alt="Capa do livro">
                </div>

                <div class="info">
                    <div class="info-top">
                    <p class="titulo">${l.livro}</p>
                    <p class="autor">Machado de Assis</p>

                    <div class="meta">
                        <div class="meta-item">
                        <i class="fas fa-calendar"></i>
                        <span>Emprestado: ${new Date(l.data_emprestimo).toLocaleDateString('pt-br')}</span>
                        </div>
                        <div class="meta-item prazo-urgente">
                        <i class="fas fa-clock"></i>
                        <span>Devolução: ${new Date(l.data_devolucao_prevista).toLocaleDateString('pt-br')}</span>
                        </div>
                        <div class="meta-item">
                        <i class="fas fa-tag"></i>
                        <span>${l.categoria}</span>
                        </div>
                    </div>
                    </div>

                    <div class="acoes">
                    <button class="btn btn-ler ler-devolver" data-ler=${l.id}>Ler</button>
                    <button class="btn btn-devolver ler-devolver" data-devolver=${l.id}>Devolver</button>
                    </div>
                </div>
            
            `;

            containerEmprestado.appendChild(div);
            console.log("livro: ", l)

            //abrir Iframe para ler livro
            div.querySelector('.btn-ler').addEventListener('click', e => {
                abrirLeitura(l.livro, `http://localhost:3000/api/${l.livro_pdf}`)
            })

            //remover div depois da devolucao
            div.querySelector('.btn-devolver').addEventListener('click', async () => {


                const token = localStorage.getItem('token')
                const response = await fetch(`http://localhost:3000/api/emprestimo/${l.id}`, {
                    headers: {
                        "Content-Type": "formData/multipart",
                        "Authorization": `Bearer ${token}`
                    },
                    method: "PUT"
                });


                const res = await response.json();
                if (!response.ok) {
                    console.log(res)
                    alert(res.message);

                } else {
                    console.log("resposta: ", res.devolver.message);
                    alert(res.devolver.message);
                    div.remove();
                }

            })
        })
    }
}


function abrirLeitura(titulo, urlPdf){
    document.getElementById('titulo-livro').textContent = titulo;
    document.getElementById('iframe-livro').src = urlPdf;
    document.getElementById('overlay-leitura').classList.add('active');
}

function fecharLeitura(){
    document.getElementById('iframe-livro').src = '';
    document.getElementById('overlay-leitura').classList.remove('active');
}

const btnFecharLeitura = document.getElementById('btn-fechar-iframe').addEventListener('click', e => {
    fecharLeitura();
})

