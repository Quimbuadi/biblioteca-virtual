const urlAPI = `http://localhost:3000/api`;

const container = document.querySelector(".container");
listarLivros();
fazerEemprestimo();

const TOKEN = localStorage.getItem("token");
async function listarLivros() {
    console.log(container)

    const response = await fetch(`${urlAPI}/livros`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (response.ok) {

        const dados = await response.json();
        console.log(dados.data);

        dados.data.map(d => {

            const card = document.createElement('div');

            card.classList.add('card');

            console.log(`${urlAPI}/${d.img}`)
            card.innerHTML = `
            <img src='${urlAPI}/${d.img}'>
            
            <h2 class='titulo'>${d.titulo}<h2>
            <h3 class='categoria'>${d.categoria}</h3>
            
            <button class='btn-emprestar' data-id='${d.id}'>emprestar</button>
            `;

            container.appendChild(card);
        })

        const emprestar = document.querySelectorAll('.btn-emprestar');
        console.log(emprestar);

    } else {
        const error = response.json();
        alert(error.message);
    }
}

async function fazerEemprestimo() {
    const emprestar = document.querySelectorAll('.btn-emprestar');

    container.addEventListener('click', event => {


        if (event.target.classList.contains('btn-emprestar')) {
            const idLivro = event.target.dataset.id;
            if (!localStorage.getItem('token')) {
                alert('Precisa fazer login para emprestar livros');
            }

            const idUsuario = localStorage.getItem('usuarioId')
            console.log(idUsuario);
            dados = {
                "id_livro": idLivro,
                "quantidade": 1
            }

            emp(dados);

        }
    })


}

async function emp(dados) {


    //emprestar
    const token = localStorage.getItem('token')
    const response = await fetch(`${urlAPI}/emprestimo`, {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        method: "POST",
        body: JSON.stringify(dados)
    });
    const res = await response.json();
    if (!response.ok) {

        alert(res.message);

    } else {
        alert(res.message);
    }
}





