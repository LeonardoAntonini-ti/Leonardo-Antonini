// Adiciona um ouvinte de evento que espera o conteúdo do DOM ser totalmente carregado antes de executar o script.
// Isso garante que todos os elementos HTML estarão disponíveis para manipulação.
document.addEventListener('DOMContentLoaded', () => {

    // --- FUNCIONALIDADE 1: NAVEGAÇÃO COM SCROLL-SPY ---
    const navLinks = document.querySelectorAll('header nav ul li a');
    const sections = document.querySelectorAll('main section');

    function changeLinkState() {
        let index = sections.length;
        while(--index && window.scrollY + 50 < sections[index].offsetTop) {}
        navLinks.forEach((link) => link.classList.remove('active'));
        if (navLinks[index]) {
            navLinks[index].classList.add('active');
        }
    }

    changeLinkState();
    window.addEventListener('scroll', changeLinkState);


    // --- FUNCIONALIDADE 2: VALIDAÇÃO DO FORMULÁRIO DE CONTATO ---
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            // Obtém e remove espaços em branco dos valores dos campos
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const assunto = document.getElementById('assunto').value.trim();
            const obs = document.getElementById('obs').value.trim();
            const emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g;

            // 1. Validação: Verifica se TODOS os campos estão preenchidos
            if (!nome || !email || !assunto || !obs) {
                alert('Por favor, preencha todos os campos do formulário.');
                return; // Interrompe a execução
            }

            // 2. Validação: Se todos estiverem preenchidos, verifica o formato do e-mail
            if (!emailPattern.test(email)) {
                alert('Por favor, insira um e-mail válido no formato: usuario@dominio.com');
                return; // Interrompe a execução
            }

            // Se todas as validações passarem, exibe a mensagem de sucesso
            alert('Mensagem enviada com sucesso!');
            
            // Limpa o formulário
            contactForm.reset();
        });
    }

});
