/*=============== MENU ===============*/

document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.getElementById("nav-menu");
    const navToggle = document.getElementById("nav-toggle");
    const navClose = document.getElementById("nav-close");
    const navLinks = document.querySelectorAll(".nav_link");

    /* Abrir menu */
    if (navToggle) {
        navToggle.addEventListener("click", () => {
            navMenu.classList.add("show-menu");
        });
    }

    /* Fechar menu */
    if (navClose) {
        navClose.addEventListener("click", () => {
            navMenu.classList.remove("show-menu");
        });
    }

    /* Fechar ao clicar em um link */
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show-menu");
        });
    });
});

/*===== SCROLL REVEAL ANIMATION =====*/

document.addEventListener('DOMContentLoaded', function () {
    const sr = ScrollReveal({
        distance: '60px',
        duration: 2000,
        delay: 200,
        reset: true  // Ativar se eu quiser que os elementos revelem novamente ao rolar
    });

    sr.reveal('.canguaretama_data', {
        origin: 'top',
    });

    sr.reveal('.aluno_img', {
        origin: 'bottom',
    })

    sr.reveal('.home_social a, .home_button, .cursos_header, .curso_card, .eventos_header, .eventos_grid, .contato_header, .projetos_header, .projeto_card', {
        origin: 'bottom',
        interval: 200
    })

    sr.reveal('.contato_formulario', {
        origin: 'right',
        interval: 200
    })

    sr.reveal('.contato_img', {
        origin: 'left',
        interval: 200
    })

});
