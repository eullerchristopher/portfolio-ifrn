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

/*=============== FILTROS ===============*/

document.addEventListener('DOMContentLoaded', () => {
    const filtroCidade = document.getElementById('filtro-cidade');
    const filtroCurso = document.getElementById('filtro-curso');
    const campus = document.getElementById('campus');
    const cards = campus.querySelectorAll('.campus_card');

    function filtrarCards() {
        const cidade = filtroCidade.value;
        const curso = filtroCurso.value;

        cards.forEach(card => {
            const cardCidade = card.dataset.cidade;
            const cardCurso = card.dataset.curso;

            if ((cidade === 'todos' || cardCidade === cidade) &&
                (curso === 'todos' || cardCurso === curso)) {
                card.style.display = 'flex'; // mantém layout interno
            } else {
                card.style.display = 'none';
            }
        });
    }

    filtroCidade.addEventListener('change', filtrarCards);
    filtroCurso.addEventListener('change', filtrarCards);

});
