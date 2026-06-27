/* MODO CLARO / ESCURO  */
const themeButton = document.getElementById('theme-toggle');
const body = document.body;

themeButton.addEventListener('click', () => {
    // Alterna a classe 'dark-mode' na tag <body>
    body.classList.toggle('dark-mode');

    // Altera visualmente o texto e ícone do botão
    if (body.classList.contains('dark-mode')) {
        themeButton.textContent = '🌙 Tema';
    } else {
        themeButton.textContent = '☀️ Tema';
    }
});


/* VALIDAÇÃO DO FORMULÁRIO E SIMULAÇÃO DE ENVIO  */
const form = document.getElementById('form-contato');

form.addEventListener('submit', function(event) {
    // Evita o comportamento padrão do navegador de recarregar a página
    event.preventDefault();

    const inputNome = document.getElementById('nome');
    const inputEmail = document.getElementById('email');
    const inputMensagem = document.getElementById('mensagem');

    const valorNome = inputNome.value.trim();
    const valorEmail = inputEmail.value.trim();
    const valorMensagem = inputMensagem.value.trim();

    // testar formatos válidos de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // --- Bateria de Validações ---

    if (valorNome === '') {
        alert('Erro: O campo "Nome Completo" é obrigatório!');
        inputNome.focus();
        return; // Interrompe a execução da função
    }

    if (valorEmail === '') {
        alert('Erro: O campo "E-mail" não pode estar em branco!');
        inputEmail.focus();
        return;
    }

    if (!emailRegex.test(valorEmail)) {
        alert('Erro: Por favor, insira um formato de e-mail válido (exemplo: nome@dominio.com).');
        inputEmail.focus();
        return;
    }

    if (valorMensagem === '') {
        alert('Erro: Escreva algum conteúdo no campo "Mensagem".');
        inputMensagem.focus();
        return;
    }

    // --- Simulação de Envio bem-sucedido ---

    alert('Mensagem enviada com sucesso!');

    form.reset();
});