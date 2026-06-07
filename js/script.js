// Projeto AF-LP — Livraria Reverie
// Gabriel Nunes Rodrigues — RA: 210201
// Maria Eduarda Fernandes Filhik — RA: 251318

//Switch de tema claro/escuro
const btnTema = document.getElementById('botao-tema');

if (btnTema) {
    btnTema.addEventListener('click', function () {
        document.body.classList.toggle('tema-escuro');
        if (document.body.classList.contains('tema-escuro')) {
            btnTema.textContent = 'Claro'
        } else {
            btnTema.textContent = 'Escuro';
        }
    });
}

//Validação de formulário de contato
const formulario = document.getElementById('form-contato');

if (formulario) {
    formulario.addEventListener('submit', function (e) {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const assunto = document.getElementById('assunto').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim()
        const feedback = document.getElementById('feedback');

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!nome || !email || !assunto || !mensagem) {
            feedback.textContent = 'Por favor, preencha todos os campos.';
            feedback.className = 'feedback-msg erro';
            feedback.style.display = 'block';
            return;
        }

        if (!regexEmail.test(email)) {
            feedback.textContent = 'Informe um endereço de e-mail válido.';
            feedback.className = 'feedback-msg erro';
            feedback.style.display = 'block';
            return;
        }

        feedback.textContent = 'Obrigado! Entraremos em contato em breve.';
        feedback.className = 'feedback-msg sucesso';
        feedback.style.display = 'block';
        formulario.reset();
    });
}

//Botão voltar ao topo
const btnTopo = document.getElementById('botao-topo');

window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
        btnTopo.style.display = 'block';
    } else {
        btnTopo.style.display = 'none';
    }
});

btnTopo.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
})
