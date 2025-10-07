function entrar(event) {
  event.preventDefault();
    const text = document.querySelector('input[type="text"]').value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const senha = document.querySelector('input[type="password"]').value.trim();

  if ( !text || !email|| !senha) {
        alert("Por favor, preencha todos os campos antes de continuar.");
  } else {
        alert("Cadastro realizado com sucesso!");
  }
}