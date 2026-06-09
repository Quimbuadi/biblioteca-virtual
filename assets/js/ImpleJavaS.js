  const botao = document.getElementById("btnCategorias");
    const menu = document.getElementById("menuCategorias");

    botao.addEventListener("click", function(e) {
        e.preventDefault(); // evita subir a página
        menu.classList.toggle("ativo");
    });

    // fechar quando clicar fora
    document.addEventListener("click", function(e) {
        if (!botao.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove("ativo");
        }
    });

   function menuShow(){
    let menuMobile = document.querySelector('.mobile-menu');
    if (menuMobile.classList.contains('open')){
        menuMobile.classList.remove('open');
        document.querySelector('.icon').src = "menu_white_36dp.svg";
    }else{
        menuMobile.classList.add('open');
        document.querySelector('.icon').src = "close_white_36dp.svg";
    }
}

document.addEventListener("DOMContentLoaded", function() {
    const token = localStorage.getItem('token');
    const nomeUsuario = localStorage.getItem('usuarioNome');
    const linkLogin = document.getElementById('menu-login');

    if (linkLogin) {
        if (token && nomeUsuario) {
            // Lógica do primeiro e último nome
            const partesDoNome = nomeUsuario.trim().split(' ');
            let nomeExibicao = partesDoNome[0];
            if (partesDoNome.length > 1) {
                nomeExibicao = `${partesDoNome[0]} ${partesDoNome[partesDoNome.length - 1]}`;
            }

            // 🌟 Injetamos o ícone profissional (fa-user-circle) com um espacinho à direita
            linkLogin.innerHTML = `<i class="fas fa-user-circle" style="margin-right: 8px; font-size: 1.1rem; vertical-align: middle;"></i><span style="vertical-align: middle;">${nomeExibicao.toUpperCase()}</span>`; 
            
            linkLogin.href = "perfil.html"; 
        }
    }
});