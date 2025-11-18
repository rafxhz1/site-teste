const form = document.getElementById("form-login");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const erro = document.getElementById("erro");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    erro.textContent = "";

    // Validação do email
    if (!email.value.includes("@") || !email.value.includes(".")) {
        erro.style.color = "red";
        erro.textContent = "Digite um email válido.";
        return;
    }

    // Validação da senha
    if (senha.value.length < 6) {
        erro.style.color = "red";
        erro.textContent = "A senha deve ter no mínimo 6 caracteres.";
        return;
    }

    // Login simulado bem-sucedido
    erro.style.color = "green";
    erro.textContent = "Login efetuado com sucesso!";

    // Envio do email usando EmailJS
    emailjs.send('SEU_SERVICE_ID', 'SEU_TEMPLATE_ID', {
        to_email: email.value,        // email digitado pelo usuário
        from_name: 'Sistema de Login', // nome do remetente
        message: 'Você efetuou login com sucesso!' // mensagem do email
    })
    .then(function(response) {
        console.log('Email enviado com sucesso!', response.status, response.text);
    }, function(error) {
        console.log('Falha ao enviar email...', error);
    });
});

// Botão "Esqueci a senha"
document.getElementById("btn-esqueci").addEventListener("click", () => {
    alert("Link para redefinição de senha enviado ao seu email.");
});
