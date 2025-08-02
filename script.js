document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector('form');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let nome = document.getElementById('nome_completo').value;
        let email = document.getElementById('email').value;
        let cpf = document.getElementById('cpf').value;
        let telefone = document.getElementById('telefone').value;
        let endereco = document.getElementById('endereco').value;
        
        if (nome && email && cpf && telefone && endereco) {
            alert('Cadastro realizado com sucesso!');
            // Aqui, você pode adicionar o envio para o servidor (quando o backend for configurado)
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
});
